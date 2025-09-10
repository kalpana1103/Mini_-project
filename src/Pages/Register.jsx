import React, { useRef, useState } from 'react'
import '../App.css'
import { FaRegEyeSlash } from "react-icons/fa6";

import {  useNavigate } from 'react-router-dom';

const Register = () => {
  // useref this is used for html code  into react code
  let usernameinp = useRef()
  let emailinp = useRef()
  let passinp = useRef()

  let [passtype, setPasstype] = useState('password')

  let [errors, setErrors] = useState({})

  let navigate= useNavigate()

  function Submit(e) {
    e.preventDefault()
    let username = usernameinp.current.value
    let email = emailinp.current.value
    let pass = passinp.current.value

    // errors function
    if (username === '' && email === '' && pass === '') {
      setErrors({ username: 'username is required', email: 'Email is required', pass: 'Password is required' })
    }
    else if (username === '') {
      setErrors({ username: 'username is required', pass: '', email: '' })
    } else if (!/[a-z]/.test(username) || !/[A-Z]/.test(username)) {
      setErrors({
        username: 'Username must contain at least one uppercase and one lowercase letter', email: '', pass: '',
      })
    } else if (email === '') {
      setErrors({ email: 'Email is required', pass: '' })
    } else if (pass === '') {
      setErrors({ email: '', pass: 'Password is required' })
    } else if (!email.includes('@')) {
      setErrors({ email: 'Invalid email format', pass: '' })
    } else if (email.legth < 9) {
      setErrors({ email: 'Email must be at least 9 characters', pass: '' })
    } else if (pass.length < 6) {
      setErrors({ email: '', pass: 'Password must be at least 6 characters' })
    }
    else if (!pass.match(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{6,}$/)) {
      setErrors({ email: '', pass: 'Password must contain at least one uppercase letter, one lowercase letter, and one number' })
    }
 
    else {
         localStorage.setItem('userregdetails',{ 'username':username,'email':email,'password':pass} )
     
  
  navigate('/Home')
      usernameinp.current.value = ''
      emailinp.current.value = ''
      passinp.current.value = ''
      // alert('Form submitted successfully!');
    }
  }
   // eye function
  function Eye() {
    setPasstype(passtype === 'password' ? 'text':'password')
  }
 
  return (
    <div>
      
      <form className="bg-sky-100 p-6 rounded-lg shadow-md m-auto d-flex h-75 w-50 g-5" style={{ height: '45vh', width: '20vw', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', margin: 'auto' }}>
        <label className='text-2xl font-bold mb-4' for='username'>Username</label>
        <input type='text' className='border' id='username' ref={usernameinp} />
        <p className='text-red-500'>{errors.username}</p>
        <label className='text-2xl font-bold mb-4' for='email'>Email:</label>
        <input type='email' className='border' id='email' ref={emailinp} />
        <p className='text-red-500'>{errors.email}</p>
        <label className='text-2xl font-bold mb-4' for="pass">Pass:</label>
        <input className='border' type={passtype} id='pass' ref={passinp} pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}" />
       
        <p className='text-red-500'>{errors.pass}</p>
       
        {<p   onClick={Eye}><FaRegEyeSlash  size={24} /> </p> }

        {/* submit button */}
        <button className="bg-sky-500 text-white px-4 py-3 rounded hover:bg-blue-600" onClick={Submit} >
          Submit
        </button>
      </form>
    </div>
  )
}
export default Register