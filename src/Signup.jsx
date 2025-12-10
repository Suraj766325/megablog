import React, { useState } from 'react'
import authService from './appwrite/auth'

function Signup() {
    const [userName,setUserName]=useState("")
    const [userEmail,setUserEmail]=useState("")
    const [userPassword,setUserPassword]=useState("")
    const handler=()=>{
        authService.signup(userEmail,userPassword,userName)
        setUserName("")
        setUserEmail("")
        setUserPassword("")
    }
  return (
    <div className='px-4'>
        <input className='bg-white text-black outline-1 px-2' type="text" value={userName} onChange={(ele)=>{setUserName(ele.target.value)}} placeholder='enter name'/>
        <input className='bg-white text-black outline-1 px-2' type="email" value={userEmail} onChange={(ele)=>{setUserEmail(ele.target.value)}} placeholder='enter email'/>
        <input className='bg-white text-black outline-1 px-2' type="password" value={userPassword} onChange={(ele)=>{setUserPassword(ele.target.value)}} placeholder='enter password' />
        <button className='bg-white text-black outline-1 px-2' onClick={handler}>SignUp</button>
    </div>
  )
}

export default Signup