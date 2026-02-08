import React, { useEffect, useState } from 'react'
import api from '../../service/api'


const Dashboard = () => {
const [msg,setMsg]=useState("");
useEffect(()=>{
    api.get('dashboard/',{
        headers:{
            Authorization:`Bearer ${localStorage.getItem('token')}`,
        },
    })
    .then(res=>setMsg(res.data.message))
    .catch(()=>setMsg("Unautherized"));
},[]);
    return (
    <div>
        <h1>{msg}</h1>
    </div>
  )
}

export default Dashboard