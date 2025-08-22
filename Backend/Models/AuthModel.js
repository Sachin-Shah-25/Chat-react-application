const mongoose=require('mongoose')


const userSchema=new mongoose.Schema({
    username:{
        type:String,
        requried:true
    },
    lasttime:{
        type:String,
    },
    lastdate:{
        type:String
    },
    lastmonth:{
        type:String
    },
    uid:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        requried:true
    },
    password:{
        type:String,
        requried:true
    },
    profile:{
        type:String
    },
    date:{
        type:Date,
        default:Date.now()
    },
    bio:{
        type:String,
        default:"I am new here"
    }
},{timestamps:true})


const authModel=mongoose.model("users",userSchema);

module.exports=authModel