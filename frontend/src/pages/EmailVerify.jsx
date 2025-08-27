import { useEffect, useRef } from 'react';
import {assets} from "../assets/assets";
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import  { useContext } from 'react';
import { AppContext } from '../context/AppContext';



const EmailVerify = () => {
  axios.defaults.withCredentials = true;
  const {userData , getUserData , BackEndUrl , isLoggedIn} = useContext(AppContext);

  const inputsRef = useRef([]);
  const navigate = useNavigate();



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


  // HANDLE SUBMIT BUTTON 
  // HANDLE SUBMIT BUTTON 
  // HANDLE SUBMIT BUTTON 

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      const otpArray = inputsRef.current.map(e => e.value);
      const otp = otpArray.join('');

      const {data} = await axios.post(BackEndUrl + '/api/auth/verify-account' , {otp});
      if(data.Success){
        toast.success(data.message);
        getUserData();
        navigate('/');
      }else{
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  }


  useEffect(() => {
    isLoggedIn && userData && userData.isAccountverifyed && navigate('/');
  },[isLoggedIn , userData ])


  return (
    <div className='flex items-center justify-center min-h-screen  bg-gradient-to-br from-blue-200 to-purple-400'>
       <img onClick={() => navigate('/')} src={assets.logo} alt="" className='cursor-pointer absolute left-5 sm:left-20 top-5 w-28 sm:w-32 curser-pointer' />
       <form  onSubmit={handleSubmit} className='bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm'>
                <h1 className='text-white text-2xl text-semibold text-center mb-4'>رمز توثيق الحساب</h1>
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

            <button type="submit" className='w-full py-3 bg-gradient-to-r from-indigo-500 to-indigo-900 text-white rounded-full'>وثّق الحساب</button>
       </form>
    </div>
  )
}

export default EmailVerify;
