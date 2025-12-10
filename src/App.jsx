import React from 'react'
import Header from './Header'
import Signup from './Signup'
import Login from './Login'
import Display from './Display'

function App() {
  return (
    <>
      <div className='w-screen h-screen bg-gray-400 text-white'>
       <Header/>
       <Signup/>
       <Login/>
       <Display/>
      </div>
    
    </>
  )
}

export default App