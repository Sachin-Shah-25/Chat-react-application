import {useEffect } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { Link, useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie'
function Signup() {
    const navigate = useNavigate()
    const SignupFun = (e) => {
        e.preventDefault()
        const formData = new FormData(e.target)
        const { username, email, password } = Object.fromEntries(formData)
        if (!username || !email || !password) {
            toast.error("Invalid Details")
            return
        }
        else {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if(!re.test(email)){
                toast.error("Invalid Email")
                return
            }

            if (password.length < 6) {
                toast.error("password is to short")
                return
            }

        }
        const LOADING = toast.loading("....")
        setTimeout(() => {
            toast.dismiss(LOADING)
            axios.post(`http://localhost:8000/api/signup`, formData, {
                withCredentials: true
            })
                .then((data) => {
                    console.log(data.status)
                    if (data.status != 201 && data.status != 200) {
                        throw new Error("Something went wrong")
                    }
                    toast.success(data.data.message)
                    navigate("/signin")
                }).catch((res) => {
                    console.log("res ", res)
                    if (res.response.status == 409) {
                        toast.error(res.response.data.message)
                    }
                    else {
                        console.log("Error " + res.message)
                        toast.error(res.response.data.message)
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
                            <h3 className="text-center mb-4 text-black">Sign Up</h3>
                            <form onSubmit={(e) => SignupFun(e)}>
                                <div className="mb-3">
                                    <label for="name" className="form-label">Full Name</label>
                                    <input type="text" name='username' className="form-control" id="name" placeholder="Enter your full name" />
                                </div>

                                <div className="mb-3">
                                    <label for="email" className="form-label">Email address</label>
                                    <input type="email" name='email' className="form-control" id="email" placeholder="Enter your email" />
                                </div>

                                <div className="mb-3">
                                    <label for="password" className="form-label">Password</label>
                                    <input type="text" name='password' className="form-control" id="password" placeholder="Enter your password" />
                                </div>

                                <div className="mb-3">
                                    <label for="confirmPassword" className="form-label">Confirm Password</label>
                                    <input type="text" className="form-control" id="confirmPassword" placeholder="Confirm your password" />
                                </div>


                                <div className="d-grid mt-5">
                                    <button type="submit" className="btn btn-primary">Sign Up</button>
                                </div>
                            </form>
                            <span className='text-black mt-3 d-block'>Already User ? <Link className='ms-5' to={"/signin"}>Sign In</Link></span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default Signup
