export const response=(res,statusCode,ok,data,message)=>{
    return res.status(statusCode).send({
        ok,
        data,
        message,
    });
}

