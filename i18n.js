// 多語言支援系統 (i18n)
class I18n {
    constructor() {
        this.currentLanguage = localStorage.getItem('language') || 'zh-TW';
        this.translations = {
            'zh-TW': {
                // 標題和基本文字
                'app_title': '待辦事項',
                'add_task': '新增任務',
                'add_task_placeholder': '輸入新任務...',
                'search_placeholder': '搜尋任務...',
                
                // 過濾器
                'filter_all': '全部',
                'filter_active': '進行中',
                'filter_completed': '已完成',
                
                // 按鈕
                'clear_completed': '清除已完成',
                'delete_task': '刪除任務',
                'edit_task': '編輯任務',
                'save_task': '保存',
                'cancel': '取消',
                
                // 統計
                'tasks_left': '項任務剩餘',
                'task_left': '項任務剩餘',
                'no_tasks': '沒有任務',
                'completed_tasks': '已完成任務',
                
                // 優先級
                'priority_high': '高優先級',
                'priority_medium': '中優先級',
                'priority_low': '低優先級',
                'priority': '優先級',
                'high': '高',
                'medium': '中',
                'low': '低',
                
                // 標籤
                'tags': '標籤',
                'add_tag': '添加標籤',
                'tag_placeholder': '輸入標籤名稱...',
                'add_tags': '添加標籤 (用逗號分隔)...',
                'filter_all_tags': '所有標籤',
                
                // 項目/分類
                'projects': '項目',
                'add_project': '新增項目',
                'project_placeholder': '輸入項目名稱...',
                'default_project': '預設項目',
                
                // 番茄鐘
                'pomodoro_timer': '番茄鐘',
                'start_pomodoro': '開始番茄鐘',
                'pause_pomodoro': '暫停',
                'stop_pomodoro': '停止',
                'work_session': '工作時間',
                'break_session': '休息時間',
                'pomodoro_completed': '番茄鐘完成！',
                
                // 主題
                'theme_light': '淺色主題',
                'theme_dark': '深色主題',
                'toggle_theme': '切換主題',
                
                // 語言
                'language': '語言',
                'change_language': '更改語言',
                
                // 提醒
                'reminder': '提醒',
                'set_reminder': '設置提醒',
                'reminder_time': '提醒時間',
                
                // 統計和進度
                'statistics': '統計',
                'progress': '進度',
                'completion_rate': '完成率',
                'total_tasks': '總任務數',
                'completed_today': '今日完成',
                'productivity': '生產力',
                
                // 子任務
                'subtasks': '子任務',
                'add_subtask': '添加子任務',
                'subtask_placeholder': '輸入子任務...',
                
                // 消息
                'task_added': '任務已添加',
                'task_completed': '任務已完成',
                'task_deleted': '任務已刪除',
                'task_reordered': '任務已重新排序',
                'all_completed_cleared': '所有已完成任務已清除',
                'no_completed_tasks': '沒有已完成的任務',
                'drag_to_reorder': '拖拽重新排序',
                
                // 快捷鍵
                'shortcuts': '快捷鍵',
                
                // 番茄鐘相關
                'work_session': '工作時間',
                'break_session': '休息時間',
                'long_break_session': '長休息時間',
                'start': '開始',
                'pause': '暫停',
                'resume': '繼續',
                'reset': '重置',
                'settings': '設置',
                'completed_sessions': '已完成',
                'sessions': '個番茄鐘',
                'timer_settings': '番茄鐘設置',
                'work_duration': '工作時間 (分鐘)',
                'break_duration': '休息時間 (分鐘)',
                'long_break_duration': '長休息時間 (分鐘)',
                'sessions_until_long_break': '長休息前的工作次數',
                'cancel': '取消',
                'save': '保存',
                'timer_finished': '時間到！',
                'work_finished': '工作時間結束，該休息了！',
                'break_finished': '休息時間結束，開始工作吧！',
                
                // 項目管理
                'project': '項目',
                'no_project': '無項目',
                'add_new_project': '添加新項目',
                'all_projects': '所有項目',
                'project_management': '項目管理',
                'select_project': '選擇項目',
                
                // 統計功能
                'completion_rate': '完成率',
                'priority_distribution': '優先級分佈',
                'high_priority': '高優先級',
                'medium_priority': '中優先級',
                'low_priority': '低優先級',
                'project_stats': '項目統計',
                'no_project_stats': '暫無項目統計',
                'productivity_stats': '生產力統計',
                'tasks_today': '今日任務',
                'tasks_this_week': '本週任務',
                'average_completion_time': '平均完成時間',
                
                // 子任務相關
                'subtasks': '子任務',
                'add_subtask': '添加子任務',
                'subtask_placeholder': '輸入子任務...',
                'toggle_subtasks': '展開/收起子任務',
                'subtask_completed': '子任務已完成',
                'subtask_deleted': '子任務已刪除'
            },
            
            'en': {
                // Title and basic text
                'app_title': 'Todo List',
                'add_task': 'Add Task',
                'add_task_placeholder': 'Enter new task...',
                'search_placeholder': 'Search tasks...',
                
                // Filters
                'filter_all': 'All',
                'filter_active': 'Active',
                'filter_completed': 'Completed',
                
                // Buttons
                'clear_completed': 'Clear Completed',
                'delete_task': 'Delete Task',
                'edit_task': 'Edit Task',
                'save_task': 'Save',
                'cancel': 'Cancel',
                
                // Statistics
                'tasks_left': 'tasks left',
                'task_left': 'task left',
                'no_tasks': 'No tasks',
                'completed_tasks': 'Completed tasks',
                
                // Priority
                'priority_high': 'High Priority',
                'priority_medium': 'Medium Priority',
                'priority_low': 'Low Priority',
                'priority': 'Priority',
                'high': 'High',
                'medium': 'Medium',
                'low': 'Low',
                
                // Tags
                'tags': 'Tags',
                'add_tag': 'Add Tag',
                'tag_placeholder': 'Enter tag name...',
                'add_tags': 'Add tags (comma separated)...',
                'filter_all_tags': 'All Tags',
                
                // Projects/Categories
                'projects': 'Projects',
                'add_project': 'Add Project',
                'project_placeholder': 'Enter project name...',
                'default_project': 'Default Project',
                
                // Pomodoro
                'pomodoro_timer': 'Pomodoro Timer',
                'start_pomodoro': 'Start Pomodoro',
                'pause_pomodoro': 'Pause',
                'stop_pomodoro': 'Stop',
                'work_session': 'Work Session',
                'break_session': 'Break Time',
                'pomodoro_completed': 'Pomodoro Completed!',
                
                // Theme
                'theme_light': 'Light Theme',
                'theme_dark': 'Dark Theme',
                'toggle_theme': 'Toggle Theme',
                
                // Language
                'language': 'Language',
                'change_language': 'Change Language',
                
                // Reminders
                'reminder': 'Reminder',
                'set_reminder': 'Set Reminder',
                'reminder_time': 'Reminder Time',
                
                // Statistics and Progress
                'statistics': 'Statistics',
                'progress': 'Progress',
                'completion_rate': 'Completion Rate',
                'total_tasks': 'Total Tasks',
                'completed_today': 'Completed Today',
                'productivity': 'Productivity',
                
                // Subtasks
                'subtasks': 'Subtasks',
                'add_subtask': 'Add Subtask',
                'subtask_placeholder': 'Enter subtask...',
                
                // Messages
                'task_added': 'Task added',
                'task_completed': 'Task completed',
                'task_deleted': 'Task deleted',
                'task_reordered': 'Task reordered',
                'all_completed_cleared': 'All completed tasks cleared',
                'no_completed_tasks': 'No completed tasks',
                'drag_to_reorder': 'Drag to reorder',
                
                // Shortcuts
                'shortcuts': 'Shortcuts',
                
                // 番茄鐘相關
                'work_session': 'Work Session',
                'break_session': 'Break Time',
                'long_break_session': 'Long Break',
                'start': 'Start',
                'pause': 'Pause',
                'resume': 'Resume',
                'reset': 'Reset',
                'settings': 'Settings',
                'completed_sessions': 'Completed',
                'sessions': 'Sessions',
                'timer_settings': 'Timer Settings',
                'work_duration': 'Work Duration (minutes)',
                'break_duration': 'Break Duration (minutes)',
                'long_break_duration': 'Long Break Duration (minutes)',
                'sessions_until_long_break': 'Sessions until Long Break',
                'cancel': 'Cancel',
                'save': 'Save',
                'timer_finished': 'Time\'s up!',
                'work_finished': 'Work session finished, time for a break!',
                'break_finished': 'Break time over, let\'s get back to work!',
                'shortcut_add': 'Enter - Add task',
                'shortcut_search': 'Ctrl+F - Search',
                'shortcut_clear': 'Ctrl+D - Clear completed',
                'project': 'Project',
                'no_project': 'No Project',
                'add_project': 'Add New Project',
                'filter_all_projects': 'All Projects',
                'project_management': 'Project Management',
                'select_project': 'Select Project',
                
                // Statistics
                'completion_rate': 'Completion Rate',
                'priority_distribution': 'Priority Distribution',
                'high_priority': 'High Priority',
                'medium_priority': 'Medium Priority',
                'low_priority': 'Low Priority',
                'project_stats': 'Project Statistics',
                'no_project_stats': 'No project statistics available',
                'productivity_stats': 'Productivity Statistics',
                'tasks_today': 'Tasks Today',
                'tasks_this_week': 'Tasks This Week',
                'average_completion_time': 'Average Completion Time',
                
                // 子任務相關
                'subtasks': 'Subtasks',
                'add_subtask': 'Add Subtask',
                'subtask_placeholder': 'Enter subtask...',
                'toggle_subtasks': 'Toggle Subtasks',
                'subtask_completed': 'Subtask completed',
                'subtask_deleted': 'Subtask deleted'
            },
            
            'ko': {
                // 제목 및 기본 텍스트
                'app_title': '할 일 목록',
                'add_task': '작업 추가',
                'add_task_placeholder': '새 작업 입력...',
                'search_placeholder': '작업 검색...',
                
                // 필터
                'filter_all': '전체',
                'filter_active': '진행 중',
                'filter_completed': '완료됨',
                
                // 버튼
                'clear_completed': '완료된 항목 지우기',
                'delete_task': '작업 삭제',
                'edit_task': '작업 편집',
                'save_task': '저장',
                'cancel': '취소',
                
                // 통계
                'tasks_left': '개 작업 남음',
                'task_left': '개 작업 남음',
                'no_tasks': '작업 없음',
                'completed_tasks': '완료된 작업',
                
                // 우선순위
                'priority_high': '높은 우선순위',
                'priority_medium': '보통 우선순위',
                'priority_low': '낮은 우선순위',
                'priority': '우선순위',
                'high': '높음',
                'medium': '보통',
                'low': '낮음',
                
                // 태그
                'tags': '태그',
                'add_tag': '태그 추가',
                'tag_placeholder': '태그 이름 입력...',
                'add_tags': '태그 추가 (쉼표로 구분)...',
                'filter_all_tags': '모든 태그',
                
                // 프로젝트/카테고리
                'projects': '프로젝트',
                'add_project': '프로젝트 추가',
                'project_placeholder': '프로젝트 이름 입력...',
                'default_project': '기본 프로젝트',
                
                // 포모도로
                'pomodoro_timer': '포모도로 타이머',
                'start_pomodoro': '포모도로 시작',
                'pause_pomodoro': '일시정지',
                'stop_pomodoro': '정지',
                'work_session': '작업 시간',
                'break_session': '휴식 시간',
                'pomodoro_completed': '포모도로 완료!',
                
                // 테마
                'theme_light': '밝은 테마',
                'theme_dark': '어두운 테마',
                'toggle_theme': '테마 전환',
                
                // 언어
                'language': '언어',
                'change_language': '언어 변경',
                
                // 알림
                'reminder': '알림',
                'set_reminder': '알림 설정',
                'reminder_time': '알림 시간',
                
                // 통계 및 진행률
                'statistics': '통계',
                'progress': '진행률',
                'completion_rate': '완료율',
                'total_tasks': '총 작업 수',
                'completed_today': '오늘 완료',
                'productivity': '생산성',
                
                // 하위 작업
                'subtasks': '하위 작업',
                'add_subtask': '하위 작업 추가',
                'subtask_placeholder': '하위 작업 입력...',
                
                // 메시지
                'task_added': '작업이 추가되었습니다',
                'task_completed': '작업이 완료되었습니다',
                'task_deleted': '작업이 삭제되었습니다',
                'task_reordered': '작업이 재정렬되었습니다',
                'all_completed_cleared': '모든 완료된 작업이 지워졌습니다',
                'no_completed_tasks': '완료된 작업이 없습니다',
                'drag_to_reorder': '드래그하여 재정렬',
                
                // 단축키
                'shortcuts': '단축키',
                'shortcut_add': 'Enter - 작업 추가',
                'shortcut_search': 'Ctrl+F - 검색',
                'shortcut_clear': 'Ctrl+D - 완료된 항목 지우기'
            },
            
            'es': {
                // Título y texto básico
                'app_title': 'Lista de Tareas',
                'add_task': 'Agregar Tarea',
                'add_task_placeholder': 'Ingresa nueva tarea...',
                'search_placeholder': 'Buscar tareas...',
                
                // Filtros
                'filter_all': 'Todas',
                'filter_active': 'Activas',
                'filter_completed': 'Completadas',
                
                // Botones
                'clear_completed': 'Limpiar Completadas',
                'delete_task': 'Eliminar Tarea',
                'edit_task': 'Editar Tarea',
                'save_task': 'Guardar',
                'cancel': 'Cancelar',
                
                // Estadísticas
                'tasks_left': 'tareas restantes',
                'task_left': 'tarea restante',
                'no_tasks': 'Sin tareas',
                'completed_tasks': 'Tareas completadas',
                
                // Prioridad
                'priority_high': 'Prioridad Alta',
                'priority_medium': 'Prioridad Media',
                'priority_low': 'Prioridad Baja',
                'priority': 'Prioridad',
                'high': 'Alta',
                'medium': 'Media',
                'low': 'Baja',
                
                // Etiquetas
                'tags': 'Etiquetas',
                'add_tag': 'Agregar Etiqueta',
                'tag_placeholder': 'Ingresa nombre de etiqueta...',
                'add_tags': 'Agregar etiquetas (separadas por comas)...',
                'filter_all_tags': 'Todas las Etiquetas',
                
                // Proyectos/Categorías
                'projects': 'Proyectos',
                'add_project': 'Agregar Proyecto',
                'project_placeholder': 'Ingresa nombre del proyecto...',
                'default_project': 'Proyecto Predeterminado',
                
                // Pomodoro
                'pomodoro_timer': 'Temporizador Pomodoro',
                'start_pomodoro': 'Iniciar Pomodoro',
                'pause_pomodoro': 'Pausar',
                'stop_pomodoro': 'Detener',
                'work_session': 'Sesión de Trabajo',
                'break_session': 'Tiempo de Descanso',
                'pomodoro_completed': '¡Pomodoro Completado!',
                
                // Tema
                'theme_light': 'Tema Claro',
                'theme_dark': 'Tema Oscuro',
                'toggle_theme': 'Cambiar Tema',
                
                // Idioma
                'language': 'Idioma',
                'change_language': 'Cambiar Idioma',
                
                // Recordatorios
                'reminder': 'Recordatorio',
                'set_reminder': 'Establecer Recordatorio',
                'reminder_time': 'Hora del Recordatorio',
                
                // Estadísticas y Progreso
                'statistics': 'Estadísticas',
                'progress': 'Progreso',
                'completion_rate': 'Tasa de Finalización',
                'total_tasks': 'Total de Tareas',
                'completed_today': 'Completadas Hoy',
                'productivity': 'Productividad',
                
                // Subtareas
                'subtasks': 'Subtareas',
                'add_subtask': 'Agregar Subtarea',
                'subtask_placeholder': 'Ingresa subtarea...',
                
                // Mensajes
                'task_added': 'Tarea agregada',
                'task_completed': 'Tarea completada',
                'task_deleted': 'Tarea eliminada',
                'task_reordered': 'Tarea reordenada',
                'all_completed_cleared': 'Todas las tareas completadas eliminadas',
                'no_completed_tasks': 'No hay tareas completadas',
                'drag_to_reorder': 'Arrastrar para reordenar',
                
                // Atajos
                'shortcuts': 'Atajos',
                'shortcut_add': 'Enter - Agregar tarea',
                'shortcut_search': 'Ctrl+F - Buscar',
                'shortcut_clear': 'Ctrl+D - Limpiar completadas'
            }
        };
    }

    // 獲取翻譯文本
    t(key, params = {}) {
        const translation = this.translations[this.currentLanguage]?.[key] || 
                          this.translations['zh-TW'][key] || 
                          key;
        
        // 支持參數替換
        return translation.replace(/\{\{(\w+)\}\}/g, (match, param) => {
            return params[param] || match;
        });
    }

    // 設置語言
    setLanguage(language) {
        if (this.translations[language]) {
            this.currentLanguage = language;
            localStorage.setItem('language', language);
            this.updateUI();
        }
    }

    // 獲取當前語言
    getCurrentLanguage() {
        return this.currentLanguage;
    }

    // 獲取可用語言列表
    getAvailableLanguages() {
        return {
            'zh-TW': '繁體中文',
            'en': 'English',
            'ja': '日本語',
            'ko': '한국어',
            'es': 'Español'
        };
    }

    // 更新UI中的所有文本
    updateUI() {
        // 更新所有帶有 data-i18n 屬性的元素
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            element.textContent = this.t(key);
        });

        // 更新所有帶有 data-i18n-placeholder 屬性的元素
        document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
            const key = element.getAttribute('data-i18n-placeholder');
            element.placeholder = this.t(key);
        });

        // 更新所有帶有 data-i18n-title 屬性的元素
        document.querySelectorAll('[data-i18n-title]').forEach(element => {
            const key = element.getAttribute('data-i18n-title');
            element.title = this.t(key);
        });

        // 觸發自定義事件，通知其他組件語言已更改
        document.dispatchEvent(new CustomEvent('languageChanged', {
            detail: { language: this.currentLanguage }
        }));
    }

    // 初始化多語言支持
    init() {
        this.updateUI();
        
        // 監聽DOM變化，自動更新新添加的元素
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                mutation.addedNodes.forEach((node) => {
                    if (node.nodeType === Node.ELEMENT_NODE) {
                        // 更新新添加的元素
                        if (node.hasAttribute && node.hasAttribute('data-i18n')) {
                            const key = node.getAttribute('data-i18n');
                            node.textContent = this.t(key);
                        }
                        
                        // 更新新添加元素的子元素
                        node.querySelectorAll && node.querySelectorAll('[data-i18n]').forEach(element => {
                            const key = element.getAttribute('data-i18n');
                            element.textContent = this.t(key);
                        });
                    }
                });
            });
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }
}

// 創建全局實例
window.i18n = new I18n();