const mongoose = require('mongoose')


const statusSchema = new mongoose.Schema({

    uid: {
        type: String,
        requried: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        require: true
    },
    imagename: {
        type: String,
    },
    date:{
        type:String,
        requried:true
    }
}, { timestamps: true })


const statusModel=mongoose.model("status",statusSchema)

module.exports=statusModel
