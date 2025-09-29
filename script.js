class TodoApp {
    constructor() {
        this.todos = [];
        this.currentFilter = 'all';
        this.currentTagFilter = 'all';
        this.currentProjectFilter = 'all';
        this.currentSort = 'default';
        this.searchTerm = '';
        this.draggedElement = null;
        this.isEditing = false;
        this.editingId = null;
        this.projects = this.loadProjects();
        this.expandedSubtasks = new Set(); // 追蹤展開的子任務
        this.currentTagFilter = '';
        this.draggedElement = null;
        this.draggedIndex = null;
        
        // 番茄鐘相關屬性
        this.timer = {
            isRunning: false,
            isPaused: false,
            currentTime: 0,
            totalTime: 25 * 60, // 25分鐘，以秒為單位
            mode: 'work', // 'work', 'break', 'longBreak'
            completedSessions: 0,
            interval: null,
            settings: {
                workDuration: 25,
                breakDuration: 5,
                longBreakDuration: 15,
                sessionsUntilLongBreak: 4
            }
        };
        
        this.loadTimerSettings();
    }

    init() {
        this.loadTodos();
        this.bindEvents();
        this.bindTimerEvents();
        this.initLanguageSelector();
        this.loadTheme();
        this.applyTheme();
        this.render();
        this.updateTagFilter();
        
        if (window.i18n) {
            window.i18n.updateUI();
        }
    }

    initLanguageSelector() {
        const languageSelect = document.getElementById('languageSelect');
        const savedLanguage = localStorage.getItem('selectedLanguage') || 'zh-TW';
        
        if (languageSelect) {
            languageSelect.value = savedLanguage;
            
            languageSelect.addEventListener('change', (e) => {
                const selectedLanguage = e.target.value;
                localStorage.setItem('selectedLanguage', selectedLanguage);
                if (window.i18n) {
                    window.i18n.setLanguage(selectedLanguage);
                }
            });
        }
    }

    bindEvents() {
        const addBtn = document.getElementById('addBtn');
        const todoInput = document.getElementById('todoInput');
        const clearBtn = document.getElementById('clearCompleted');
        const themeToggle = document.getElementById('themeToggle');
        const filterBtns = document.querySelectorAll('.filter-btn');
        const tagFilter = document.getElementById('tagFilter');
        const projectFilter = document.getElementById('projectFilter');
        const addProjectBtn = document.getElementById('addProjectBtn');
        const newProjectInput = document.getElementById('newProjectInput');
        const projectSelect = document.getElementById('projectSelect');

        if (addBtn) {
            addBtn.addEventListener('click', () => this.addTodo());
        }
        
        if (todoInput) {
            todoInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.addTodo();
                }
            });
        }

        if (clearBtn) {
            clearBtn.addEventListener('click', () => this.clearCompleted());
        }
        
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }

        filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const filter = e.target.getAttribute('data-filter');
                this.setFilter(filter);
                
                filterBtns.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
            });
        });

        if (tagFilter) {
            tagFilter.addEventListener('change', () => {
                this.render();
            });
        }

        // 項目過濾器事件
        if (projectFilter) {
            projectFilter.addEventListener('change', () => {
                this.currentProjectFilter = projectFilter.value;
                this.render();
            });
        }

        // 添加新項目事件
        if (addProjectBtn) {
            addProjectBtn.addEventListener('click', () => this.addProject());
        }

        if (newProjectInput) {
            newProjectInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.addProject();
                }
            });
        }

        const todoList = document.getElementById('todoList');
        if (todoList) {
            todoList.addEventListener('click', (e) => {
            const todoItem = e.target.closest('.todo-item');
            if (!todoItem) return;
            
            const id = todoItem.getAttribute('data-id');
            
            if (e.target.classList.contains('todo-checkbox') || e.target.closest('.todo-checkbox')) {
                this.toggleTodo(parseInt(id));
            } else if (e.target.classList.contains('delete-btn') || e.target.closest('.delete-btn')) {
                this.deleteTodo(parseInt(id));
            } else if (e.target.classList.contains('subtask-toggle') || e.target.closest('.subtask-toggle')) {
                this.toggleSubtasks(parseInt(id));
            } else if (e.target.classList.contains('add-subtask-btn') || e.target.closest('.add-subtask-btn')) {
                this.addSubtask(parseInt(id));
            } else if (e.target.classList.contains('subtask-checkbox') || e.target.closest('.subtask-checkbox')) {
                const subtaskId = e.target.closest('.subtask-item').getAttribute('data-subtask-id');
                this.toggleSubtask(parseInt(id), parseInt(subtaskId));
            } else if (e.target.classList.contains('delete-subtask-btn') || e.target.closest('.delete-subtask-btn')) {
                const subtaskId = e.target.closest('.subtask-item').getAttribute('data-subtask-id');
                this.deleteSubtask(parseInt(id), parseInt(subtaskId));
            }
        });
        }
    }

    toggleTheme() {
        const body = document.body;
        const isDark = body.classList.contains('dark-theme');
        
        if (isDark) {
            body.classList.remove('dark-theme');
        } else {
            body.classList.add('dark-theme');
        }
        
        this.saveTheme();
    }

    applyTheme() {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-theme');
        }
    }

    saveTheme() {
        const isDark = document.body.classList.contains('dark-theme');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    }

    loadTheme() {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-theme');
        }
    }

    addTodo() {
        const todoInput = document.getElementById('todoInput');
        const tagInput = document.getElementById('tagInput');
        const prioritySelect = document.getElementById('prioritySelect');
        const projectSelect = document.getElementById('projectSelect');
        
        if (!todoInput) return;
        
        const text = todoInput.value.trim();
        
        if (text) {
            let tags = [];
            if (tagInput && tagInput.value.trim()) {
                tags = tagInput.value.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0);
            }
            
            const todo = {
                id: Date.now(),
                text: text,
                completed: false,
                priority: prioritySelect ? prioritySelect.value : 'medium',
                tags: tags,
                project: projectSelect ? projectSelect.value : '',
                createdAt: new Date().toISOString(),
                subtasks: [] // 添加子任務數組
            };
            
            this.todos.push(todo);
            todoInput.value = '';
            if (tagInput) tagInput.value = '';
            if (projectSelect) projectSelect.value = '';
            
            this.saveTodos();
            this.render();
            this.updateTagFilter();
            this.updateProjectFilter();
            
            this.showMessage('任務已添加', 'success');
        }
    }

    toggleTodo(id) {
        const todo = this.todos.find(t => t.id === parseInt(id));
        if (todo) {
            todo.completed = !todo.completed;
            if (todo.completed) {
                todo.completedAt = new Date().toISOString();
            } else {
                delete todo.completedAt;
            }
            this.saveTodos();
            this.render();
            
            const message = todo.completed ? '任務已完成' : '任務已標記為未完成';
            this.showMessage(message, 'success');
        }
    }

    deleteTodo(id) {
        const index = this.todos.findIndex(t => t.id === parseInt(id));
        if (index > -1) {
            this.todos.splice(index, 1);
            this.saveTodos();
            this.render();
            this.updateTagFilter();
            
            this.showMessage('任務已刪除', 'success');
        }
    }

    setFilter(filter) {
        this.currentFilter = filter;
        this.render();
    }

    clearCompleted() {
        const completedCount = this.todos.filter(todo => todo.completed).length;
        if (completedCount > 0) {
            this.todos = this.todos.filter(todo => !todo.completed);
            this.saveTodos();
            this.render();
            this.updateTagFilter();
            
            this.showMessage(completedCount + ' 個已完成任務已清除', 'success');
        }
    }

    getFilteredTodos() {
        let filtered = this.todos;
        
        if (this.currentFilter === 'active') {
            filtered = filtered.filter(todo => !todo.completed);
        } else if (this.currentFilter === 'completed') {
            filtered = filtered.filter(todo => todo.completed);
        }
        
        const tagFilter = document.getElementById('tagFilter');
        if (tagFilter && tagFilter.value) {
            const selectedTag = tagFilter.value;
            filtered = filtered.filter(todo => 
                todo.tags && todo.tags.includes(selectedTag)
            );
        }
        
        // 項目過濾
        if (this.currentProjectFilter && this.currentProjectFilter !== '') {
            filtered = filtered.filter(todo => 
                todo.project === this.currentProjectFilter
            );
        }
        
        return filtered;
    }

    render() {
        const todoList = document.getElementById('todoList');
        if (!todoList) return;
        
        const filteredTodos = this.getFilteredTodos();
        
        todoList.innerHTML = '';
        
        filteredTodos.forEach((todo, index) => {
            const todoElement = document.createElement('div');
            todoElement.innerHTML = this.createTodoHTML(todo, index);
            const li = todoElement.firstChild;
            
            todoList.appendChild(li);
        });
        
        this.updateStats();
        this.initDragAndDrop();
        
        if (window.i18n) {
            window.i18n.updateUI();
        }
    }

    initDragAndDrop() {
        const todoItems = document.querySelectorAll('.todo-item');
        
        todoItems.forEach((item, index) => {
            item.addEventListener('dragstart', (e) => {
                this.draggedElement = item;
                this.draggedIndex = index;
                item.classList.add('dragging');
                e.dataTransfer.effectAllowed = 'move';
            });
            
            item.addEventListener('dragend', () => {
                if (this.draggedElement) {
                    this.draggedElement.classList.remove('dragging');
                    this.draggedElement = null;
                    this.draggedIndex = null;
                }
            });
            
            item.addEventListener('dragover', (e) => {
                e.preventDefault();
                e.dataTransfer.dropEffect = 'move';
            });
            
            item.addEventListener('drop', (e) => {
                e.preventDefault();
                
                if (this.draggedElement && this.draggedIndex !== null) {
                    const dropIndex = Array.from(item.parentNode.children).indexOf(item);
                    
                    if (this.draggedIndex !== dropIndex) {
                        this.reorderTodos(this.draggedIndex, dropIndex);
                    }
                }
            });
        });
    }

    reorderTodos(fromIndex, toIndex) {
        const filteredTodos = this.getFilteredTodos();
        const movedTodo = filteredTodos[fromIndex];
        
        const originalFromIndex = this.todos.indexOf(movedTodo);
        const originalToTodo = filteredTodos[toIndex];
        const originalToIndex = this.todos.indexOf(originalToTodo);
        
        this.todos.splice(originalFromIndex, 1);
        
        if (originalFromIndex < originalToIndex) {
            this.todos.splice(originalToIndex - 1, 0, movedTodo);
        } else {
            this.todos.splice(originalToIndex, 0, movedTodo);
        }
        
        this.saveTodos();
        this.render();
    }

    createTodoHTML(todo, index) {
        const priorityClass = 'priority-' + (todo.priority || 'medium');
        const priorityIcon = this.getPriorityIcon(todo.priority || 'medium');
        
        let tagsHTML = '';
        if (todo.tags && todo.tags.length > 0) {
            const tagElements = todo.tags.map(tag => {
                return '<span class="tag">' + this.escapeHtml(tag) + '</span>';
            }).join('');
            tagsHTML = '<div class="todo-tags">' + tagElements + '</div>';
        }
        
        let projectHTML = '';
        if (todo.project && todo.project.trim()) {
            projectHTML = '<div class="todo-project"><span class="project-tag">' + this.escapeHtml(todo.project) + '</span></div>';
        }
        
        // 子任務HTML
        let subtasksHTML = '';
        const hasSubtasks = todo.subtasks && todo.subtasks.length > 0;
        const isExpanded = this.expandedSubtasks.has(todo.id);
        
        if (hasSubtasks) {
            const completedSubtasks = todo.subtasks.filter(subtask => subtask.completed).length;
            const totalSubtasks = todo.subtasks.length;
            
            subtasksHTML += '<div class="subtask-progress">(' + completedSubtasks + '/' + totalSubtasks + ')</div>';
            
            if (isExpanded) {
                subtasksHTML += '<div class="subtasks">';
                todo.subtasks.forEach(subtask => {
                    const subtaskCompletedClass = subtask.completed ? 'completed' : '';
                    const subtaskCheckedClass = subtask.completed ? 'checked' : '';
                    const subtaskCheckIcon = subtask.completed ? '<i class="fas fa-check"></i>' : '';
                    
                    subtasksHTML += '<div class="subtask-item ' + subtaskCompletedClass + '" data-subtask-id="' + subtask.id + '">' +
                        '<div class="subtask-checkbox ' + subtaskCheckedClass + '">' + subtaskCheckIcon + '</div>' +
                        '<span class="subtask-text">' + this.escapeHtml(subtask.text) + '</span>' +
                        '<div class="subtask-actions">' +
                        '<button class="subtask-btn delete-subtask-btn" data-i18n-title="delete_task"><i class="fas fa-trash"></i></button>' +
                        '</div>' +
                        '</div>';
                });
                
                // 添加子任務表單
                subtasksHTML += '<div class="add-subtask-form">' +
                    '<input type="text" class="add-subtask-input" data-i18n-placeholder="subtask_placeholder" placeholder="輸入子任務...">' +
                    '<button class="add-subtask-btn" data-i18n="add_subtask">添加</button>' +
                    '</div>';
                
                subtasksHTML += '</div>';
            }
        } else {
            // 如果沒有子任務但是展開了，顯示添加子任務表單
            if (isExpanded) {
                subtasksHTML += '<div class="subtasks">' +
                    '<div class="add-subtask-form">' +
                    '<input type="text" class="add-subtask-input" data-i18n-placeholder="subtask_placeholder" placeholder="輸入子任務...">' +
                    '<button class="add-subtask-btn" data-i18n="add_subtask">添加</button>' +
                    '</div>' +
                    '</div>';
            }
        }
        
        const completedClass = todo.completed ? 'completed' : '';
        const checkedClass = todo.completed ? 'checked' : '';
        const checkIcon = todo.completed ? '<i class="fas fa-check"></i>' : '';
        const subtaskToggleClass = isExpanded ? 'expanded' : '';
        
        return '<li class="todo-item ' + completedClass + ' ' + priorityClass + '" data-id="' + todo.id + '" draggable="true" data-index="' + index + '">' +
                '<div class="todo-checkbox ' + checkedClass + '">' + checkIcon + '</div>' +
                '<div class="priority-indicator" title="' + this.getPriorityText(todo.priority || 'medium') + '">' + priorityIcon + '</div>' +
                '<div class="todo-content">' +
                    '<span class="todo-text">' + this.escapeHtml(todo.text) + '</span>' +
                    projectHTML +
                    tagsHTML +
                '</div>' +
                '<div class="todo-actions">' +
                    '<button class="edit-btn" data-i18n-title="edit_task"><i class="fas fa-edit"></i></button>' +
                    '<button class="subtask-toggle ' + subtaskToggleClass + '" data-i18n-title="toggle_subtasks"><i class="fas fa-chevron-right"></i></button>' +
                    '<button class="delete-btn" data-i18n-title="delete_task"><i class="fas fa-trash"></i></button>' +
                    '<div class="drag-handle" data-i18n-title="drag_to_reorder"><i class="fas fa-grip-vertical"></i></div>' +
                '</div>' +
                subtasksHTML +
            '</li>';
    }

    getPriorityIcon(priority) {
        const icons = {
            'high': '<i class="fas fa-exclamation-triangle"></i>',
            'medium': '<i class="fas fa-circle"></i>',
            'low': '<i class="fas fa-minus"></i>'
        };
        return icons[priority] || icons['medium'];
    }

    getPriorityText(priority) {
        const texts = {
            'high': '高優先級',
            'medium': '中優先級', 
            'low': '低優先級'
        };
        return texts[priority] || texts['medium'];
    }

    updateStats() {
        const totalTasks = document.getElementById('totalTasks');
        const completedTasks = document.getElementById('completedTasks');
        
        const total = this.todos.length;
        const completed = this.todos.filter(todo => todo.completed).length;
        
        if (totalTasks) totalTasks.textContent = total;
        if (completedTasks) completedTasks.textContent = completed;
        
        this.updateStatsText();
        this.updateStatistics();
    }

    // 統計功能
    updateStatistics() {
        this.updateBasicStats();
        this.updateDetailedStats();
    }

    updateBasicStats() {
        // 基本統計已在updateStats中處理
    }

    updateDetailedStats() {
        this.updateCompletionRate();
        this.updatePriorityDistribution();
        this.updateProjectStats();
        this.updateProductivityStats();
    }

    updateCompletionRate() {
        const completionRateElement = document.getElementById('completionRate');
        const progressBarElement = document.getElementById('progressBar');
        
        if (!completionRateElement || !progressBarElement) return;

        const totalTasks = this.todos.length;
        const completedTasks = this.todos.filter(todo => todo.completed).length;
        const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

        completionRateElement.textContent = `${completionRate}%`;
        progressBarElement.style.width = `${completionRate}%`;
    }

    updatePriorityDistribution() {
        const highPriorityElement = document.getElementById('highPriorityCount');
        const mediumPriorityElement = document.getElementById('mediumPriorityCount');
        const lowPriorityElement = document.getElementById('lowPriorityCount');

        if (!highPriorityElement || !mediumPriorityElement || !lowPriorityElement) return;

        const priorityCounts = {
            high: this.todos.filter(todo => todo.priority === 'high').length,
            medium: this.todos.filter(todo => todo.priority === 'medium').length,
            low: this.todos.filter(todo => todo.priority === 'low').length
        };

        highPriorityElement.textContent = priorityCounts.high;
        mediumPriorityElement.textContent = priorityCounts.medium;
        lowPriorityElement.textContent = priorityCounts.low;
    }

    updateProjectStats() {
        const projectStatsElement = document.getElementById('projectStatsContent');
        if (!projectStatsElement) return;

        const projectStats = {};
        
        this.todos.forEach(todo => {
            const project = todo.project || 'no_project';
            if (!projectStats[project]) {
                projectStats[project] = { total: 0, completed: 0 };
            }
            projectStats[project].total++;
            if (todo.completed) {
                projectStats[project].completed++;
            }
        });

        if (Object.keys(projectStats).length === 0) {
            const noStatsText = window.i18n ? window.i18n.t('no_project_stats') : '暫無項目統計';
            projectStatsElement.innerHTML = `<p data-i18n="no_project_stats">${noStatsText}</p>`;
            return;
        }

        let statsHTML = '';
        Object.entries(projectStats).forEach(([project, stats]) => {
            const projectName = project === 'no_project' ? (window.i18n ? window.i18n.t('no_project') : '無項目') : project;
            const completionRate = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;
            
            statsHTML += `
                <div class="project-stat-item">
                    <div class="project-stat-name">${projectName}</div>
                    <div class="project-stat-progress">
                        <div class="project-stat-bar">
                            <div class="project-stat-fill" style="width: ${completionRate}%"></div>
                        </div>
                        <span class="project-stat-text">${stats.completed}/${stats.total} (${completionRate}%)</span>
                    </div>
                </div>
            `;
        });

        projectStatsElement.innerHTML = statsHTML;
    }

    updateProductivityStats() {
        const tasksTodayElement = document.getElementById('tasksToday');
        const tasksThisWeekElement = document.getElementById('tasksThisWeek');
        const avgCompletionTimeElement = document.getElementById('avgCompletionTime');

        if (!tasksTodayElement || !tasksThisWeekElement || !avgCompletionTimeElement) return;

        const today = new Date();
        const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
        const weekStart = new Date(todayStart);
        weekStart.setDate(todayStart.getDate() - todayStart.getDay());

        // 計算今日完成的任務
        const tasksToday = this.todos.filter(todo => {
            if (!todo.completed || !todo.completedAt) return false;
            const completedDate = new Date(todo.completedAt);
            return completedDate >= todayStart;
        }).length;

        // 計算本週完成的任務
        const tasksThisWeek = this.todos.filter(todo => {
            if (!todo.completed || !todo.completedAt) return false;
            const completedDate = new Date(todo.completedAt);
            return completedDate >= weekStart;
        }).length;

        // 計算平均完成時間（從創建到完成的天數）
        const completedTasks = this.todos.filter(todo => todo.completed && todo.completedAt && todo.createdAt);
        let avgCompletionTime = 0;
        
        if (completedTasks.length > 0) {
            const totalDays = completedTasks.reduce((sum, todo) => {
                const created = new Date(todo.createdAt);
                const completed = new Date(todo.completedAt);
                const days = Math.ceil((completed - created) / (1000 * 60 * 60 * 24));
                return sum + days;
            }, 0);
            avgCompletionTime = Math.round(totalDays / completedTasks.length * 10) / 10;
        }

        tasksTodayElement.textContent = tasksToday;
        tasksThisWeekElement.textContent = tasksThisWeek;
        avgCompletionTimeElement.textContent = avgCompletionTime > 0 ? `${avgCompletionTime} 天` : '0 天';
    }

    updateStatsText() {
        const statsText = document.querySelector('.stats-text');
        if (statsText && window.i18n) {
            const total = this.todos.length;
            const completed = this.todos.filter(todo => todo.completed).length;
            
            const totalText = window.i18n.t('total_tasks') || '個任務';
            const completedText = window.i18n.t('completed_tasks') || '個已完成';
            
            statsText.innerHTML = '<span id="totalTasks">' + total + '</span> ' + totalText + '，<span id="completedTasks">' + completed + '</span> ' + completedText;
        }
    }

    showMessage(message, type) {
        const existingMessage = document.querySelector('.message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message message-' + type;
        messageDiv.textContent = message;
        
        const container = document.querySelector('.container');
        if (container) {
            container.appendChild(messageDiv);
            
            messageDiv.style.display = 'block';
            
            setTimeout(() => {
                messageDiv.style.opacity = '0';
                setTimeout(() => {
                    if (messageDiv.parentNode) {
                        messageDiv.parentNode.removeChild(messageDiv);
                    }
                }, 300);
            }, 3000);
        }
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    updateTagFilter() {
        const tagFilter = document.getElementById('tagFilter');
        if (!tagFilter) return;

        const allTags = new Set();
        this.todos.forEach(todo => {
            if (todo.tags) {
                todo.tags.forEach(tag => allTags.add(tag));
            }
        });
        
        const currentValue = tagFilter.value;
        
        const allTagsText = window.i18n ? window.i18n.t('filter_all_tags') : '所有標籤';
        tagFilter.innerHTML = '<option value="" data-i18n="filter_all_tags">' + allTagsText + '</option>';
        
        Array.from(allTags).sort().forEach(tag => {
            const option = document.createElement('option');
            option.value = tag;
            option.textContent = tag;
            tagFilter.appendChild(option);
        });
        
        if (currentValue && Array.from(allTags).includes(currentValue)) {
            tagFilter.value = currentValue;
        }
    }

    saveTodos() {
        try {
            localStorage.setItem('todos', JSON.stringify(this.todos));
        } catch (e) {
            console.error('無法保存待辦事項:', e);
        }
    }

    loadTodos() {
        try {
            const saved = localStorage.getItem('todos');
            if (saved) {
                this.todos = JSON.parse(saved);
            }
        } catch (e) {
            console.error('無法載入待辦事項:', e);
            this.todos = [];
        }
    }

    // 番茄鐘事件綁定
    bindTimerEvents() {
        const startBtn = document.getElementById('timer-start');
        const pauseBtn = document.getElementById('timer-pause');
        const resetBtn = document.getElementById('timer-reset');
        const settingsBtn = document.getElementById('timer-settings');
        const settingsModal = document.getElementById('timer-settings-modal');
        const cancelSettingsBtn = document.getElementById('cancel-settings');
        const saveSettingsBtn = document.getElementById('save-settings');

        startBtn.addEventListener('click', () => this.startTimer());
        pauseBtn.addEventListener('click', () => this.pauseTimer());
        resetBtn.addEventListener('click', () => this.resetTimer());
        settingsBtn.addEventListener('click', () => this.showTimerSettings());
        cancelSettingsBtn.addEventListener('click', () => this.hideTimerSettings());
        saveSettingsBtn.addEventListener('click', () => this.saveTimerSettings());

        // 點擊模態框外部關閉
        settingsModal.addEventListener('click', (e) => {
            if (e.target === settingsModal) {
                this.hideTimerSettings();
            }
        });

        // 初始化顯示
        this.updateTimerDisplay();
        this.updateTimerButtons();
        this.updateSessionsDisplay();
    }

    // 開始計時器
    startTimer() {
        if (!this.timer.isRunning && !this.timer.isPaused) {
            // 全新開始
            this.timer.currentTime = this.timer.totalTime;
        }
        
        this.timer.isRunning = true;
        this.timer.isPaused = false;
        
        this.timer.interval = setInterval(() => {
            this.timer.currentTime--;
            this.updateTimerDisplay();
            
            if (this.timer.currentTime <= 0) {
                this.timerFinished();
            }
        }, 1000);
        
        this.updateTimerButtons();
    }

    // 暫停計時器
    pauseTimer() {
        this.timer.isRunning = false;
        this.timer.isPaused = true;
        clearInterval(this.timer.interval);
        this.updateTimerButtons();
    }

    // 重置計時器
    resetTimer() {
        this.timer.isRunning = false;
        this.timer.isPaused = false;
        clearInterval(this.timer.interval);
        
        // 根據當前模式設置時間
        if (this.timer.mode === 'work') {
            this.timer.totalTime = this.timer.settings.workDuration * 60;
        } else if (this.timer.mode === 'break') {
            this.timer.totalTime = this.timer.settings.breakDuration * 60;
        } else if (this.timer.mode === 'longBreak') {
            this.timer.totalTime = this.timer.settings.longBreakDuration * 60;
        }
        
        this.timer.currentTime = this.timer.totalTime;
        this.updateTimerDisplay();
        this.updateTimerButtons();
    }

    // 計時器結束
    timerFinished() {
        this.timer.isRunning = false;
        this.timer.isPaused = false;
        clearInterval(this.timer.interval);
        
        // 播放提示音（如果瀏覽器支持）
        this.playNotificationSound();
        
        // 顯示通知
        this.showTimerNotification();
        
        // 切換模式
        this.switchTimerMode();
        
        this.updateTimerButtons();
    }

    // 切換計時器模式
    switchTimerMode() {
        if (this.timer.mode === 'work') {
            this.timer.completedSessions++;
            this.updateSessionsDisplay();
            
            // 檢查是否該長休息
            if (this.timer.completedSessions % this.timer.settings.sessionsUntilLongBreak === 0) {
                this.timer.mode = 'longBreak';
                this.timer.totalTime = this.timer.settings.longBreakDuration * 60;
            } else {
                this.timer.mode = 'break';
                this.timer.totalTime = this.timer.settings.breakDuration * 60;
            }
        } else {
            this.timer.mode = 'work';
            this.timer.totalTime = this.timer.settings.workDuration * 60;
        }
        
        this.timer.currentTime = this.timer.totalTime;
        this.updateTimerDisplay();
        this.saveTimerData();
    }

    // 更新計時器顯示
    updateTimerDisplay() {
        const minutes = Math.floor(this.timer.currentTime / 60);
        const seconds = this.timer.currentTime % 60;
        const timeText = minutes.toString().padStart(2, '0') + ':' + seconds.toString().padStart(2, '0');
        
        document.querySelector('.timer-time').textContent = timeText;
        
        // 更新模式顯示
        const modeElement = document.querySelector('.timer-mode');
        if (this.timer.mode === 'work') {
            modeElement.setAttribute('data-i18n', 'work_session');
            modeElement.textContent = window.i18n ? window.i18n.t('work_session') : '工作時間';
        } else if (this.timer.mode === 'break') {
            modeElement.setAttribute('data-i18n', 'break_session');
            modeElement.textContent = window.i18n ? window.i18n.t('break_session') : '休息時間';
        } else if (this.timer.mode === 'longBreak') {
            modeElement.setAttribute('data-i18n', 'long_break_session');
            modeElement.textContent = window.i18n ? window.i18n.t('long_break_session') : '長休息時間';
        }
        
        // 更新進度圓環
        this.updateTimerProgress();
    }

    // 更新計時器進度圓環
    updateTimerProgress() {
        const progress = (this.timer.totalTime - this.timer.currentTime) / this.timer.totalTime;
        const circumference = 2 * Math.PI * 45; // 半徑45
        const offset = circumference * (1 - progress);
        
        const progressCircle = document.querySelector('.timer-progress');
        progressCircle.style.strokeDashoffset = offset;
    }

    // 更新按鈕狀態
    updateTimerButtons() {
        const startBtn = document.getElementById('timer-start');
        const pauseBtn = document.getElementById('timer-pause');
        const resetBtn = document.getElementById('timer-reset');
        
        if (this.timer.isRunning) {
            startBtn.disabled = true;
            pauseBtn.disabled = false;
            startBtn.textContent = window.i18n ? window.i18n.t('start') : '開始';
        } else if (this.timer.isPaused) {
            startBtn.disabled = false;
            pauseBtn.disabled = true;
            startBtn.textContent = window.i18n ? window.i18n.t('resume') : '繼續';
        } else {
            startBtn.disabled = false;
            pauseBtn.disabled = true;
            startBtn.textContent = window.i18n ? window.i18n.t('start') : '開始';
        }
        
        resetBtn.disabled = false;
    }

    // 更新完成的番茄鐘數量顯示
    updateSessionsDisplay() {
        document.getElementById('completed-sessions').textContent = this.timer.completedSessions;
    }

    // 顯示計時器設置
    showTimerSettings() {
        const modal = document.getElementById('timer-settings-modal');
        
        // 填充當前設置值
        document.getElementById('work-duration').value = this.timer.settings.workDuration;
        document.getElementById('break-duration').value = this.timer.settings.breakDuration;
        document.getElementById('long-break-duration').value = this.timer.settings.longBreakDuration;
        document.getElementById('sessions-until-long-break').value = this.timer.settings.sessionsUntilLongBreak;
        
        modal.style.display = 'flex';
    }

    // 隱藏計時器設置
    hideTimerSettings() {
        document.getElementById('timer-settings-modal').style.display = 'none';
    }

    // 保存計時器設置
    saveTimerSettings() {
        const workDuration = parseInt(document.getElementById('work-duration').value);
        const breakDuration = parseInt(document.getElementById('break-duration').value);
        const longBreakDuration = parseInt(document.getElementById('long-break-duration').value);
        const sessionsUntilLongBreak = parseInt(document.getElementById('sessions-until-long-break').value);
        
        // 驗證輸入
        if (workDuration < 1 || workDuration > 60 ||
            breakDuration < 1 || breakDuration > 30 ||
            longBreakDuration < 1 || longBreakDuration > 60 ||
            sessionsUntilLongBreak < 2 || sessionsUntilLongBreak > 10) {
            alert('請輸入有效的時間設置！');
            return;
        }
        
        this.timer.settings.workDuration = workDuration;
        this.timer.settings.breakDuration = breakDuration;
        this.timer.settings.longBreakDuration = longBreakDuration;
        this.timer.settings.sessionsUntilLongBreak = sessionsUntilLongBreak;
        
        // 如果當前沒有運行，更新總時間
        if (!this.timer.isRunning && !this.timer.isPaused) {
            if (this.timer.mode === 'work') {
                this.timer.totalTime = workDuration * 60;
            } else if (this.timer.mode === 'break') {
                this.timer.totalTime = breakDuration * 60;
            } else if (this.timer.mode === 'longBreak') {
                this.timer.totalTime = longBreakDuration * 60;
            }
            this.timer.currentTime = this.timer.totalTime;
            this.updateTimerDisplay();
        }
        
        this.saveTimerSettingsToStorage();
        this.hideTimerSettings();
    }

    // 播放提示音
    playNotificationSound() {
        try {
            const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIG2m98OScTgwOUarm7blmHgU7k9n1unEiBC13yO/eizEIHWq+8+OWT');
            audio.play().catch(() => {
                // 忽略播放失敗的錯誤
            });
        } catch (e) {
            // 忽略音頻創建失敗的錯誤
        }
    }

    // 顯示計時器通知
    showTimerNotification() {
        let message = '';
        if (this.timer.mode === 'work') {
            message = window.i18n ? window.i18n.t('work_finished') : '工作時間結束，該休息了！';
        } else {
            message = window.i18n ? window.i18n.t('break_finished') : '休息時間結束，開始工作吧！';
        }
        
        // 嘗試顯示桌面通知
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification(window.i18n ? window.i18n.t('timer_finished') : '時間到！', {
                body: message,
                icon: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDJDNi40OCAyIDIgNi40OCAyIDEyUzYuNDggMjIgMTIgMjJTMjIgMTcuNTIgMjIgMTJTMTcuNTIgMiAxMiAyWk0xMyAxN0gxMVY5SDEzVjE3Wk0xMyA3SDExVjVIMTNWN1oiIGZpbGw9IiNGRjYzNDciLz4KPC9zdmc+'
            });
        } else {
            // 如果沒有通知權限，顯示alert
            alert(message);
        }
    }

    // 加載計時器設置
    loadTimerSettings() {
        const savedSettings = localStorage.getItem('pomodoroSettings');
        if (savedSettings) {
            const settings = JSON.parse(savedSettings);
            this.timer.settings = { ...this.timer.settings, ...settings };
        }
        
        const savedData = localStorage.getItem('pomodoroData');
        if (savedData) {
            const data = JSON.parse(savedData);
            this.timer.completedSessions = data.completedSessions || 0;
            this.timer.mode = data.mode || 'work';
        }
        
        // 設置初始時間
        if (this.timer.mode === 'work') {
            this.timer.totalTime = this.timer.settings.workDuration * 60;
        } else if (this.timer.mode === 'break') {
            this.timer.totalTime = this.timer.settings.breakDuration * 60;
        } else if (this.timer.mode === 'longBreak') {
            this.timer.totalTime = this.timer.settings.longBreakDuration * 60;
        }
        
        this.timer.currentTime = this.timer.totalTime;
        
        // 請求通知權限
        if ('Notification' in window && Notification.permission === 'default') {
            Notification.requestPermission();
        }
    }

    // 保存計時器設置到存儲
    saveTimerSettingsToStorage() {
        localStorage.setItem('pomodoroSettings', JSON.stringify(this.timer.settings));
    }

    // 保存計時器數據
    saveTimerData() {
        const data = {
            completedSessions: this.timer.completedSessions,
            mode: this.timer.mode
        };
        localStorage.setItem('pomodoroData', JSON.stringify(data));
    }

    // 項目管理方法
    addProject() {
        const newProjectInput = document.getElementById('newProjectInput');
        if (!newProjectInput) return;
        
        const projectName = newProjectInput.value.trim();
        if (projectName && !this.projects.includes(projectName)) {
            this.projects.push(projectName);
            this.saveProjects();
            this.updateProjectFilter();
            newProjectInput.value = '';
            this.showMessage('項目已添加', 'success');
        }
    }

    updateProjectFilter() {
        const projectFilter = document.getElementById('projectFilter');
        const projectSelect = document.getElementById('projectSelect');
        
        if (projectFilter) {
            const currentValue = projectFilter.value;
            
            const allProjectsText = window.i18n ? window.i18n.t('all_projects') : '所有項目';
            projectFilter.innerHTML = '<option value="" data-i18n="all_projects">' + allProjectsText + '</option>';
            
            this.projects.forEach(project => {
                const option = document.createElement('option');
                option.value = project;
                option.textContent = project;
                projectFilter.appendChild(option);
            });
            
            if (currentValue && this.projects.includes(currentValue)) {
                projectFilter.value = currentValue;
            }
        }
        
        // 更新項目選擇器
        if (projectSelect) {
            const currentValue = projectSelect.value;
            
            const noProjectText = window.i18n ? window.i18n.t('no_project') : '無項目';
            projectSelect.innerHTML = '<option value="" data-i18n="no_project">' + noProjectText + '</option>';
            
            this.projects.forEach(project => {
                const option = document.createElement('option');
                option.value = project;
                option.textContent = project;
                projectSelect.appendChild(option);
            });
            
            if (currentValue && this.projects.includes(currentValue)) {
                projectSelect.value = currentValue;
            }
        }
    }

    loadProjects() {
        try {
            const saved = localStorage.getItem('projects');
            return saved ? JSON.parse(saved) : [];
        } catch (e) {
            console.error('無法載入項目:', e);
            return [];
        }
    }

    saveProjects() {
        try {
            localStorage.setItem('projects', JSON.stringify(this.projects));
        } catch (e) {
            console.error('無法保存項目:', e);
        }
    }

    // 子任務相關方法
    toggleSubtasks(todoId) {
        if (this.expandedSubtasks.has(todoId)) {
            this.expandedSubtasks.delete(todoId);
        } else {
            this.expandedSubtasks.add(todoId);
        }
        this.render();
    }

    addSubtask(todoId) {
        const todo = this.todos.find(t => t.id === todoId);
        if (!todo) return;

        const todoItem = document.querySelector(`[data-id="${todoId}"]`);
        const subtaskInput = todoItem.querySelector('.add-subtask-input');
        const subtaskText = subtaskInput.value.trim();

        if (!subtaskText) return;

        if (!todo.subtasks) {
            todo.subtasks = [];
        }

        const subtask = {
            id: Date.now(),
            text: subtaskText,
            completed: false
        };

        todo.subtasks.push(subtask);
        subtaskInput.value = '';
        
        this.saveTodos();
        this.render();
        this.showMessage(window.i18n ? window.i18n.t('subtask_added') : '子任務已添加', 'success');
    }

    toggleSubtask(todoId, subtaskId) {
        const todo = this.todos.find(t => t.id === todoId);
        if (!todo || !todo.subtasks) return;

        const subtask = todo.subtasks.find(s => s.id === subtaskId);
        if (!subtask) return;

        subtask.completed = !subtask.completed;
        
        // 檢查是否所有子任務都完成了
        const allSubtasksCompleted = todo.subtasks.every(s => s.completed);
        if (allSubtasksCompleted && todo.subtasks.length > 0) {
            todo.completed = true;
            if (!todo.completedAt) {
                todo.completedAt = new Date().toISOString();
            }
        }

        this.saveTodos();
        this.render();
        this.showMessage(window.i18n ? window.i18n.t('subtask_completed') : '子任務狀態已更新', 'success');
    }

    deleteSubtask(todoId, subtaskId) {
        const todo = this.todos.find(t => t.id === todoId);
        if (!todo || !todo.subtasks) return;

        todo.subtasks = todo.subtasks.filter(s => s.id !== subtaskId);
        
        this.saveTodos();
        this.render();
        this.showMessage(window.i18n ? window.i18n.t('subtask_deleted') : '子任務已刪除', 'success');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const app = new TodoApp();
    app.init();
});

document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'z') {
        e.preventDefault();
    }
});