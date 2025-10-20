import { getAllTasks, createTask, getTaskById, deleteTask } from "../service/task.service.js";

//**controlador paraobtener todas las tareas    */
export const controllerGetAllTasks=(req,res)=>{
    return getAllTasks(req,res);
};


//**controlador para crear una tarea  */
export const controllerCreateTask=(req,res)=>{
    return createTask(req,res);
};

//**controlador para obterner tarea por id */
export const controllerGetTaskById=(req,res)=>{
    return getTaskById(req,res);
}

//**controlador para eliminar una tarea *
export const controllerDeleteTask=(req,res)=>{
    return deleteTask(req,res);
};