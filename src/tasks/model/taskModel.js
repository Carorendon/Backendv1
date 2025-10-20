import mongoose from "mongoose";

const {Schema, model} = mongoose;

const taskSchema = new Schema({
    title:{
        type: String,
        required: true,
        trim: true,
    },
    description:{
        type: String,
        required: false,
        default: null
    },
    status:{
        type: String,
        enum: ["completada", "pendiente"],
        default: "pendiente",
    },
}, {timestamps: true});


const taskModel = model("task", taskSchema);
export default taskModel;
        