import { Router } from "express";
import { controllerGetAllTasks, controllerCreateTask,controllerGetTaskById, controllerDeleteTask } from "../controller/task.controller.js";
import { createTaskSchema } from "../validation/task.schema.validation.js";
import { validateSchema } from "../../middleware/validation.schema.js";

const route = Router();

route.get("/", controllerGetAllTasks);

route.get("/:id", controllerGetTaskById);
route.post("/", validateSchema(createTaskSchema), controllerCreateTask);

route.delete("/:id", controllerDeleteTask);

export default route;