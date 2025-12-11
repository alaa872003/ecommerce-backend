const mongoose = require('mongoose');
const connectDB=async()=>{
    try{
        const connectionString=process.env.MONGO_URI;
        await mongoose.connect(connectionString);
        console.log('Database Connected');
    }catch(err){
        console.log(err.message);
        // colse app
        process.exit(1);
    }
}

module.exports=connectDB;