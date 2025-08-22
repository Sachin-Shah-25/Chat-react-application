import { useContext, useEffect, useState } from 'react'
import { AppContext } from '../ContProvider/ContextProvider'
import user1 from '../assets/user1.png'


function UserProfileComp() {
  const { getPrevChat, activeUser,activeStatus ,hideStatus} = useContext(AppContext)
  const [userAllImages, setUserAllImages] = useState([])
  const [getImage, setImage] = useState(user1)
  const [isStatus, setIsStatus] = useState("none")



  useEffect(() => {

    const getAllImages = getPrevChat.filter((chats) => chats.imagefile)
    setUserAllImages(getAllImages)

    const imagepath = `http://localhost:8000/static/images/${activeUser.profile}`
    setImage(imagepath)
    if(activeStatus){
      setIsStatus(activeStatus.length==0? "none": "2px solid #3df33d")
    }

  }, [activeUser,activeStatus])
  return (
    <div className=' overflow-y-auto overflow-x-hidden' style={{ width: "100%", height: '100%' }}>

      <div className='col-12 d-flex justify-center items-center  position-relative overflow-hidden' style={{ height: '100%' }} >
        <div className='bio_container'>
          <div className="img m-auto rounded-circle d-block p-1 cursor-pointer" style={{
            height: '200px',
            width: '200px',
            border: isStatus
          }}>

            <img 
            src={
              getImage
            } alt="" 
            style={{ height: '100%', width: '100%', objectFit: 'cover' }} className=' rounded-2xl rounded-circle '
            onClick={()=> 
              activeStatus.length!=0
              ? hideStatus(true)
              : ""
            
            }
            />

          </div>

          <p className='fw-bold fs-1 mb-0 p-0 mt-5 text-center'>{activeUser && activeUser.username.toUpperCase() + activeUser.username.substring(1)}</p>

          <p className='fs-5 mt-0 text-center cursor-pointer'>{activeUser && activeUser.bio}</p>

        </div>
      </div >


      <div className="row gap-y-2">
        {
          userAllImages.length != 0
            ? userAllImages.map((chats,id) => {
              return <div key={id} className="col-4  py-1">
                <img src={`http://localhost:8000/static/imagefile/${chats.imagefile}`} className='img-fluid object-cover' alt="" />
              </div>
            })
            : ""
        }

      </div>
    </div>
  )
}

export default UserProfileComp
