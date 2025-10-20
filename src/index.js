process.loadEnvFile();

import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { connectDb } from './database/connect.js';

connectDb();

//**importar las rutas task */

import taskRoutes from "./tasks/routes/task.routes.js";

const app = express();

//setear elpuerto por donde escuchare el servidor
app.set("Port", process.env.PORT);
app.use(morgan("dev"));
app.use(cors({origin:"*" }));
app.use(express.urlencoded({extended: true}));
app.use(express.json());

//** usar endpoints */

app.use("/tasks", taskRoutes)

app.listen(app.get("Port"), ()=>{
    console.log("Servidor en el puerto", app.get("Port"));
});