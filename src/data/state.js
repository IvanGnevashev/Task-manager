import {saveTasks} from '../api/storage'

export let tasks = [];

function addTask(text) {
    const task = {
        id: Date.now(),
        text: text,
        completed: false
    };
    tasks.push(task);
};

function delTask(idTask) {
    const newTasks = tasks.filter(task => task.id != idTask);
    tasks = newTasks;
};

function switchTask(idTask) {
    const newTasks = tasks.map(task => {
        if(task.id === idTask) {
            return {
                ...task,
                completed: !task.completed
            }
        } else {
            return task
        }
    });
    tasks = newTasks;
};

function getAllTasks() {
    return structuredClone(tasks)
};
