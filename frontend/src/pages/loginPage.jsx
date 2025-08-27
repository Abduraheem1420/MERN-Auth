import React, { useContext, useState } from 'react';
import {assets} from "../assets/assets";
import { useNavigate } from 'react-router-dom';
import {AppContext} from "../context/AppContext.jsx";
import axios from "axios";
import { toast } from 'react-toastify';

const LoginPage = () => {

  const navigate = useNavigate();

  const {BackEndUrl , setIsLoggedIn , setUserData} = useContext(AppContext)


  // To Chenge the fields Between Login And Sign Up
  const [state , setState] = useState('أنشأ');

  const [name , setName] = useState('');
  const [email , setEmail] = useState('');
  const [password , setPassword] = useState('');

  const onSubmitHandler = async (e) => {
    try {
              e.preventDefault();
              axios.defaults.withCredentials = true;
                  if(state === 'أنشأ'){
                          const {data} = await axios.post(BackEndUrl + '/api/auth/register' , {name , email , password});
                          if(data.Success){
                            setIsLoggedIn(true);
                            setUserData(data.userData); 
                            navigate('/');
                          }else{
                            toast.error(data.message);
                          }
                  }else{
                          const {data} = await axios.post(BackEndUrl + '/api/auth/login' , { email , password});
                          if(data.Success){
                            setIsLoggedIn(true);
                            setUserData(data.userData); 
                            navigate('/');
                          }else{
                            toast.error(data.message);
                          }
                  }
    } catch (error) {
       toast.error(error.response?.data?.message || error.message);
    }
  }

  return (
    <div className='flex items-center justify-center min-h-screen px-6 sm:px-0 bg-gradient-to-br from-blue-200 to-purple-400'>

      <img onClick={() => navigate('/')} src={assets.logo} alt="" className='cursor-pointer absolute left-5 sm:left-20 top-5 w-28 sm:w-32 curser-pointer' />

          <div className='bg-slate-900 p-10 rounded-lg shadow-lg w-full sm:w-96 text-indigo-300 text-sm'>

            <h2 className='text-semibold text-center text-4xl text-white mb-7'>
              {state === 'أنشأ' ? 'أنشأ حسابا' : 'تسجيل الدخول'}</h2>

                <form onSubmit={onSubmitHandler}>

                  {state === 'أنشأ' && (
                    <div className='mb-4 flex items-center gap-3 w-full px-5 py-3 rounded-full bg-[#333A5C]'>
                        <img src={assets.person_icon} alt="" />
                        <input 

                        onChange={e => setName(e.target.value)}
                        value={name}

                        className='bg-transparent outline-none w-full text-right placeholder:text-right' 
                        type="text"
                         placeholder='الإسم والنسبة'  
                         required/>
                      </div>
                  )}
                      

                      <div className='mb-4 flex items-center gap-3 w-full px-5 py-3 rounded-full bg-[#333A5C]'>
                        <img src={assets.mail_icon} alt="" />
                        <input 

                        onChange={e => setEmail(e.target.value)}
                        value={email}

                        className='bg-transparent outline-none w-full placeholder:text-right' 
                        type="email" 
                        placeholder='البريد الإلكتروني'  
                        required/>
                      </div>

                      <div className='mb-4 flex items-center gap-3 w-full px-5 py-3 rounded-full bg-[#333A5C]'>
                        <img src={assets.lock_icon} alt="" />
                        <input 

                        onChange={e => setPassword(e.target.value)}
                        value={password}

                        className='bg-transparent outline-none w-full placeholder:text-right' 
                        type="password" 
                        placeholder='كلمة السر'  
                        required/>
                      </div>

                      <p  onClick={() => navigate('/reset-password')} className='cursor-pointer mb-4 text-right text-indigo-500'>هل نسيت كلمة السر</p>

                      <button className='
                      w-full 
                      py-3 rounded-full
                       bg-gradient-to-r from-indigo-900 to-indigo-500 text-white text-xl font-bold'>{state}</button>
                 </form>

                 {state === 'أنشأ' ? (
                    <p className='w-full text-center text-gray-400 text-xs mt-4'>أ لديك حساب ؟ {" "}
                  <span onClick={() => setState('سجّل')} className='text-blue-400 cursor-pointer'>سجّل الدخول</span>
                    </p>
                  ) : (
                  <p className='w-full text-center text-gray-400 text-xs mt-4'>لا حساب لك ؟ {" "}
                  <span onClick={() => setState('أنشأ')} className='text-blue-400 cursor-pointer'>أنشأ حسابا</span>
                 </p>
                  )}
                 

                  
          </div>
    </div>
  )
}

export default LoginPage;
