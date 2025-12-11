const cors = require('cors');
const allowedOrigin = process.env.ALLOWED_ORIGINS.split(',');
const corsOptions={
    origin:function(origin,callback){
    if(!origin) return callback(null,true);
    if(allowedOrigin.includes(origin)){
        callback(null,true);
    }else{
        callback(new Error('Cors policy, origin not allowed'),false);
    }

    },
    credentials:true,
    methods:['GET','POST','PUT','DELETE','PATCH'],
    allowedHeaders:['Content-Type','Authorization']
}


module.exports=cors(corsOptions);
