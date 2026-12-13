import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useRef } from 'react'
import { useStateContext } from '../context/ContextProvider'
import axiosClient from '../axios/axiosClint'

function Signup() {
  const nameRef = useRef();
  const emailRef = useRef();
  const passwordRef = useRef();
  const confirmPasswordRef = useRef();
  const [error, setError] = useState(null);
  const {setUser , setToken} = useStateContext();

  const onSubmit = (e) => {
    e.preventDefault()
    const payload = {
      name: nameRef.current.value,
      email: emailRef.current.value,
      password: passwordRef.current.value,
      password_confirmation: confirmPasswordRef.current.value
    }
    axiosClient.post('/signup', payload)
    .then((data)=>{
       setUser(data.data.user);
       setToken(data.data.token);
    }).catch((err)=>{
      const response = err.response;
      if(response && response.status === 422){
        setError(response.data.errors);
      }
    })
  }
  return (
    <div className="login-signup-form animated fadeInDown">
      <div className="form">
        <h1 className="title">
          Signup for free
        </h1>
        {error && <div className="alert">
          {Object.keys(error).map(key => (
            <p key={key}>{error[key][0]}</p>
          ))}
        </div>}
        <form onSubmit={onSubmit}>
          <input ref={nameRef} placeholder="Full name" type="text"/>
          <input ref={emailRef} placeholder="Email" type="email"/>
          <input ref={passwordRef} placeholder="Password" type="password"/>
          <input ref={confirmPasswordRef} placeholder="Confirm Password" type="password"/>
          <button className='btn btn-block'>Signup</button>
          <p className="message">
            Already registered? <Link to="/login">Sign in</Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Signup