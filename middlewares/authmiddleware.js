// global middleware 
function logger(req ,res,next){
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`)
    next();
}

// route specific middle ware 
// function checker(req, res ,next){
//     const toke = req.headers["token"];
//     if(!toke){
//         return res.status(401).json({error : "unauthorized"});
//     }
//     req.user = {id : 1 , name : req.body.name};
//     next();
// }


module.exports = logger 