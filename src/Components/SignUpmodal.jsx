import React, {  useState } from 'react'
import { userLogin, userSignUp } from './Apiservice'

const SignUpmodal = () => {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [mobile, setMobile] = useState('')
    const [password, setPassword] = useState('')

    async function handleSignUp(){
        const signUpData = await userSignUp(name,email,mobile,password)
        console.log(signUpData);
        console.log(name,email,mobile,password)
    }
  return (
    <div  style={{width:300,margin:'200px auto',padding:20,border:'1px solid #ccc',borderRadius:5,boxShadow:'0 0 10px rgba(0,0,0,0.1)'}}>
       
        <h1>Sign Up Modal</h1>
        <input type="text" placeholder='Enter your Name' onChange={(e)=>setName(e.target.value)}/>
         <input type="text" placeholder='Enter your Email' onChange={(e)=>setEmail(e.target.value)}/>
          <input type="text" placeholder='Enter your Mobile Number' onChange={(e)=>setMobile(e.target.value)}/>
          <input type="text" placeholder='Enter your Password' onChange={(e)=>setPassword(e.target.value)}/>
            <button onClick={handleSignUp}>Sign Up</button>

    </div>
  )
}

export default SignUpmodal