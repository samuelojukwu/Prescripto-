import { createContext, useEffect, useState } from "react";
import axios from 'axios'
import { toast } from "react-toastify";

export const AppContext = createContext()

const AppContextProvider = (props)=>{

    const currencySymbol ='$'
    const backendUrl = import.meta.env.VITE_BACKEND_URL
    const [doctors,setDoctors]= useState([])
    const [token, setToken] =useState(localStorage.getItem('token')?localStorage.getItem('token'):false)
   const [userData, setUserData] =  useState(false)

    const getDoctorsData = async()=>{
        try {
            const {data} = await axios.get(backendUrl + '/api/doctor/list')
            if(data.success){
                setDoctors(data.doctors)
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message)
        }
    }
    const loadUserData = async()=>{
        try {
            const {data} = await axios.get(backendUrl + '/api/user/get-profile',{headers:{token}})
              console.log('Profile API response:', data)
            if (data.success) {
                setUserData(data.userData)
            }else{
               toast.error(data.message || data.error || 'Failed to load profile') 
            }
        } catch (error) {
            console.log('Profile loading error:', error.response?.data || error.message)
        toast.error(error.response?.data?.message || error.message)
        }
    }

     const value = {
        doctors,getDoctorsData,
        currencySymbol,
        token,setToken,
        backendUrl,userData,
        setUserData,
        loadUserData
    }
    useEffect (()=>{
        getDoctorsData()
    },[])
    useEffect (()=>{
        if (token) {
            loadUserData()
        }else{
            setUserData(false)
        }
    },[token])

    return(
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}

export default AppContextProvider