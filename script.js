/**
 * Task Manager Application
 * Handles task creation, deletion, completion, and filtering
 */

class TaskManager {
    constructor() {
        this.tasks = [];
        this.currentFilter = 'all';
        this.taskIdCounter = 1;
        
        // DOM elements
        this.taskForm = document.getElementById('task-form');
        this.taskInput = document.getElementById('task-input');
        this.taskList = document.getElementById('task-list');
        this.emptyState = document.getElementById('empty-state');
        this.announcements = document.getElementById('announcements');
        
        // Statistics elements
        this.totalTasksElement = document.getElementById('total-tasks');
        this.completedTasksElement = document.getElementById('completed-tasks');
        this.pendingTasksElement = document.getElementById('pending-tasks');
        
        // Filter buttons
        this.filterButtons = document.querySelectorAll('.filter-btn');
        
        // Theme toggle
        this.themeToggle = document.getElementById('theme-toggle');
        this.currentTheme = 'light';
        
        this.init();
    }
    
    /**
     * Initialize the application
     */
    init() {
        this.bindEvents();
        this.loadThemeFromStorage();
        this.loadTasksFromStorage();
        this.updateDisplay();
        this.taskInput.focus();
    }
    
    /**
     * Bind event listeners
     */
    bindEvents() {
        // Form submission
        this.taskForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addTask();
        });
        
        // Filter buttons
        this.filterButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.setFilter(e.target.dataset.filter);
            });
        });
        
        // Keyboard navigation for filter buttons
        this.filterButtons.forEach(button => {
            button.addEventListener('keydown', (e) => {
                this.handleFilterKeyNavigation(e);
            });
        });
        
        // Theme toggle
        this.themeToggle.addEventListener('click', () => {
            this.toggleTheme();
        });
        
        // Save tasks when page is about to unload
        window.addEventListener('beforeunload', () => {
            this.saveTasksToStorage();
            this.saveThemeToStorage();
        });
        
        // Handle visibility change to save tasks
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.saveTasksToStorage();
                this.saveThemeToStorage();
            }
        });
        
        // Listen for system theme changes
        if (window.matchMedia) {
            window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
                // Only auto-switch if user hasn't manually set a preference
                const savedTheme = localStorage.getItem('taskManagerTheme');
                if (!savedTheme) {
                    this.currentTheme = e.matches ? 'dark' : 'light';
                    this.applyTheme();
                }
            });
        }
    }
    
    /**
     * Add a new task
     */
    addTask() {
        const taskText = this.taskInput.value.trim();
        
        if (!taskText) {
            this.announceToScreenReader('Please enter a task description');
            this.taskInput.focus();
            return;
        }
        
        if (taskText.length > 200) {
            this.announceToScreenReader('Task description is too long. Please keep it under 200 characters.');
            this.taskInput.focus();
            return;
        }
        
        const task = {
            id: this.taskIdCounter++,
            text: taskText,
            completed: false,
            createdAt: new Date().toISOString()
        };
        
        this.tasks.push(task);
        this.taskInput.value = '';
        this.updateDisplay();
        this.saveTasksToStorage();
        
        this.announceToScreenReader(`Task "${taskText}" added successfully`);
        this.taskInput.focus();
    }
    
    /**
     * Delete a task
     */
    deleteTask(taskId) {
        const taskIndex = this.tasks.findIndex(task => task.id === taskId);
        
        if (taskIndex === -1) return;
        
        const taskText = this.tasks[taskIndex].text;
        this.tasks.splice(taskIndex, 1);
        this.updateDisplay();
        this.saveTasksToStorage();
        
        this.announceToScreenReader(`Task "${taskText}" deleted`);
    }
    
    /**
     * Toggle task completion status
     */
    toggleTask(taskId) {
        const task = this.tasks.find(task => task.id === taskId);
        
        if (!task) return;
        
        task.completed = !task.completed;
        task.completedAt = task.completed ? new Date().toISOString() : null;
        
        this.updateDisplay();
        this.saveTasksToStorage();
        
        const status = task.completed ? 'completed' : 'marked as pending';
        this.announceToScreenReader(`Task "${task.text}" ${status}`);
    }
    
    /**
     * Set the current filter
     */
    setFilter(filter) {
        this.currentFilter = filter;
        
        // Update filter button states
        this.filterButtons.forEach(button => {
            const isActive = button.dataset.filter === filter;
            button.classList.toggle('active', isActive);
            button.setAttribute('aria-pressed', isActive.toString());
        });
        
        this.updateTaskListDisplay();
        
        // Announce filter change
        const filterText = filter === 'all' ? 'all tasks' : `${filter} tasks`;
        this.announceToScreenReader(`Now showing ${filterText}`);
    }
    
    /**
     * Get filtered tasks based on current filter
     */
    getFilteredTasks() {
        switch (this.currentFilter) {
            case 'completed':
                return this.tasks.filter(task => task.completed);
            case 'pending':
                return this.tasks.filter(task => !task.completed);
            default:
                return this.tasks;
        }
    }
    
    /**
     * Update the entire display
     */
    updateDisplay() {
        this.updateStatistics();
        this.updateTaskListDisplay();
    }
    
    /**
     * Update task statistics
     */
    updateStatistics() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(task => task.completed).length;
        const pending = total - completed;
        
        this.totalTasksElement.textContent = total;
        this.completedTasksElement.textContent = completed;
        this.pendingTasksElement.textContent = pending;
    }
    
    /**
     * Update task list display
     */
    updateTaskListDisplay() {
        const filteredTasks = this.getFilteredTasks();
        
        // Clear existing tasks
        this.taskList.innerHTML = '';
        
        if (filteredTasks.length === 0) {
            this.emptyState.classList.remove('hidden');
            this.updateEmptyStateMessage();
        } else {
            this.emptyState.classList.add('hidden');
            this.renderTasks(filteredTasks);
        }
    }
    
    /**
     * Update empty state message based on current filter
     */
    updateEmptyStateMessage() {
        const emptyIcon = this.emptyState.querySelector('.empty-icon');
        const emptyTitle = this.emptyState.querySelector('h3');
        const emptyDescription = this.emptyState.querySelector('p');
        
        switch (this.currentFilter) {
            case 'completed':
                emptyIcon.textContent = '✅';
                emptyTitle.textContent = 'No completed tasks';
                emptyDescription.textContent = 'Complete some tasks to see them here!';
                break;
            case 'pending':
                emptyIcon.textContent = '📋';
                emptyTitle.textContent = 'No pending tasks';
                emptyDescription.textContent = 'Great job! All tasks are completed.';
                break;
            default:
                emptyIcon.textContent = '📝';
                emptyTitle.textContent = 'No tasks yet';
                emptyDescription.textContent = 'Add your first task to get started!';
        }
    }
    
    /**
     * Render tasks in the list
     */
    renderTasks(tasks) {
        tasks.forEach((task, index) => {
            const taskElement = this.createTaskElement(task, index);
            this.taskList.appendChild(taskElement);

        });
    }
    
    /**
     * Create a task element
     */
    createTaskElement(task, index) {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        li.setAttribute('role', 'listitem');
        li.setAttribute('data-task-id', task.id);
        
        // Add animation class for new tasks
        if (this.tasks[this.tasks.length - 1]?.id === task.id) {
            li.classList.add('new');
            // Remove animation class after animation completes
            setTimeout(() => li.classList.remove('new'), 300);
        }
        
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'task-checkbox';
        checkbox.checked = task.completed;
        checkbox.id = `task-${task.id}`;
        checkbox.setAttribute('aria-describedby', `task-text-${task.id}`);
        checkbox.addEventListener('change', () => this.toggleTask(task.id));
        
        const label = document.createElement('label');
        label.htmlFor = `task-${task.id}`;
        label.className = 'task-text';
        label.id = `task-text-${task.id}`;
        label.textContent = task.text;
        
        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'task-actions';
        
        const deleteButton = document.createElement('button');
        deleteButton.className = 'delete-btn';
        deleteButton.setAttribute('aria-label', `Delete task: ${task.text}`);
        deleteButton.innerHTML = '🗑️';
        deleteButton.addEventListener('click', () => {
            if (confirm(`Are you sure you want to delete the task "${task.text}"?`)) {
                this.deleteTask(task.id);
            }
        });
        
        actionsDiv.appendChild(deleteButton);
        
        li.appendChild(checkbox);
        li.appendChild(label);
        li.appendChild(actionsDiv);
        
        return li;
    }
    
    /**
     * Handle keyboard navigation for filter buttons
     */
    handleFilterKeyNavigation(e) {
        const buttons = Array.from(this.filterButtons);
        const currentIndex = buttons.indexOf(e.target);
        
        switch (e.key) {
            case 'ArrowLeft':
                e.preventDefault();
                const prevIndex = currentIndex > 0 ? currentIndex - 1 : buttons.length - 1;
                buttons[prevIndex].focus();
                break;
            case 'ArrowRight':
                e.preventDefault();
                const nextIndex = currentIndex < buttons.length - 1 ? currentIndex + 1 : 0;
                buttons[nextIndex].focus();
                break;
            case 'Home':
                e.preventDefault();
                buttons[0].focus();
                break;
            case 'End':
                e.preventDefault();
                buttons[buttons.length - 1].focus();
                break;
        }
    }
    
    /**
     * Announce messages to screen readers
     */
    announceToScreenReader(message) {
        this.announcements.textContent = message;
        // Clear the message after a short delay to allow for re-announcements
        setTimeout(() => {
            this.announcements.textContent = '';
        }, 1000);
    }
    
    /**
     * Save tasks to localStorage
     */
    saveTasksToStorage() {
        try {
            const data = {
                tasks: this.tasks,
                taskIdCounter: this.taskIdCounter,
                lastSaved: new Date().toISOString()
            };
            localStorage.setItem('taskManagerData', JSON.stringify(data));
        } catch (error) {
            console.error('Error saving tasks to storage:', error);
            this.announceToScreenReader('Error saving tasks. Your changes may not be preserved.');
        }
    }
    
    /**
     * Load tasks from localStorage
     */
    loadTasksFromStorage() {
        try {
            const savedData = localStorage.getItem('taskManagerData');
            if (savedData) {
                const data = JSON.parse(savedData);
                this.tasks = data.tasks || [];
                this.taskIdCounter = data.taskIdCounter || 1;
                
                // Validate loaded data
                this.tasks = this.tasks.filter(task => 
                    task && 
                    typeof task.id === 'number' && 
                    typeof task.text === 'string' && 
                    typeof task.completed === 'boolean'
                );
            }
        } catch (error) {
            console.error('Error loading tasks from storage:', error);
            this.tasks = [];
            this.taskIdCounter = 1;
        }
    }
    
    /**
     * Toggle between light and dark themes
     */
    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.applyTheme();
        this.saveThemeToStorage();
        
        const themeText = this.currentTheme === 'dark' ? 'dark mode' : 'light mode';
        this.announceToScreenReader(`Switched to ${themeText}`);
    }
    
    /**
     * Apply the current theme to the document
     */
    applyTheme() {
        document.documentElement.setAttribute('data-theme', this.currentTheme);
    }
    
    /**
     * Save theme preference to localStorage
     */
    saveThemeToStorage() {
        try {
            localStorage.setItem('taskManagerTheme', this.currentTheme);
        } catch (error) {
            console.error('Error saving theme to storage:', error);
        }
    }
    
    /**
     * Load theme preference from localStorage
     */
    loadThemeFromStorage() {
        try {
            const savedTheme = localStorage.getItem('taskManagerTheme');
            if (savedTheme && (savedTheme === 'light' || savedTheme === 'dark')) {
                this.currentTheme = savedTheme;
            } else {
                // Check system preference for dark mode
                const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
                this.currentTheme = prefersDark ? 'dark' : 'light';
            }
            this.applyTheme();
        } catch (error) {
            console.error('Error loading theme from storage:', error);
            this.currentTheme = 'light';
            this.applyTheme();
        }
    }
    
    /**
     * Clear all tasks (utility method for development/testing)
     */
    clearAllTasks() {
        if (confirm('Are you sure you want to delete all tasks? This action cannot be undone.')) {
            this.tasks = [];
            this.updateDisplay();
            this.saveTasksToStorage();
            this.announceToScreenReader('All tasks cleared');
            this.taskInput.focus();
        }
    }
    
    /**
     * Export tasks as JSON (utility method)
     */
    exportTasks() {
        const dataStr = JSON.stringify({
            tasks: this.tasks,
            exportDate: new Date().toISOString(),
            version: '1.0'
        }, null, 2);
        
        const blob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `tasks-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        this.announceToScreenReader('Tasks exported successfully');
    }
}

// Utility functions for additional features
const TaskUtils = {
    /**
     * Get task statistics
     */
    getTaskStats(tasks) {
        const total = tasks.length;
        const completed = tasks.filter(task => task.completed).length;
        const pending = total - completed;
        
        return {
            total,
            completed,
            pending,
            completionRate: total > 0 ? Math.round((completed / total) * 100) : 0
        };
    },
    
    /**
     * Sort tasks by different criteria
     */
    sortTasks(tasks, criteria = 'createdAt', direction = 'desc') {
        return [...tasks].sort((a, b) => {
            let aVal, bVal;
            
            switch (criteria) {
                case 'text':
                    aVal = a.text.toLowerCase();
                    bVal = b.text.toLowerCase();
                    break;
                case 'completed':
                    aVal = a.completed ? 1 : 0;
                    bVal = b.completed ? 1 : 0;
                    break;
                case 'createdAt':
                default:
                    aVal = new Date(a.createdAt);
                    bVal = new Date(b.createdAt);
            }
            
            if (direction === 'asc') {
                return aVal > bVal ? 1 : aVal < bVal ? -1 : 0;
            } else {
                return aVal < bVal ? 1 : aVal > bVal ? -1 : 0;
            }
        });
    },
    
    /**
     * Search tasks by text
     */
    searchTasks(tasks, query) {
        const searchTerm = query.toLowerCase().trim();
        if (!searchTerm) return tasks;
        
        return tasks.filter(task => 
            task.text.toLowerCase().includes(searchTerm)
        );
    }
};

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Check if browser supports required features
    if (!window.localStorage) {
        console.warn('localStorage not supported. Tasks will not be saved between sessions.');
    }
    
    // Create global task manager instance
    window.taskManager = new TaskManager();
    
    // Add some development utilities to window object
    if (process?.env?.NODE_ENV === 'development') {
        window.TaskUtils = TaskUtils;
        window.clearTasks = () => window.taskManager.clearAllTasks();
        window.exportTasks = () => window.taskManager.exportTasks();
    }
});

// Handle errors gracefully
window.addEventListener('error', (error) => {
    console.error('Application error:', error);
    
    // Try to save tasks if there's an error
    if (window.taskManager) {
        try {
            window.taskManager.saveTasksToStorage();
        } catch (saveError) {
            console.error('Could not save tasks after error:', saveError);
        }
    }
});

// Handle unhandled promise rejections
window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
    event.preventDefault(); // Prevent the default browser behavior
});