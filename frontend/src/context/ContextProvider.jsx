import { createContext, useContext, useState } from 'react';

const StateContext = createContext({
    user: null,
    token: null,
    notification : null,
    setUser: () =>{},
    setToken: () => {},
    setNotification: () => {},
})

export const ContextProvider = ({ children }) => {
    const [user, setUser] = useState({});
    const [token, _setToken] = useState(localStorage.getItem('token'));
    const [notification, _setNotification] = useState(null);

    const setNotification = (message) => {
        _setNotification(message);
        setTimeout(() => {
            _setNotification(null);
        }, 3000);
    }

    const setToken = (token) => {
        _setToken(token); 
        if (token) {
            localStorage.setItem('token', token);
        }else{
            localStorage.removeItem('token');
        }
    }

    return (
        <StateContext.Provider value={{ user, setUser, token, setToken , notification, setNotification }}>
            {children}
        </StateContext.Provider>
    )
}

export const useStateContext = () => useContext(StateContext);