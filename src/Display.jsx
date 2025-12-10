import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import rowService from './appwrite/row'
import fileService from './appwrite/file'

function Display() {
    const [title,setTitle]=useState("")
    const [active,setActive]=useState("active")
    const [discription,setDiscription]=useState("")
    const [slug,setSlug]=useState("")
    const [file,setFile]=useState(null)
    const userId=useSelector((state)=>state?.user?.userData?.$id)
    const [posts,setPosts]=useState([])
    const [refresh,setRefresh]=useState(true)
    const handle=async()=>{
        await rowService.addRow(title,active,discription,userId,slug)
        await fileService.addFile(slug,file)
        setTitle("")
        setActive("active")
        setDiscription("")
        setFile(null)
        setRefresh((prev)=>!prev)
    }
    const deleteHandler=async($id)=>{
        await rowService.deleteRow($id)
        setRefresh((prev)=>!prev)
    }
    useEffect(()=>{
        rowService.getRow()
        .then((res)=>{console.log("hi",res.rows) ,setPosts(res.rows)})
        .catch((res)=>{console.log(res)})
    },[refresh])
    
    
  return (
    <>
        <div className='bg-gray-500 py-4 w-full '>
            <div className='bg-amber-400 p-10 flex gap-1 flex-wrap'> 
                <input type="file" name="" id="" className='px-2 bg-white text-black outline-1 border'onChange={(ele)=>{setFile(ele.target.files[0])}}/>
                <input className='px-2 bg-white text-black outline-1' value={title} onChange={(ele)=>{setTitle(ele.target.value)}} type="text" placeholder='enter title' />
                <input className='px-2 bg-white text-black outline-1' value={discription} onChange={(ele)=>{setDiscription(ele.target.value)}} type="text" placeholder='enter discription' />
                <input className='px-2 bg-white text-black outline-1' type="text" value={slug} onChange={(ele)=>{setSlug(ele.target.value)}} placeholder='enter slug'/>
                <select name="select" id="" className='bg-blue-400 text-white' value={active} onChange={(ele)=>{setActive(ele.target.value)}}>
                    <option value="active">Active</option>
                    <option value="deactive">Deactive</option>
                </select>
                <button onClick={handle} className='bg-red-500 text-white px-2 py-1 rounded-lg'>submit</button>
            </div>
            <div>
                <div className='flex flex-col gap-2 w-full items-center'>
                    {
                        posts.map((data)=>(
                            <div key={data.$id} className='bg-blue-400 rounded-lg w-[90%] px-4 py-2 flex gap-4'>
                                <img src={fileService.getFile(data.slug)} alt="" className='w-[100px] h-[100px] rounded-full'/>
                                <div>
                                    <p className='bg-orange-300 rounded-lg text-red-600 px-2 py-1 mb-0.5'>UserID: <span className='bg-green-100 px-1 py-0.5 rounded-md'>{data.userId}</span></p>
                                    <p className='bg-orange-300 rounded-lg text-red-600 px-2 py-1 mb-0.5'>Title: <span className='bg-green-100 px-1 py-0.5 rounded-md'>{data.title}</span></p>
                                    <p className='bg-orange-300 rounded-lg text-red-600 px-2 py-1 mb-0.5'>Discription: <span className='bg-green-100 px-1 py-0.5 rounded-md'>{data.discription}</span></p>
                                    <p className='bg-orange-300 rounded-lg text-red-600 px-2 py-1 mb-0.5'>Active: <span className='bg-green-100 px-1 py-0.5 rounded-md'>{data.active}</span></p>
                                    <button className='px-2 py-1 rounded-lg bg-red-500' onClick={()=>{deleteHandler(data.$id)}}>Delete</button>
                                </div>
                            </div>
                        ))
                    }

                </div>
                {/* <div className='flex flex-col w-full items-center gap-1  justify-center '>
                    {
                        posts.map((data)=>(
                            <div key={data.$id} className='bg-blue-500 rounded-lg font-bold w-[90%] px-4 py-2 flex justify-between'>
                                <p className='font-bold text-red-800'>UserId:{data.userId} Title:{data.title} Discription:{data.discription} Active:{data.active} </p>
                                <button className='px-2 py-1 rounded-lg bg-red-500' onClick={()=>{deleteHandler(data.$id)}}>Delete</button>
                            </div>
                            
                        ))
                    }
                </div> */}
            </div>
        </div>
    </>
  )
}

export default Display