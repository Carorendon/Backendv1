import * as Yup from "yup";

export const updateTaskSchema=Yup.object().shape({
    title: Yup.string()
    .min(3, "El titulo debe tener al menos 3 caracteres")
    .max(50, "El titulo debe tener como maximo 50 caracteres"),

    description: Yup.string()
    .min(10, "La descripcion debe tener al menos 10 caracteres")
    .max(1000, "La descripcion debe tener como maximo 1000 caracteres"),

    status: Yup.string()
    .oneOf(["completada", "pendiente"])
    .default("pendiente"),
});

export const createTaskSchema=Yup.object().shape({
    title: Yup.string()
    .required("El titulo es obligatorio")
    .min(3, "El titulo debe tener al menos 3 caracteres")
    .max(50, "El titulo debe tener como maximo 50 caracteres"),

    description: Yup.string()
    .min(10, "La descripcion debe tener al menos 10 caracteres")
    .max(1000, "La descripcion debe tener como maximo 1000 caracteres"),

    status: Yup.string()
    .transform(value => value.tolowerCase())
    .oneOf(["completada", "pendiente"])
    .default("pendiente"),
});