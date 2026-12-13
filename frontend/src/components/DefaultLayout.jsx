import React, { useEffect } from 'react'
import { Link, Navigate, Outlet } from 'react-router-dom'
import { useStateContext } from '../context/ContextProvider'
import axiosClint from '../axios/axiosClint'
function DefaultLayout() {
  const {user,token , setUser , notification , setToken} = useStateContext()
  if(!token){
    return <Navigate to="/login" />
  }
  const onLogout = (e)=>{
    e.preventDefault()
    axiosClint.post('/logout')
    .then(()=>{
      setUser({});
      setToken(null);
    })
  }
  useEffect(()=>{
    axiosClint.get("/user")
    .then(({data})=>{
      setUser(data);
    })
  },[])
  return (
    <div id="defaultLayout">
      <aside>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/users">Users</Link>
        <Link to="/plans">Plans</Link>
        <Link to="/subscriptions">Subscriptions</Link>
        <Link to="/members">Members</Link>
      </aside>
      <div class="content">
        <header>
          <div>
            Header
          </div>
          <div>
           {user.name}
           <a href="#" onClick={onLogout} className="btn-logout">Logout</a>
          </div>
        </header>
        <main>
          <Outlet/>
        </main>
      </div>

        {notification&& (
          <div className="notification">
            {notification}
          </div>
        )}
    </div>
  )
}

export default DefaultLayout