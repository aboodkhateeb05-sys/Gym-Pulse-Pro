import React from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import { useState } from 'react';
import { useEffect } from 'react';
import axiosClient from '../axios/axiosClint';
import { useStateContext } from '../context/ContextProvider';

function PlanForm() {
    const navigate = useNavigate();
    const {id} = useParams();
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState(null);
    const {setNotification} = useStateContext();

    const [plan, setPlan] = useState({
        id: null,
        name_plan: '',
        duration_days: '',
        price_amount: '',
        status: 'Active',
    });

    useEffect(() => {
        if(id){
            setLoading(true);

            axiosClient.get(`/plans/${id}`)
            .then(({data}) => {
                setLoading(false);
                setPlan(data.data);
            })
            .catch(() => {
                setLoading(false);
            })
        }
    }, [id])

    const onSubmit = (ev) => {
        ev.preventDefault();

        if(plan.id){
            axiosClient.put(`/plans/${plan.id}`, plan)
            .then(() => {
                setNotification('Plan was successfully updated');
                navigate('/plans');
            })
            .catch((err) => {
                const response = err.response;

                if(response && response.status === 422){
                    setErrors(response.data.errors);
                }
            })
        }else{
            axiosClient.post('/plans', plan)
            .then(() => {
                setNotification('Plan was successfully created');
                navigate('/plans');
            })
            .catch((err) => {
                const response = err.response;

                if(response && response.status === 422){
                    setErrors(response.data.errors);
                }
            })
        }
    }

    return (
        <div>
            {plan.id && <h1>Update Plan : {plan.name_plan}</h1>}
            {!plan.id && <h1>New Plan</h1>}

            <div className="card animated fadeInDown">

                {loading && (
                    <div className="text-center">Loading...</div>
                )}

                {errors && <div className="alert">
                    {Object.keys(errors).map(key => (
                        <p key={key}>{errors[key][0]}</p>
                    ))}
                </div>}

                {!loading && <form onSubmit={ev => onSubmit(ev)}>

                    <input
                        value={plan.name_plan}
                        onChange={ev => setPlan({
                            ...plan,
                            name_plan: ev.target.value
                        })}
                        placeholder="Plan Name"
                    />

                    <input
                        value={plan.duration_days}
                        onChange={ev => setPlan({
                            ...plan,
                            duration_days: ev.target.value
                        })}
                        placeholder="Duration in Days"
                        type="number"
                        min="1"
                    />

                    <input
                        value={plan.price_amount}
                        onChange={ev => setPlan({
                            ...plan,
                            price_amount: ev.target.value
                        })}
                        placeholder="Price Amount"
                        type="number"
                        min="0"
                        step="0.01"
                    />

                    <select
                        value={plan.status}
                        onChange={ev => setPlan({
                            ...plan,
                            status: ev.target.value
                        })}
                    >
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                    </select>

                    <button className="btn">Save</button>

                </form>}
            </div>
        </div>
    )
}

export default PlanForm