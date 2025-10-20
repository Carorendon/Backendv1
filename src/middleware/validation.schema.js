
import { } from "yup";

export const validateSchema=(schema)=>{
    return async (req,res,next)=>{

        try {
        const resultValidation=await schema.validate(req.body,{
            abortEarly: false, // mostrar todos los errores de validacion
            stripUnknown: true, //eliminar campos no definidos en el schema
        });

        req.body= resultValidation
        next()
        }
        catch (error) {
            console.log(error.inner);

        if (error.inner && Array.isArray(error.inner)) { 
            return res.status(400).send({
                ok: false,
                message:"Error de validacion",
                errors: error.inner.map(err=>({
                    field: err.path,
                    message: err.message
                })),
            });
    }
 }
    };
};
