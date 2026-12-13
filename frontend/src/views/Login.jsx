import React, { useRef, useState } from 'react'
import {Link} from 'react-router-dom'
import { useStateContext } from '../context/ContextProvider'
import axiosClient from '../axios/axiosClint'
function Login() {
  const emailRef = useRef();
  const passwordRef = useRef();
  const [error, setError] = useState(null);
  const {setUser , setToken} = useStateContext();

  const onSubmit = (e) => {
    e.preventDefault()
    const payload = {
      email: emailRef.current.value,
      password: passwordRef.current.value,
    }
    setError(null);
    axiosClient.post('/login', payload)
    .then((data)=>{
       setUser(data.data.user);
       setToken(data.data.token);
    }).catch((err)=>{
      const response = err.response;
      if(response && response.status === 422){
        if(response.data.errors){
          setError(response.data.errors);
        }else{
          setError({error:[response.data.message]});
        }
      }
    })
  }
  return (
    <div className="login-signup-form animated fadeInDown">
      <div className="form">
        <h1 className="title">
          Login into your account
        </h1>
        {error && <div className="alert">
          {Object.keys(error).map(key => (
            <p key={key}>{error[key][0]}</p>
          ))}
        </div>}
        <form onSubmit={onSubmit}>
          <input ref={emailRef} placeholder="Email" type="email"/>
          <input ref={passwordRef} placeholder="Password" type="password"/>
          <button className='btn btn-block'>Login</button>
          <p className="message">
            Not registered? <Link to="/signup">Create an account</Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Login