import React, { useContext } from 'react'

import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
const TopDoctors = () => {

    const navigate = useNavigate()
    const {doctors} = useContext(AppContext)
  return (
    <div className='flex flex-col items-center gap-4 my-16 text-gray-900 md:mx-10'>
        <h1 className='text-3xl font-medium mb-2'>Top Doctors to Book</h1>
        <p className='sm:w-1/3 text-sm text-center'>Simply browse through our extensive list of trusted doctors.</p>
        <div className='w-full grid grid-cols-auto gap-4 pt-5 gap-y-6 px-3 sm:px-0 '>
            {doctors.slice(0,10).map((item,index)=>(
                <div onClick={()=>{navigate(`/appointment/${item._id}`); scrollTo(0,0)}} key={index} className='border border-blue-200  rounded-xl flex flex-col hover:translate-y-[-10px] transition-all duration-500'>
                    <img className='bg-blue-50' src={item.image} alt="" />
                    <div className='py-4 mx-4'>
                        <div className={`flex items-center gap-2 ${item.available? 'text-green-500' : 'text-gray-500'} text-sm text-center`}>
                            <p className={`h-2 w-2 rounded-full ${item.available ? 'bg-green-500' :'bg-gray-500'}`}></p><p>{item.available ? 'Available' : 'Not Available'}</p>
                        </div>
                        <h1 className='text-gray text-lg font-medium'>{item.name}</h1>
                        <p className='text-gray-600 text-sm'>{item.speciality}</p>
                    </div>
                </div>
            ))}
        </div>
        <button onClick={()=>{navigate('/doctors'); scrollTo(0,0)}} className='border-none outline-none py-4 px-8 bg-blue-200 hover:scale-105 transition-all duration-300 rounded-3xl mt-4'>More</button>
    </div>
  )
}

export default TopDoctors