import {saveTasks} from '../api/storage'

export const tasks = [];

function addTask(text) {
    const task = {
        id: Date.now(),
        text: text,
        completed: false
    };
    tasks.push(task);
};

function delTask(idTask) {
    tasks.slice()
};

function switchTask() {

};

function getAllTasks() {

};
