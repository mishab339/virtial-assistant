import React, { useContext } from "react";
import { UserDataContext } from "../context/userContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Home() {
  const { userData,serverUrl,setUserData } = useContext(UserDataContext);
  const navigate = useNavigate()
  const handleLogout = async(req,res)=>{
    try {
      const result = await axios.get(`${serverUrl}/api/auth/logout`,{withCredentials:true})
      setUserData(null)
      navigate("/signin")
    } catch (error) {
      setUserData(null)
      console.log(error)
    }
  }
  return (
    <div className="w-full min-h-[100vh] bg-gradient-to-t from-[black] to-[#030353] flex justify-center items-center flex-col p-[20px] gap-[15px]">
      <button
        type="submit"
        className="min-w-[150px] h-[60px] text-black font-semibold cursor-pointer rounded-full text-[19px] bg-white cursor-pointer absolute top-[20px] right-[20px]"
        onClick={handleLogout}
      >
        Log Out
      </button>
      <button
        type="submit"
        className="min-w-[150px] h-[60px] text-black cursor-pointer font-semibold rounded-full text-[19px] px-[20px] py-[10px] bg-white cursor-pointer absolute top-[100px] right-[20px]"
        onClick={()=>{navigate("/customize")}}
      >
        Customize your Assistant
      </button>
      <div className="w-[300px] h-[400px] flex justify-center items-center overflow-hidden rounded-4xl shadow-lg">
        <img
          src={userData?.assistantImage}
          alt=""
          className="h-full object-cover"
        />
      </div>
      <h1 className="text-white text-[18px] font-semibold">
        I'm {userData?.assistantName}
      </h1>
    </div>
  );
}

export default Home;
