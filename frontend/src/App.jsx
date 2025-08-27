import React from "react";
import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/loginPage";
import EmailVerify from "./pages/EmailVerify";
import ResetPassword from "./pages/ResetPassword";
 import { ToastContainer } from 'react-toastify';

const App = () => {
  return (
    <div>
      <ToastContainer/>
      <Routes>
        <Route path="/"               element = {<HomePage/>}/>
        <Route path="/login"          element = {<LoginPage/>}/>
        <Route path="/email-verify"   element = {<EmailVerify/>}/>
        <Route path="/reset-password" element = {<ResetPassword/>}/>
      </Routes>
    
    </div>
  )
}

export default App;