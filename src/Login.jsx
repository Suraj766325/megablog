import React, { useEffect, useState } from 'react'
import authService from './appwrite/auth'
import { login } from './store/userSlice'
import { useDispatch } from 'react-redux'

function Login() {
    const dispatch=useDispatch()
    const [userEmail,setUserEmail]=useState("")
    const [UserPassword,setUserPassword]=useState("")
    const handle=async()=>{
      const result=await authService.Login(userEmail,UserPassword)
      dispatch(login(result))       
    }
    useEffect(()=>{
      authService.getUser().then((res)=>{dispatch(login(res))}).catch((e)=>{console.log("error in login jsx")})
    },[])
  return (
    <div className='px-4'>
        <input className='px-2 outline-1 bg-white text-black' type="email" placeholder='enter email'  value={userEmail} onChange={(ele)=>{setUserEmail(ele.target.value)}}/>
        <input className='px-2 outline-1 bg-white text-black' type="password" placeholder='enter password' value={UserPassword} onChange={(ele)=>{setUserPassword(ele.target.value)}}/>
        <button className='px-2 outline-1 bg-white text-black' onClick={handle}>Sign In</button>
    </div>
  )
}

export default Login