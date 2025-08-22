import { useContext, useEffect, useState } from 'react'
import user1 from '../assets/user1.png'
import { AppContext } from '../ContProvider/ContextProvider'
import Cookies from 'js-cookie'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import InfoComp from './InfoComp'
function UserHeader() {
  const { activeUser, setActiveUser,hideUserProfile,hideSearch, showSearch,chatsFilter } = useContext(AppContext)
  const [activeUserTime, setActiveUserTime] = useState("")
  const [getImage, setImage] = useState(user1)
  const [showInfo,hideInfo]=useState(true)

  const cookieRemoveFun = () => {
    const LOADING = toast.loading("....")
    setTimeout(() => {
      toast.dismiss(LOADING)
      Cookies.remove("AUUID", { expires: -24 * 60 * 60 * 100 * 1000 })
      toast.success("Logout")
      window.location.reload()

    }, 2000)
    //  window.location.href="http://localhost:5173/signin"
  }
  useEffect(() => {
    setActiveUserTime("")
    if (activeUser.lasttime && activeUser.lastdate) {
      const getDate = new Date(Date.now())
      if (getDate.getDate() == activeUser.lastdate) {
        const str = `last seen at toady ${activeUser.lasttime}`
        setActiveUserTime(str)
      }
      else {
        const d = new Date(Date.now())
        let str = `last seen ${d.getDate() - activeUser.lastdate} days ago`
        if (d.getMonth() > activeUser.month) {
          let str = `last seen ${activeUser.month - d.getMonth()}month days ago`
        }
        setActiveUserTime(str)
      }

    }
    setImage(`http://localhost:8000/static/images/${activeUser.profile}`)

  }, [activeUser])
  return (
    <div className='bg-green-700 row ms-0 align-items-center col border sticky' style={{ marginRight: 0 }}>
      {
        !showInfo
        ? <InfoComp ></InfoComp>
      :" "
      }
      {
        showSearch
          ? <input type="text" className='p-2' autoFocus onChange={(e) => chatsFilter(e.target.value)} placeholder='Search....' />
          : ""
      }
      <div className='d-flex align-items-center py-2'>
        <div className='col-1 rounded-circle' style={{
          width: '50px',
          height: '50px'
        }}>
          <img src={getImage} className='img-fluid rounded-circle border-2 cursor-pointer' alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} onClick={()=>{
             hideUserProfile(true)
            //  getCurrentUserStatus()
            //  setActiveUser("")
             }} />
        </div>
        <div className='col-4 mb-0 ms-3' style={{ height: "100%" }}>
          <p className='fw-bold mb-0'>{
            activeUser
              ? activeUser.username[0].toUpperCase() + activeUser.username.substring(1)
              : "Unknown"
          }</p>
          {/* <p>last seen at toady {activeUser.lasttime ? activeUser.lasttime : ""} </p> */}
          <p style={{ fontSize: '0.7rem', margin: '0' }}>{activeUserTime}</p>
        </div>
        <div className='col-6 text-end text-white'>
          <i className="fa-solid fa-arrow-right-from-bracket ms-3 cursor-pointer" onClick={() => cookieRemoveFun()}></i>
          <i className="fa-solid fa-magnifying-glass ms-3 cursor-pointer"
            onClick={() => {
              hideSearch(e => !e)
              chatsFilter("")
            }}></i>
          <i className="fa-solid fa-user ms-3 cursor-pointer" 
          onMouseLeave={()=> hideInfo(true) }
          onMouseEnter={()=> hideInfo(false) }
          onClick={() => {
            setActiveUser("")
            hideUserProfile(false)
            }}>
            </i>
           
        </div>
      </div>
    </div>
  )
}

export default UserHeader
