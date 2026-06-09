export function saveTasks(tasks) {
    localStorage.setItem('tasks', JSON.stringify(tasks));
};

export function getTasks() {
    const tasksJSON = localStorage.getItem('tasks')
    if (tasksJSON !== null) {
        return JSON.parse(tasksJSON);
    } else {    
        return [];
    }
}