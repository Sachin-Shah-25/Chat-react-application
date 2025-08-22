const bcrypt = require('bcrypt')
const authModel = require('../Models/AuthModel')
const jw = require('jsonwebtoken')
const messagemodel = require('../Models/MessageModel')
const statusModel = require('../Models/StatusMode')


const registerUser = async (req, res, next) => {
    try {
        const { username, email, password } = req.body
        const create_hash = await bcrypt.hash(password, 10)

        const user = await isUserExistsFun(email.toLowerCase())
        if (user) {
            return next({
                message: "Email Alreay Registred",
                status: 409
            })
        }
        const getId = crypto.randomUUID()
        await authModel.create({
            username,
            uid: getId,
            email: email.toLocaleLowerCase(),
            password: create_hash,
        })

        return res.status(201)
            .json({
                "success": true,
                "message": "Account Created Succesfully"
            })
    } catch (error) {
        next(error)
    }
}

const loginUser = async (req, res, next) => {
    try {
        const { email, password } = req.body
        const user = await isUserExistsFun(email.toLowerCase())
        if (!user) {
            return next({
                message: "Email Doesn't Exists",
                status: 409
            })
        }

        const checkPassword = await bcrypt.compare(password, user.password)
        if (!checkPassword) {
            return next({
                message: "Password doen't match",
                status: 409
            })
        }
        const token = await jw.sign({
            username: user.username,
            profile: user.profile,
            email: user.email,
            uid: user.uid,
            _id: user._id
        }, process.env.MY_KEY)

        res.cookie(process.env.TOKEN_KEY, token, {
            httpOnly: false,
            secure: false,
            maxAge: 24 * 60 * 60 * 1000
        })

        return res.status(200)
            .json({
                "success": true,
                "message": "Login SuccessFully",
                "user": user
            })
    } catch (error) {
        next(error)
    }

}

const isUserExistsFun = async (email) => {
    const getUser = await authModel.findOne({ email })
    return getUser
}
const getAllUser = async (req, res, next) => {
    try {
        const getId = req.user._id
        const getAll = await authModel.find({}).lean()
        const getUpdateUser = await Promise.all(getAll.map(async (user) => {

            const getChatsByUser = await messagemodel.findOne({ uid: user.uid, receiverId: getId }).sort({ createdAt: -1 }).lean()
            return {
                ...user,
                lastchat: getChatsByUser ? getChatsByUser.msg : ""
            }
        }))
        return res.status(200).json({
            "success": true,
            res: getUpdateUser,
            message: "Done"
        })
    } catch (error) {
        next(error)
    }
}

const myProfileFun = async (req, res, next) => {
    try {
        getUser = req.user;
        const findUser = await authModel.findOne({ email: getUser.email })
        return res.status(200).json({
            "success": true,
            res: findUser,
            message: "Done"
        })
    } catch (error) {
        next(error)
    }
}

const sessionUpdateFun = async (req, res, next) => {
    try {
        const getId = req.user._id
        const getUser = await authModel.findOne({ _id: getId })
        authModel.findOneAndUpdate({ _id }, { $set: { name: "", age: "" } })
        const currentDate = Date.now()
        const d = new Date(currentDate)
        var hours = d.getHours()
        var minutes = d.getMinutes()
        var getDate = ""
        if (hours > 12) {
            minutes = minutes < 10 ? "0" + minutes : minutes
            getDate = `${hours - 12}:${minutes} PM`
        }
        else if (hours == 12) {
            minutes = minutes < 10 ? "0" + minutes : minutes
            getDate = `${minutes} minutes ago`
        }
        else {
            getDate = getDate = `${hours}:${minutes} AM`
        }
        getUser.lasttime = getDate
        getUser.lastdate = d.getDate()
        await getUser.save()
    } catch (error) {
        next(error)
    }
}

const profileUpdateFun = async (req, res, next) => {
    try {
        const file = req.file
        const getId = req.user._id

        const getUser = await authModel.findOneAndUpdate({ _id: getId })
        getUser.profile = file.filename
        await getUser.save()


        return res.status(201).json({})
    } catch (error) {
        next(error)
    }
}
const bioUpdateFun = async (req, res, next) => {
    try {
        const { bio } = req.body

        const getId = req.user._id

        const a = await authModel.findOneAndUpdate({ _id: getId }, { $set: { bio } }, { new: true })
        return res.status(200).json({})
    } catch (error) {
        next(error)
    }
}

const statusUpdate = async (req, res, next) => {
    try {
        const files = req.files
        const getId = req.user._id
        const getUid = req.user.uid

        await Promise.all(
            files.map(file =>
                statusModel.create({
                    userId: getId,
                    uid: getUid,
                    date: Date.now(),
                    imagename: file.filename
                })
            )
        );


        return res.status(201).json({
            success: true,
            message: "Done"
        })
    } catch (error) {
        next(error)
    }
}

const getAllStatusFun = async (req, res, next) => {
    try {
        const now = Date.now();
        const last24hr = now - 86400000;

        const getAllStatus = await statusModel.find({
            date: { $gte: last24hr, $lte: now }
        });

        return res.status(200)
            .json({
                success: true,
                message: "Done",
                status: getAllStatus
            })
    } catch (error) {
        next(error)
    }
}

module.exports = { sessionUpdateFun, loginUser, registerUser, getAllUser, myProfileFun, profileUpdateFun, bioUpdateFun, statusUpdate, getAllStatusFun }
