import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { data } from "react-router-dom";
import { toast } from "react-toastify";



export const AppContext = createContext()


export const ContextProvider = ({ children }) => {
    const [getUser, setUser] = useState()
    const [allUser, setAllUser] = useState([])
    const [activeUser, setActiveUser] = useState("")
    const [getPrevChat, setPrevChat] = useState([])
    const [getFilterChat, setFilterChat] = useState([])
    const [preview, setpreview] = useState(null)
    const [showSearch, hideSearch] = useState(false)
    const [showUserProfile, hideUserProfile] = useState(false)
    const [getAllChats, setAllChats] = useState([])
    const [AllStatus, setAllStatus] = useState([])
    const [activeStatus, setActiveStatus] = useState([])
    const [showStatus, hideStatus] = useState(false)
    const [showAdminDetail, hideAdminDetail] = useState()


    const getAllUser = () => {
        if(!getUser){
            return
        }
        axios.get("http://localhost:8000/api/all", { withCredentials: true })
            .then((data) => {
                const filterUser = Array.from(data.data.res).filter((user) => user._id != getUser._id)
                setAllUser(filterUser)
            }).catch((e) => {
                console.log(e)
            })
    }
    const getUserFun = () => {
        axios.get("http://localhost:8000/api/profile", {
            withCredentials: true
        })
            .then((data) => {
                setUser(data.data.res)
            }).catch((e) => {
                console.log(e.message || "Something Went Wrong ")
            })
    }

    const getChatsfun = (check) => {
        if (!getUser) {
            return
        }
        const d = {
            senderId: getUser._id,
            receiverId: activeUser._id
        }
        axios.post("http://localhost:8000/urll/find-latest", JSON.stringify(d), {
            withCredentials: true,
            headers: {
                "Content-Type": "application/json",
                "size": check ? 0 : getPrevChat.length
            }
        }).then(data => {
            setPrevChat((prev) => { 
                if (check && Array.isArray(data.data.allmessages)) { 
                    const allChats = data.data.allmessages
                    const chatUpdated = allChats.map((elem) => {
                        const date = new Date(elem.createdAt)
                        const get_time = date.toLocaleTimeString("en-US", { timeZone: "Asia/Kolkata" })
                        const get_date = date.toLocaleDateString("en-US", { timeZone: "Asia/Kolkata" })

                        return { ...elem, chattime: get_time, chatdate: get_date }
                    })

                    return chatUpdated
                }
                else {
                    const getSingleMessage = data.data.allmessages
                    const date = new Date(getSingleMessage.createdAt)
                    const get_time = date.toLocaleTimeString("en-US", { timeZone: "Asia/Kolkata" })
                    const get_date = date.toLocaleDateString("en-US", { timeZone: "Asia/Kolkata" })

                    const up = { ...getSingleMessage, chattime: get_time, chatdate: get_date }
                    const newUpdatedMessage = [...prev, up]
                    return newUpdatedMessage
                }
            })
        }).catch(error => {
            toast.error(error.message || "Something Went Wrong")
        })
    }

    const sendImagesFun = (data) => {
        axios.post("http://localhost:8000/urll/sendfile", data, {
            withCredentials: true,
            headers: {
                "Content-Type": "application/json",
                "recevierId": activeUser._id
            }
        },)
            .then(({ data }) => {
                getChatsfun()
            }).catch((e) => {
                console.log(e)
            })
    }

    const profileImageUpdateFun = (imagedata) => {
        axios.post("http://localhost:8000/api/image/profileupdate", imagedata, { withCredentials: true })
            .then(() => { window.location.reload() })
            .catch((e) => console.log(e.message))
    }

    const chatsFilter = (q) => {
        const str = ""
        str.startsWith()
        const allChats = [...getPrevChat]
        const filterChats = allChats.map((elem) => {
            if (q.trim().length > 0) {
                if (elem.msg.trim().toLowerCase().includes(q.trim().toLowerCase())) {
                    return { ...elem, find: true }
                }
                return { ...elem, find: false }
            }
            return { ...elem, find: false }
        })
        setFilterChat(filterChats)
    }

    const allChatsFun = () => {
        try {
            axios.get("http://localhost:8000/urll/all", { withCredentials: true })
                .then((res) => {
                    setAllChats([...res.data.allChats])
                })
        } catch (error) {
            toast.error(error.message)
        }
    }

    const getAllStatus = () => {
        axios.get("http://localhost:8000/api/status", { withCredentials: true })
            .then((res) => {
                const status = res.data.status
                setAllStatus([...status])
            }).catch((e) => {
                console.log(e.message)
            })
    }

    const getCurrentUserStatus = () => {
        if (!activeUser) {
            return
        }
            const status = AllStatus.filter((st) => st.userId == activeUser._id)
        
        setActiveStatus([...status])
    }

    useEffect(() => {
        getUserFun()
        // getChatsfun(true)
        allChatsFun()
        // getAllUser()
        getAllStatus()
    }, [])

    useEffect(() => {
        setFilterChat(getPrevChat)
    }, [getPrevChat])

    useEffect(() => {
        getAllUser()
    }, [getUser])

    useEffect(() => {
        setPrevChat([])
        getChatsfun(true)
    }, [activeUser])

    useEffect(() => {
        getCurrentUserStatus()
    }, [showUserProfile])

    return <AppContext.Provider value={{ getUser, setUser, allUser, activeUser, setActiveUser, getUserFun, getAllUser, setPrevChat, getPrevChat, getChatsfun, sendImagesFun, setpreview, preview, profileImageUpdateFun, showSearch, hideSearch, chatsFilter, getFilterChat, showUserProfile, hideUserProfile, getAllChats, setAllChats, activeStatus, setActiveStatus, AllStatus, getCurrentUserStatus, showStatus, hideStatus, showAdminDetail, hideAdminDetail }}>
        {children}
    </AppContext.Provider>
}