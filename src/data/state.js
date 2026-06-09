import {saveTasks} from '../api/storage'

export const statusModel = [];

function addTask(id, text, ) {
    const task = {
        id: '',
        text: text,
        completed: ''
    };
    statusModel.push(task);
};

function delTask(idTask) {
    statusModel.filter(obj => obj.id != idTask);
};

function switchTask() {

};

function getAllTasks() {

};
