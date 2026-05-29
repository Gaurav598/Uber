import React, { useState, useContext, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { UserDataContext } from '../context/UserContext'
import axios from 'axios'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

const UserLogin = () => {
  const [ email, setEmail ] = useState('')
  const [ password, setPassword ] = useState('')
  const [ errorMsg, setErrorMsg ] = useState('')

  const { setUser } = useContext(UserDataContext)
  const navigate = useNavigate()
  
  const formRef = useRef(null)
  const logoRef = useRef(null)

  useGSAP(() => {
    gsap.from(logoRef.current, { y: -30, opacity: 0, duration: 0.8, ease: 'power3.out' })
    gsap.from(formRef.current, { y: 50, opacity: 0, duration: 0.8, ease: 'power3.out', delay: 0.2 })
  }, [])

  const submitHandler = async (e) => {
    e.preventDefault();
    setErrorMsg('')

    const userData = { email, password }

    try {
      const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/users/login`, userData)

      if (response.status === 200) {
        const data = response.data
        setUser(data.user)
        localStorage.setItem('token', data.token)
        navigate('/home')
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Login failed')
    }

    setEmail('')
    setPassword('')
  }

  return (
    <div className='p-7 h-screen flex flex-col justify-between bg-gray-50'>
      <div>
        <img 
          ref={logoRef}
          className='w-16 mb-10' 
          src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png" 
          alt="Uber Logo" 
        />

        <form ref={formRef} onSubmit={submitHandler} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold mb-6 tracking-tight">Sign in to your account</h2>
          
          {errorMsg && <p className="text-red-500 text-sm mb-4 bg-red-50 p-3 rounded-lg">{errorMsg}</p>}

          <div className="mb-5">
            <label className='text-sm font-semibold text-gray-700 mb-2 block'>Email Address</label>
            <input
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className='bg-gray-50 border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none rounded-xl px-4 py-3 w-full text-base transition-all'
              type="email"
              placeholder='name@example.com'
            />
          </div>

          <div className="mb-8">
            <label className='text-sm font-semibold text-gray-700 mb-2 block'>Password</label>
            <input
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className='bg-gray-50 border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none rounded-xl px-4 py-3 w-full text-base transition-all'
              type="password"
              placeholder='••••••••'
            />
          </div>

          <button
            className='bg-black text-white font-semibold rounded-xl px-4 py-4 w-full text-lg hover:bg-gray-800 transition-colors shadow-md hover:shadow-lg'
          >
            Login
          </button>
          
          <p className='text-center mt-6 text-gray-600'>
            New here? <Link to='/signup' className='text-black font-semibold hover:underline'>Create account</Link>
          </p>
        </form>
      </div>
      
      <div className="pb-6">
        <Link
          to='/captain-login'
          className='bg-[#10b461] hover:bg-[#0e9952] transition-colors flex items-center justify-center text-white font-semibold rounded-xl px-4 py-4 w-full text-lg shadow-md hover:shadow-lg'
        >
          Sign in as Captain
        </Link>
      </div>
    </div>
  )
}

export default UserLogin