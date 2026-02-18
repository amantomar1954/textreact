import React from 'react'
import { useState } from 'react'
import { userLogin } from './Apiservice'
// import './LoginModal.css'

const LoginModal = () => {
    const [email,setEmail]=useState('')
   const [password,setPassword]=useState('') 
   async function handleLogin(){
    const loginData = await userLogin(email,password)
    console.log(loginData);
    console.log(email,password)
    // alert(`Email: ${email} Password: ${password}`)
    }   
  return (
    <div style={{width:300,margin:'200px auto',padding:20,border:'1px solid #ccc',borderRadius:5,boxShadow:'0 0 10px rgba(0,0,0,0.1)'}}>
        <h1>User Login</h1>
        <input type="text" placeholder='Enter your Email' onChange={(e)=>setEmail(e.target.value)} style={{width:'75%',padding:'5px',borderRadius:'5px'}}/>
        <input type="text" placeholder='Enter Your Password' onChange={(e)=>setPassword(e.target.value)} style={{width:'75%',padding:'5px',borderRadius:'5px',marginTop:'10px'}}/>
        <button onClick={handleLogin} style={{width:'50%',padding:'5px',borderRadius:'5px',marginTop:'10px',cursor:'pointer'}}>Login</button>
    </div>
  )
}

export default LoginModal