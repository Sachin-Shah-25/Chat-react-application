const mongoose=require('mongoose')

const msgSchema=new mongoose.Schema({

    msg:{
        type:String,
        requried:true
    },
    uid:{
       type:String,
       require:true
    },
    imagefile:{
        type:String,
        default:""
    },
    senderId:{
        type:mongoose.Schema.Types.ObjectId,
        requried:true,
        ref:"users"
    },
    receiverId:{
        type:mongoose.Schema.Types.ObjectId,
        requried:true,
        ref:"users"
    }
},{timestamps:true})

const messagemodel=mongoose.model("message",msgSchema)

module.exports=messagemodel