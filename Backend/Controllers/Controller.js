const messagemodel = require("../Models/MessageModel")


const getLastestMessageFun = async (req, res, next) => {

    try {
        const { senderId, receiverId } = req.body
        const getSize = req.headers.size
        const getAllMessage = await messagemodel.find({
            $or: [
                { senderId, receiverId },
                { senderId: receiverId, receiverId: senderId }
            ]
        }).sort({ createdAt: 1 })
        const getUpdated = getAllMessage.length - getSize
        if (getUpdated == 1) {

            const getLastestMsg = getAllMessage[getAllMessage.length - 1]
            return res.status(200)
                .json({
                    success: true,
                    message: "All Messages",
                    allmessages: getLastestMsg
                })
        }
        else {

            return res.status(200)
                .json({
                    success: true,
                    message: "All Messages",
                    allmessages: getAllMessage
                })

        }

    } catch (error) {
        next(error)
    }

}

const sendFileFun=async (req,res,next) => {
    try {
        
        const getFileName=req.file

        return res.status(201).json({
            success:true,
            imagename:getFileName.filename
        })
        
    } catch (error) {
        next(error)
    }
}

const allChatsFun=async (req,res,next) => {
    try {
        const getAllChats=await messagemodel.find({})
        return res.status(200)
        .json({
            success:true,
            message:"Done",
            allChats:getAllChats
        })
    } catch (error) {
        next(error)
    }
}



module.exports = { getLastestMessageFun,sendFileFun ,allChatsFun}