import React, { useState } from 'react'

const App1 = () => {
    const [tab, settab] = useState('login')
  return (
    <div className='h-screen w-full bg-cyan-700 flex justify-center items-center'>
        <div className='w-full max-w-md rounded-lg bg-white  p-8'>
            <div className='flex  overflow-hidden '>
                <button 
                onClick={()=>{
                    settab('login')
                }}
                className={`flex-1 py-3 rounded-lg cursor-pointer text-2xl font-semibold ${tab==="login" ? "bg-slate-700 text-white " : "bg-slate-200 text-slate-700"}`}>Login</button>
                <button
                onClick={()=>{
                    settab('signup')
                }}  
                className={`flex-1 py-3 rounded-lg cursor-pointer text-2xl font-semibold ${tab==="signup" ? "bg-slate-700 text-white " : "bg-slate-200 text-slate-700"}`}>Signup</button>
                
            </div>
            <h1 className='font-bold text-3xl mt-4 p-2 '>{tab==="login"?"Login":"Signup"}</h1>

            <form className='space-y-4'>
                {tab==="signup" && (
                    <input type='text'className='w-full mt-3 p-3 outline-none border border-slate-400 text-slate-400 border-2 rounded-lg' placeholder='Full Name'></input>
                )}
                <input type='email' className='w-full mt-3 p-3 outline-none border border-slate-400 text-slate-400 border-2 rounded-lg'  placeholder='Enter Email'></input>
                <input type='password' className='w-full mt-3 p-3 outline-none border border-slate-400 text-slate-400 border-2 rounded-lg'  placeholder='Enter password'></input>

                {tab==='login' && (
                    <div className='text-right'>
                        <a href='#' className='text-blue-600'>Forgot Password ?</a>
                    </div>
                )}

                <button className='w-full bg-slate-700 text-white p-4 rounded-lg cursor-pointer active:scale-97'>{tab==='login' ? "Login" : "Signup"}</button>
            </form>
            <p className='text-center mt-3'>
                {tab==='login' ?
                 (<>Not a member ? <button onClick={()=>settab('signup')} className='text-blue-500 cursor-pointer' >Signup Now</button></>)
                :
                (<>Already member ? <button onClick={()=>settab('login')} className='text-blue-500 cursor-pointer'>Login Now</button></>)}
            </p>
        </div>
      
    </div>
  )
}

export default App1
