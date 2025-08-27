import React, { useState, useRef } from 'react';
import {assets} from "../assets/assets";
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import  { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { toast } from 'react-toastify';

const ResetPassword = () => {

  axios.defaults.withCredentials = true;
  const { BackEndUrl} = useContext(AppContext);


  const navigate = useNavigate();

  const [email , setEmail] = useState('');
  const [newPassword , setNewPassword] = useState('');

  const [isEmailSent , setIsEmailSent] = useState('');
  const [isOtpSubmitted , setIsOtpSubmitted ] = useState(false);
  const [otp , setOtp] = useState(0);
  

  const inputsRef = useRef([]);

  
  const handleInput = (e , index) =>{
    // if not a number, clear it immediately
    const value = e.target.value;
      if (!/^[0-9]$/.test(value)) {
        e.target.value = "";
        return;
      }
    if(e.target.value.length > 0 && index < inputsRef.current.length - 1){
      inputsRef.current[index + 1].focus();
    }
  }




   const deleteInputValue = (e , index) =>{
    if(e.key === 'Backspace' && e.target.value === '' && index > 0){
      inputsRef.current[index - 1].focus();
    }
  }


  const handlePaste = (e) => {
    const paste = e.clipboardData.getData('text');
    const pasteArray = paste.split('');
    pasteArray.forEach((char , index) => {
      if(/^[0-9]$/.test(char) && inputsRef.current[index]){
        inputsRef.current[index].value = char;
      }
    });
  }


  // Send email reset OTP
  // Send email reset OTP
  // Send email reset OTP

  const onSubmitEmail =  async(e) => {
    e.preventDefault();
    try {
        const {data} = await axios.post(BackEndUrl + '/api/auth/send-reset-otp' , {email});

        if(data.Success){
          toast.success(data.message);
          setIsEmailSent(true);
        }else{
          toast.error(data.message);
        }

      } catch (error) {
        toast.error(error.response?.data?.message || error.message);
      }
  }

  // Submit OTP

  const onsubmitOTP = async (e) => {
    e.preventDefault();
       const otpArray = inputsRef.current.map(e => e.value);
        setOtp(otpArray.join('')) ;
        setIsOtpSubmitted(true); 
  }

  // on submit New Password 
   // on submit New Password 
    // on submit New Password 

  const onSubmitNewPassword = async (e) => {
    e.preventDefault();
    try {
        const {data} = await axios.post(BackEndUrl + '/api/auth/reset-password' , {email , otp , newPassword});

        if(data.Success){
          toast.success(data.message);
          navigate('/');
        }else{
          toast.error(data.message);
        }

      } catch (error) {
        toast.error(error.response?.data?.message || error.message);
      }

  }
  return (


    <div className='flex items-center justify-center min-h-screen  bg-gradient-to-br from-blue-200 to-purple-400'>
      <img onClick={() => navigate('/')} src={assets.logo} alt="" className='cursor-pointer absolute left-5 sm:left-20 top-5 w-28 sm:w-32 curser-pointer' />
    

            {!isEmailSent && 
            <form onSubmit={onSubmitEmail} className='bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm'>

              <h1 className='text-white text-2xl text-semibold text-center mb-4'>جدّد كلمة السر</h1>
              <p className='text-indigo-300 text-center mb-6'>أدخل بريدك الإلكتروني</p>

              <div className='mb-4 flex gap-3 items-center w-full px-5 py-3 rounded-full bg-[#333A5C]'>
                <img src={assets.mail_icon} alt=""  className='w-3 h-3'/>
                <input type="email" placeholder='البريد الإلكتروني' 
                className=' w-full bg-transparent outline-none placeholder:text-right text-white'
                value={email} onChange={(e) => setEmail(e.target.value)} required/>
              </div>

              <button type="submit" 
              className='w-full py-3 bg-gradient-to-r from-indigo-500 to-indigo-900 text-white rounded-full'>أرسل</button>

            </form>
            }




             {isEmailSent && !isOtpSubmitted &&
            <form  onSubmit={onsubmitOTP} className='bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm'>
                        <h1 className='text-white text-2xl text-semibold text-center mb-4'>رمز تجديد كلمة السر</h1>
                        <p className='text-indigo-300 text-center mb-6'>أدخل الرمز السداسي المرسل لبريدك الإلكتروني</p>


                      <div className='flex justify-between mb-8' >
                      {Array(6).fill(0).map((_ , index) => (
                        <input type="text" maxLength='1' key={index} required
                        className='w-12 h-12 
                        bg-[#333A5C] 
                        text-white 
                        text-center
                        text-xl rounded-md' 
                          ref={e => inputsRef.current[index] = e}
                          onInput={(e) => handleInput(e , index)}
                          onKeyDown={(e) => deleteInputValue(e , index)}
                          onPaste={handlePaste}/>
                      ))}
                    </div>

                    <button type="submit" 
                    className='w-full py-3 bg-gradient-to-r from-indigo-500 to-indigo-900 text-white rounded-full'>أرسل</button>
              </form>
              }





             {isEmailSent && isOtpSubmitted &&
             <form onSubmit={onSubmitNewPassword} className='bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm'>

              <h1 className='text-white text-2xl text-semibold text-center mb-4'>جدّد كلمة السر</h1>
              <p className='text-indigo-300 text-center mb-6'>أدخل كلمة السر الجديدة </p>

              <div className='mb-4 flex gap-3 items-center w-full px-5 py-3 rounded-full bg-[#333A5C]'>
                <img src={assets.lock_icon} alt=""  className='w-3 h-3'/>
                <input type="password" placeholder='كلمة السر' 
                className=' w-full bg-transparent outline-none placeholder:text-right text-white'
                value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required/>
              </div>

              <button type="submit" 
              className='w-full py-3 bg-gradient-to-r from-indigo-500 to-indigo-900 text-white rounded-full'>أرسل</button>

            </form>
              }
    </div>
  )
}

export default ResetPassword;
