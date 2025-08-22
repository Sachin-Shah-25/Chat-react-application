import { useContext, useEffect, useState } from 'react'
import user1 from '../assets/user1.png'
import { AppContext } from '../ContProvider/ContextProvider'

function User({ userdetail }) {
    const { setActiveUser, setpreview ,hideUserProfile,} = useContext(AppContext)
    const [showLastChat, hideLastChat] = useState("")
    const [getImage,setImage]=useState(user1)

    useEffect(() => {
        if (userdetail.lastchat ) {
            const str = userdetail.lastchat.length > 20 ? userdetail.lastchat.substring(17) + "..." : userdetail.lastchat
            hideLastChat(str)
        }
        if(userdetail.profile){
              const imagepath=`http://localhost:8000/static/images/${userdetail.profile}`
      setImage(imagepath)
        }
    }, [userdetail])
    return (
        <div onClick={() => {
            setActiveUser(userdetail)
            setpreview(null),
            hideUserProfile(false)
        }} className='col-12 mt-2 d-flex bg-green-700 rounded-xl align-items-center ps-2'>
            <div className=' border-b-white border-2 rounded-circle p-1' style={{
                height: '55px',
                width: '55px'
            }}>
                <img src={getImage} className='img-fluid rounded-circle border-white' style={{height:"100%",width:"100%",objectFit:'cover'}} alt="" />
            </div>
            <div className="row align-items-center ms-2 mt-1">
                <p className='mb-0 mt-2'>{ userdetail.username[0].toUpperCase()+userdetail.username.substring(1)}</p>
                <p className='' style={{ fontSize: '.8rem' }}>{showLastChat ? showLastChat : "..."}</p>
            </div>
        </div>
    )
}

export default User
