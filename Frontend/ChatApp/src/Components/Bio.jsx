import React, { useContext, useEffect, useState } from 'react'
import user1 from '../assets/user1.png'
import imageCompression from 'browser-image-compression'
import { toast } from 'react-toastify'
import { AppContext } from '../ContProvider/ContextProvider'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

function Bio() {
  const { getUser, getAllChats, profileImageUpdateFun } = useContext(AppContext)
  const [userAllImages, setUserAllImages] = useState([])
  const [preview, setPreview] = useState(user1)
  const [show, hide] = useState(true)


  const setSelectImageFun = (e) => {
    const LOADINGTOAST = toast.loading("uploading...")
    setTimeout(async () => {
      toast.dismiss(LOADINGTOAST)
      const file = e.target.files[0]
      const resizeimage = await imageCompression(file, {
        maxSizeMB: 1,
        maxWidthOrHeight: 200,
        useWebWorker: true,
        initialQuality: 100
      })
      const formData = new FormData()
      formData.append("profileimage", file)
      profileImageUpdateFun(formData)
      setPreview(URL.createObjectURL(resizeimage))
      toast.success("Profile Update")
    }, 2000)

  }

  const bioUpdateFun = (e) => {
    e.preventDefault()
    if (!e.target) {
      hide(true)
      return
    }
    const LOADING = toast.loading("...")
    setInterval(() => {
      toast.dismiss(LOADING)
      const formData = new FormData(e.target)
      axios.post("http://localhost:8000/api/bio/", formData, { withCredentials: true })
      toast.success("Updated!")
      window.location.reload()

    }, 2000)
  }

  const statusUpdateFun = (e) => {
    const getFiles = e.target.files
    const formData = new FormData()
    for (let file of getFiles) {
      formData.append("files", file)
    }

    axios.post("http://localhost:8000/api/status", formData, { withCredentials: true })
      .then((res) => {
      }).catch((e) => {
        console.log(e.message)
      })

  }

  useEffect(() => {
    if (!getUser) return
    if (getUser.profile) {
      setPreview(`http://localhost:8000/static/images/${getUser.profile}`)
    }
    const getAllImages = getAllChats.filter((chats) => chats.imagefile && chats.uid == getUser.uid)
    setUserAllImages(getAllImages)


  }, [getUser])

  return (
    <div className='col-12 d-flex justify-center items-center flex-col  
    position-relative overflow-y-auto overflow-x-hidden' style={{ height: '100%' }} >
      <div className='bio_container'>
        <div className='position-relative overflow-hidden'>
          <label htmlFor='inputimage' className=" img m-auto rounded-circle d-block cursor-pointer position-relative overflow-hidden" style={{ height: '200px', width: '200px' }}>

            <img src={
              preview

            } alt="" style={{ height: '100%', width: '100%', objectFit: 'cover' }} className='border rounded-2xl rounded-circle ' />



            <input type="file" onChange={(e) => setSelectImageFun(e)} id='inputimage' accept='image/*' name='profileimage' className='d-none' />
          </label>

          <label htmlFor="status" style={{
            position: 'absolute',
            right: '10px',
            bottom: '10px',
            cursor: 'pointer'
          }}>
            <i className="fa-solid fa-cloud-arrow-up" style={{
              display: 'inline-block',
              fontSize: '2.5rem'
            }}></i>
            <input type="file" className='d-none' accept='image/*' multiple id='status' onChange={(e) => statusUpdateFun(e)} />
          </label>


        </div>
        <p className='fw-bold fs-1 mb-0 p-0 mt-5 text-center'>{getUser && getUser.username[0].toUpperCase() + getUser.username.substring(1)}</p>
        {
          show
            ? <p className='fs-5 mt-0 text-center cursor-pointer'
              onMouseEnter={(e) => {
                e.target.innerHTML = "<I> double click for update</I>"
              }}

              onMouseLeave={(e) => {
                e.target.innerHTML = getUser.bio
              }}
              onDoubleClick={() => hide(e => !e)}>{getUser && getUser.bio}</p>
            : <form className='mt-3' onSubmit={(e) => bioUpdateFun(e)}>
              <input type="text" placeholder="what's your mood..." name='bio' />
              <button type='submit' className=' p-1 btn btn btn-outline-secondary ms-2' style={{ fontSize: '.8rem' }}>Update</button>
            </form>
        }

      </div>


      <div className="row gap-y-2 overflow-y-auto">
        {
          userAllImages.length != 0
            ? userAllImages.map((chats, id) => {
              return <div key={id} className="col-4 py-1">
                <img src={`http://localhost:8000/static/imagefile/${chats.imagefile}`} className='img-fluid object-cover' alt="" />
              </div>
            })
            : ""
        }


      </div>
    </div >
  )
}

export default Bio
