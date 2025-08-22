import React, { act, useContext, useEffect, useState } from 'react'
import user4 from '../assets/user4.png'
import StatusView from './StatusView'
import { AppContext } from '../ContProvider/ContextProvider'

function StatusViewComp() {
    const { activeStatus, hideStatus, activeUser } = useContext(AppContext)
    const [getST, setST] = useState([])
    const [getPos, setPos] = useState(0)
    const [getImage, setImage] = useState(null)
    const [getDate, setDate] = useState("")

    const rightClick = () => {
        if (getST.length - 1 <= getPos) {
            setPos(getST.length - 1)
        } else {
            setPos((prev) => prev + 1)
        }
    }
    const leftClick = () => {
        if (getPos <= 0) {
            setPos(0)
        } else {
            setPos((prev) => prev - 1)
        }
    }
    useEffect(() => {

        const updateTrue = activeStatus.map((elem, index) => {

            return { ...elem, bg: "white" }
        })
        const makePath = `http://localhost:8000/static/images/${activeUser.profile}`
        setST(updateTrue)
        setImage(makePath)
        setDate(trackTime(activeStatus[getPos]))
    }, [activeStatus])

    function trackTime(elem) {
        let currentMilisec = Date.now() - elem.date
        const getSeconds = currentMilisec / 1000
        const getMinutes = getSeconds / 60
        const getH = getMinutes / 60
        const getHours = getMinutes % 60
        let dt = ""
        if (getH.toFixed(0) == 0 && getHours.toFixed(0)==0) {
            dt = `${getH.toFixed(0)} hour ago`
        }
        else {

            dt = `${getH.toFixed(0)} hour ${getHours.toFixed(0)} minutes ago`
        }
        return dt
    }
    useEffect(() => {
        if (activeStatus.length == 0 || getST.length == 0) {
            return
        }

        const updateTrue = getST.map((elem, index) => {
            if (getPos >= index) {

                return { ...elem, bg: "green" }
            }
            else {
                return { ...elem, bg: "white" }
            }
        })
        const getCurrentTime = trackTime(getST[getPos])
        setDate(getCurrentTime)
        setST(updateTrue)
    }, [getPos])
    return (
        <div style={{
            width: '100%',
            height: '100%',
            position: 'absolute',
            top: '0px',
            left: '0px',
            background: 'black',
            zIndex: '999'
        }} className='row' >

            <div className="col-2 " style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column'
            }}>
                <div style={{
                    position: "absolute",
                    top: "0px",
                    left: "20px",
                    cursor: 'pointer',
                    opacity: 999,
                    transition: 'all 0.2s ease-in-out',
                    marginTop: '5px'
                }}>
                    <div className='d-flex'>
                        <div style={{
                            width: '40px',
                            height: '40px',
                        }}>
                            <img src={getImage && getImage} style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover'
                            }} alt="" />
                        </div>
                        <div className='ms-2'>
                            <p className='p-0 m-0' style={{ fontSize: '15px' }}>{getImage && activeUser.username}</p>
                            <p style={{ fontSize: '10px' }}>{getDate && getDate}</p>
                        </div>
                    </div>
                </div>

                <i class="fa-solid fa-arrow-left fs-1 cursor-pointer"
                    style={{
                        backgroundColor: "",
                        borderRadius: "50%",
                        padding: "5px 20px",
                        transition: "background-color 0.3s ease"
                    }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = "gray"}
                    onMouseLeave={(e) => e.target.style.backgroundColor = ""}
                    onClick={() => leftClick()}
                >

                </i>
            </div>
            <div className="col-8 py-5 overflow-x-hidden" style={{
                position: "relative",
                top: '0px',
                left: '0px',
                overflowY: 'hidden'
            }}>
                <div className='col d-flex border' style={{
                    position: 'absolute',
                    top: "0px",
                    left: `0px`,
                    height: '100vh',
                    width: "100%",
                }}>
                    {
                        getST.length != 0
                            ? <StatusView status={getST[getPos]}></StatusView>
                            : ""
                    }
                    {/* <StatusView status={getST[getPos]}></StatusView> */}
                    <StatusView status={user4}></StatusView>
                </div>
            </div>
            <div className="col-2 " style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                top: '0',
                right: '0'
            }}>
                <div style={{
                    position: "absolute",
                    top: "0",
                    left: "0",
                    fontSize: '3rem',
                    cursor: 'pointer',
                    opacity: 1,
                    transition: 'all 0.2s ease-in-out'
                }}
                    onMouseEnter={(e) => e.target.style.opacity = 0.6}
                    onMouseLeave={(e) => e.target.style.opacity = 1}
                    onClick={() => hideStatus(false)}
                >
                    <i class="fa-solid fa-xmark"></i>
                </div>
                <i class="fa-solid fa-arrow-right fs-1 cursor-pointer"
                    style={{
                        backgroundColor: "",
                        borderRadius: "50%",
                        padding: "10px 5px",
                        transition: "background-color 0.3s ease" // 👈 transition add kiya
                    }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = "gray"}
                    onMouseLeave={(e) => e.target.style.backgroundColor = ""}
                    onClick={(e) => rightClick()}
                >

                </i>
            </div>

            <div className='w-full'
                style={{
                    height: 'auto',
                    position: 'absolute',
                    bottom: '0px',
                    right: '0px',
                    display: 'flex',
                    gap: '5px',
                    width: '100%'
                }}>
                {
                    getST && getST.map((elem) => {
                        return <span className='w-full h-full  d-block' style={{ backgroundColor: elem.bg, fontSize: '3px' }}>a</span>
                    })
                }

                {/* <span className='w-full h-full  d-block' style={{ backgroundColor: "green" ,fontSize:'3px'}}>a</span> */}
            </div>
        </div>
    )
}

export default StatusViewComp
