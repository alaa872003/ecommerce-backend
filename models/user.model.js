const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const userSchema = mongoose.Schema({
    name:{
        type:String,
        // required:true
    },
    email:{
        type:String,
        unique:true,
        // required:true,
        trim:true,
        lowerCase:true
    },
    password:{
        type:String,
        // required:true
    },
    phone:{
        type:String,
    },
    address:[{
        fullAddress:{
            type:String
        },
        isDefault:{
            type:Boolean,
            default:true
        }
    }],
    role:{
        type:String,
        enum:['admin','client']
    },
    isAccountDeleted:{
        type:Boolean,
        default:false
    }
});

// Hashing password

userSchema.pre('save',async function (next) {
    if(this.isModified('password')){
        this.password = await bcrypt.hash(this.password,12);
    }
    return next();
})

userSchema.methods.correctPassword=async function(inputPassword){
    return await bcrypt.compare(inputPassword,this.password);
}


module.exports=mongoose.model('User',userSchema);