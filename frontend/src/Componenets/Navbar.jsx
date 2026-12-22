import React, { useContext, useState } from 'react'
import {assets} from '../assets/assets'
import {NavLink, useNavigate} from "react-router-dom"
import { AppContext } from '../context/AppContext'
const Navbar = () => {

    const navigate = useNavigate()
    const [showMenu, setShowMenu]= useState(true)
    const {token, setToken, userData}= useContext(AppContext)

    const logout = ()=>{
        setToken(false)
        localStorage.removeItem('token')
    }
  return (
    <div>
        <section className='py-4 mb-5 flex  justify-between items-center text-sm border-b border-b-gray-400'>
            <img src={assets.logo} alt="" className='w-44 cursor-pointer'/>

            
                <ul className='hidden md:flex justify-center items-center gap-5 font-medium'>
                    <NavLink to='/' >
                        <li className='py-1'>HOME</li>
                        <hr className='hidden w-3/5 h-0.5 mg-auto bg-primary mx-auto rounded-2xl border-none outline-none' />
                    </NavLink>
                    <NavLink to='/doctors'>
                        <li className='py-1'>ALL DOCTORS</li>
                        <hr className='hidden w-3/5 h-0.5 bg-primary m-auto outline-none rounded-2xl border-none' />
                    </NavLink>
                    <NavLink to='/about'>
                        <li className='py-1'>ABOUT</li>
                        <hr className='hidden mx-auto w-3/5 h-0.5 mg-auto bg-primary rounded-2xl border-none outline-none' />
                    </NavLink>
                    <NavLink to='contact'>
                        <li className='py-1'>CONTACT</li>
                        <hr className='hidden w-3/5  h-0.5 m-auto bg-primary outline-none rounded-2xl border-none' />
                    </NavLink>
                          
                </ul>
            <div className='flex items-center gap-4'>
                {
                    token && userData
                    ? <div className='flex items-center gap-3 cursor-pointer group relative'>
                        <img className='w-8 rounded-full' src={userData.image} alt="" />
                        <img className='w-2.5' src={assets.dropdown_icon} alt="" />
                        <div className='absolute top-0 right-0 pt-14 text-base font-medium text-gray-600 z-20 hidden group-hover:block text-nowrap'>
                            <div className='min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4 '>
                                <p onClick={()=>navigate('/my-profile')} className='cursor-pointer hover:text-gray-300 3s'>My Profile</p>
                                <p onClick={()=>navigate('/my-appointments')} className='cursor-pointer hover:text-gray-300 3s'>My Appointments</p>
                                <p onClick={()=>logout()} className='cursor-pointer hover:text-gray-300 3s'>Logout</p>
                            </div>
                        </div>
                    </div>
                    :<button onClick={()=>navigate('/login')} className='py-3 px-8 text-white bg-primary border-none rounded-3xl hover:opacity-70 cursor-pointer hidden md:block flex-nowrap'>Create account</button>
                }
                <img onClick={()=>setShowMenu(true)} className='w-6 md:hidden' src={assets.menu_icon} alt="" />
                {/*-------mobile menu-------*/}
                <div className={`${showMenu?'fixed w-1/2 shadow-2xl':'h-0 w-0'} md:hidden top-0 right-0 bottom-0 z-20 overflow-hidden bg-white transition-all duration-200`}>
                    <div className='flex items-center justify-between px-5 py-6'>
                        <img className='w-36' src={assets.logo} alt="" />
                        <img className='w-7' onClick={()=>setShowMenu(false)} src={assets.cross_icon} alt="" />
                    </div>
                    <ul className='flex flex-col items-start gap-4 mt-5 text-lg font-medium pl-6'>
                        <NavLink  onClick={()=>setShowMenu(false)} to='/'><p className="inline-block py-1 px-2 rounded">HOME</p></NavLink>
                        <NavLink  onClick={()=>setShowMenu(false)} to='/doctors'><p className="inline-block py-1 px-2 rounded">ALL DOCTORS</p></NavLink>
                        <NavLink  onClick={()=>setShowMenu(false)} to='/about'><p className="inline-block py-1 px-2 rounded">ABOUT</p></NavLink>
                        <NavLink  onClick={()=>setShowMenu(false)} to='/contact'><p className="inline-block py-1 px-2 rounded">CONTACT</p></NavLink>
                    </ul>
                </div>
                
            </div>
        </section>
    </div>
  )
}

export default Navbar