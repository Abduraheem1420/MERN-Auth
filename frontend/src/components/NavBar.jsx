import React, { useContext } from 'react';
import {assets} from "../assets/assets";
import {useNavigate} from "react-router-dom";
import { AppContext } from '../context/AppContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const NavBar = () => {
  axios.defaults.withCredentials = true; 
  const navigate = useNavigate();

  const {userData , setUserData , BackEndUrl , setIsLoggedIn} = useContext(AppContext);


  const sendVerificationOTP = async () => {
    try {
      const {data} = await axios.post(BackEndUrl + '/api/auth/send-verify-otp');
      if(data.Success){
        navigate('/email-verify');
        toast.success(data.message);
      }else{
        toast.error(data.message);
      }


    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  }




  const logOut = async () => {
    try {
       axios.defaults.withCredentials = true;
    const {data} = await axios.post(BackEndUrl + '/api/auth/logout');

    data.Success && setIsLoggedIn(false);
    data.Success && setUserData(false);
    navigate('/');

    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
   
  }


  return (
    <div className='w-full flex justify-between items-center p-4 sm:p-6 sm:px-24 absolute top-0'>
      <img src={assets.logo} alt="" className='w-28 sm:w-32' />

      { userData ? 
      <div className='w-8 h-8 flex justify-center items-center rounded-full bg-black text-white relative group'>
        {userData.name[0].toUpperCase()}
        <div className='text-right w-28 absolute hidden group-hover:block top-0 right-0 z-10 text-black rounded pt-10'>
          <ul className='m-0 p-2 list-none bg-gray-100 text-medium'>

            {!userData.isAccountverifyed && <li onClick={sendVerificationOTP} className=' py-1 px-2 hover:bg-gray-200 cursor-pointer'>وثّق بريدك</li>}
  
            <li onClick={logOut} className='py-1 px-2 hover:bg-gray-200 cursor-pointer'>الخروج</li>
          </ul>
        </div>
      </div>
      
      : <button onClick={() => navigate("/login")} className=' flex
       items-center
       gap-2
       border border-gray-500 rounded-full
       px-6 py-4 text-gray-800 hover:bg-gray-100
       transition-all'>الدخول<img src={assets.arrow_icon} alt="" /></button>
      }

      
    </div>
  )
}

export default NavBar;
