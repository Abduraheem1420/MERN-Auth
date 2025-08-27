import axios from "axios";
import { createContext, useState } from "react";
import { toast } from 'react-toastify';
import { useEffect } from "react";


export const AppContext = createContext();

export const AppContextProvider = (props) => {

    const BackEndUrl = import.meta.env.VITE_BACKEND_URL;
    const [isLoggedIn , setIsLoggedIn] = useState(false);
    const [userData , setUserData] = useState(false);

    const getAuthState = async () => {
        try {
            const {data} = await axios.get(BackEndUrl + '/api/auth/is-auth' , { withCredentials: true });
        if(data.Success){
            setIsLoggedIn(true);
            getUserData();
        }else{
            toast.error(data.message);
        }
        } catch (error) {
            toast.error(error.message);
        }
        
    }

    const getUserData = async () => {
        try {

           const {data} = await axios.get(BackEndUrl + '/api/user/data', { withCredentials: true });
            if(data.Success){
                setUserData(data.userData);
                setIsLoggedIn(true);
            }else{
                toast.error(data.message);
            } 

        } catch (error) {
            toast.error(error.message);
        }
    }

    useEffect(() => {
        getAuthState();
    }, []);

    
    const values = {
        BackEndUrl,
        isLoggedIn,setIsLoggedIn,
        userData , setUserData , getUserData
    }

    return(
        <AppContext.Provider value ={values}>
            {props.children}
        </AppContext.Provider>
    )
}