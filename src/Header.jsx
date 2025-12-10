import React, { useEffect } from 'react'
import authService from './appwrite/auth'
import { logout } from './store/userSlice'
import { useDispatch, useSelector } from 'react-redux'

function Header() {
  const dispatch=useDispatch()
  const handle=async()=>{
      await authService.logout()
      dispatch(logout())
  }
  const user=useSelector((state)=>state?.user?.userData)
  return (
    <>
        <div className='flex justify-between px-4 h-16 items-center bg-green-400 text-red-500 font-bold'>
            {user && <div>{user.name} {user.email}</div>}
            <button className='bg-blue-400 rounded-lg px-2 py-1 hover:bg-blue-200' >Signup</button>
            <button className='bg-blue-400 rounded-lg px-2 py-1 hover:bg-blue-200'>Login</button>
            <button className='bg-blue-400 rounded-lg px-2 py-1 hover:bg-blue-200' onClick={handle}>Logout</button>
        </div>
    </>
  )
}

export default Header