import taskModel from "../model/taskModel.js";
import { response } from "../../helpers/response.js";



//**servicio para listar todas las tareas de la base de datos   */
export const getAllTasks = async(req,res) =>{
    try {
        const tasks= await taskModel.find().sort({createdAt: -1}); //ordenar de forma descendente por fecha de creacion

        return response(res, 200, true, tasks, "lista de tareas");
    }catch (error) {
        
        return response(res, 500, false, null, error.message); 
    }
};


//**servicio para crear una tarea  */
export const createTask = async(req,res) =>{
    try {
        const { title, description, status } = req.body;

        const newTask = new taskModel({
            title,
            description,    
            status,
        });

       await newTask.save();

       return response(res, 201, true, newTask, "tarea creada");
    } catch (error) {
        return response(res, 500, false, null, error.message); 
    }
};

//**servicio para listar tareas por id */

export const getTaskById = async(req,res) =>{
 try{
    const { id } = req.params;
    const taskfound=await taskModel.findById(id);

    if(!taskfound){
        return response(res, 404, false, null, "tarea no encontrada");
    }
    return response(res, 200, true, taskfound, "tarea encontrada");
    }catch (error) {
        return response(res, 500, false, null, error.message);
 }
};

//**servicio para eliminar una tarea  */
export const deleteTask = async(req,res) =>{
    try {
        const { id } = req.params;
        const taskFound= await taskModel.findById(id);
        if(!taskFound){
            return response(res, 404, false, null, "tarea no encontrada");
        }
        await taskFound.deleteOne();
        return response(res, 200, true, taskDeleted, "tarea eliminada");
    } catch (error) {
        return response(res, 500, false, null, error.message); 
    }       
};