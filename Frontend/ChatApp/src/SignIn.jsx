import axios from 'axios'
import { useContext, useEffect } from 'react'
import { toast } from 'react-toastify'
import { AppContext } from './ContProvider/ContextProvider'
import { Link, useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie'

function SignIn(e) {
    const { setUser } = useContext(AppContext)
    const navigate = useNavigate()

    const SignInFun = (e) => {
        e.preventDefault()
        const formData = new FormData(e.target)
        const { email, password } = Object.fromEntries(formData)
        if (!email || !password) {
            toast.error("Invalid Details")
            return
        }
        else {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!re.test(email)) {
                toast.error("Invalid Email")
                return
            }
        }
        const LOADING = toast.loading("....")
        setTimeout(() => {
            toast.dismiss(LOADING)
            axios.post(`http://localhost:8000/api/signin`, formData, {
                withCredentials: true
            })
                .then((data) => {
                    console.log(data.status)
                    if (data.status != 201 && data.status != 200) {
                        throw new Error("Something went wrong")
                    }
                    setUser(data.data.user)
                    toast.success(data.data.message)
                    navigate("/")
                }).catch((res) => {
                    console.log("yes bor ")
                    // console.log("res ",res)
                    if (!res.response) return toast.error("Network Error")
                    if (res.response.status == 409) {
                        toast.error(res.response.data.message)
                    }
                    else {
                        console.log("Error " + res.message)
                        toast.error("Something Went Wrong")
                    }
                })

        }, 2000)
    }

    useEffect(() => {
        if (Cookies.get("AUUID")) {
            navigate("/")
        }
    }, [])

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-5">
                    <div className="card shadow-lg border-0 rounded-4">
                        <div className="card-body p-4">
                            <h3 className="text-center mb-4 text-black">Sign In</h3>
                            <form onSubmit={(e) => SignInFun(e)}>

                                <div className="mb-3">
                                    <label for="email" className="form-label">Email address</label>
                                    <input type="email" name='email' className="form-control" id="email" placeholder="Enter your email" />
                                </div>

                                <div className="mb-3">
                                    <label for="password" className="form-label">Password</label>
                                    <input type="text" name='password' className="form-control" id="password" placeholder="Enter your password" />
                                </div>

                                <div className="d-grid mt-5">
                                    <button type="submit" className="btn btn-primary">Sign In</button>
                                </div>

                            </form>

                             <span className='text-black mt-3 d-block'>Already User ? <Link className='ms-5' to={"/signup"}>Sign Up</Link></span>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SignIn
