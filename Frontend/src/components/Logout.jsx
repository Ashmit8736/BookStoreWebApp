import React from 'react'
import { useAuth } from '../context/AuthProvider.jsx'
import { toast } from 'react-hot-toast';

const Logout = () => {
    const [authUser, setAuthUser] = useAuth();
    const handleLogout=()=>{
        try {
            setAuthUser({
                ...authUser,
                user:null,
            })
            localStorage.removeItem("Users")
            toast.success("Logged out successfully");
           
          setTimeout(() => {  
             window.location.reload();
          }, 1000);
        } catch (error) {
            toast.error("Error logging out : " + error.message);
            setTimeout(() => {  
            }, 1000);
        }
    }
  return (
    <div>
        <button className='px-3 py-2 bg-red-600 text-white rounded-md cursor-pointer'
        onClick={handleLogout}>
            Logout</button>
    </div>
  )
}

export default Logout