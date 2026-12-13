import React from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import { useState } from 'react';
import { useEffect } from 'react';
import axiosClient from '../axios/axiosClint';
import { useStateContext } from '../context/ContextProvider';

function UserForm() {
    const navigate = useNavigate();
    const {id} = useParams();
    const [loading , setLoading] = useState(false);
    const [errors , setErrors] = useState(null);
    const {setNotification} = useStateContext();
    const [user , setUser] = useState({
        id: null,
        name:'',
        email:'',
        password:'',
        password_confirmation:'',
    });
    
        useEffect(()=>{
            if(id){
                setLoading(true);
                axiosClient.get(`/users/${id}`)
                .then(({data})=>{
                    setLoading(false)
                    setUser(data.data)
                })
                .catch(() => {
                    setLoading(false);
                })
            }
        }, [id])

    const onSubmit = (ev) => {
        ev.preventDefault();
        if(user.id){
            axiosClient.put(`/users/${user.id}`, user)
            .then(({data})=>{
                setNotification('User was successfully updated');
                navigate('/users')
            })
            .catch((err)=>{
                const response = err.response;
                if(response && response.status === 422){
                    setErrors(response.data.errors);
                }
            })
        }else{
            axiosClient.post('/users', user)
            .then(({data})=>{
                setNotification('User was successfully created');
                navigate('/users')
            })
            .catch((err)=>{
                const response = err.response;
                if(response && response.status === 422){
                    setErrors(response.data.errors);
                }
            })
        }
    }
    
  return (
    <div>
        {user.id && <h1>Update User : {user.name}</h1>}
        {!user.id && <h1>New User</h1>}
        <div className="card animated fadeInDown">
            {loading && <div className="text-center">Loading...</div>}
            {errors && <div className="alert">
                {Object.keys(errors).map(key => (
                    <p key={key}>{errors[key][0]}</p>
                ))}
            </div>}
            {!loading && <form onSubmit={ev => onSubmit(ev)}>
                <input value={user.name} onChange={ev => setUser({...user , name: ev.target.value})} placeholder="Name" />
                <input value={user.email} onChange={ev => setUser({...user , email: ev.target.value})} placeholder="Email" type="email" /> 
                {!user.id && <input value={user.password} onChange={ev => setUser({...user , password: ev.target.value})} placeholder="Password" type="password" />}
                {!user.id && <input value={user.password_confirmation} onChange={ev => setUser({...user , password_confirmation: ev.target.value})} placeholder="Password Confirmation" type="password" />}
                <button className="btn">Save</button>
            </form>}
        </div>
    </div>
  )
}

export default UserForm