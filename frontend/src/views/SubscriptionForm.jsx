import React from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import { useState } from 'react';
import { useEffect } from 'react';
import axiosClient from '../axios/axiosClint';
import { useStateContext } from '../context/ContextProvider';

function SubscriptionForm() {
    const navigate = useNavigate();
    const {id} = useParams();
    const [loading, setLoading] = useState(true);
    const [errors, setErrors] = useState(null);
    const {setNotification} = useStateContext();

    const [members, setMembers] = useState([]);
    const [plans, setPlans] = useState([]);
    const [users, setUsers] = useState([]);

    const [subscription, setSubscription] = useState({
        id: null,
        member_id: '',
        plan_id: '',
        user_id: '',
        type: 'New',
        start_date: '',
        end_date: '',
        amount_paid: '',
        status: 'Active',
    });

    const getAllData = async (url) => {
        let results = [];
        let page = 1;
        let lastPage = 1;

        do {
            const {data} = await axiosClient.get(
                `${url}?page=${page}`
            );

            results = [...results, ...data.data];
            lastPage = data.meta?.last_page ?? 1;
            page++;

        } while(page <= lastPage);

        return results;
    }

    useEffect(() => {
        setLoading(true);

        Promise.all([
            getAllData('/members'),
            getAllData('/plans'),
            getAllData('/users'),
            id ? axiosClient.get(`/subscriptions/${id}`) : null
        ])
        .then(([membersData, plansData, usersData, subscriptionData]) => {

            setMembers(membersData);
            setPlans(plansData);
            setUsers(usersData);

            if(subscriptionData){
                setSubscription(subscriptionData.data.data);
            }

            setLoading(false);
        })
        .catch((error) => {
            console.log(error);
            setErrors({message: ['Error loading subscription data']});
            setLoading(false);
        })

    }, [id])

    const onSubmit = (ev) => {
        ev.preventDefault();
        setErrors(null);

        if(subscription.id){
            axiosClient.put(
                `/subscriptions/${subscription.id}`,
                subscription
            )
            .then(() => {
                setNotification('Subscription was successfully updated');
                navigate('/subscriptions');
            })
            .catch((err) => {
                const response = err.response;

                if(response && response.status === 422){
                    setErrors(response.data.errors);
                }else{
                    setErrors({message: ['Error updating subscription']});
                }
            })
        }else{
            axiosClient.post('/subscriptions', subscription)
            .then(() => {
                setNotification('Subscription was successfully created');
                navigate('/subscriptions');
            })
            .catch((err) => {
                const response = err.response;

                if(response && response.status === 422){
                    setErrors(response.data.errors);
                }else{
                    setErrors({message: ['Error creating subscription']});
                }
            })
        }
    }

    return (
        <div>
            {id && <h1>Update Subscription : {id}</h1>}
            {!id && <h1>New Subscription</h1>}

            <div className="card animated fadeInDown">

                {loading && (
                    <div className="text-center">Loading...</div>
                )}

                {errors && <div className="alert">
                    {Object.keys(errors).map(key => (
                        <p key={key}>{errors[key][0]}</p>
                    ))}
                </div>}

                {!loading && (!id || subscription.id) && (
                <form onSubmit={ev => onSubmit(ev)}>

                    <select
                        value={subscription.member_id}
                        onChange={ev => setSubscription({
                            ...subscription,
                            member_id: ev.target.value
                        })}
                    >
                        <option value="">Select Member</option>

                        {members.map(member => (
                            <option key={member.id} value={member.id}>
                                {member.name_full}
                            </option>
                        ))}
                    </select>

                    <select
                        value={subscription.plan_id}
                        onChange={ev => setSubscription({
                            ...subscription,
                            plan_id: ev.target.value
                        })}
                    >
                        <option value="">Select Plan</option>

                        {plans.map(plan => (
                            <option key={plan.id} value={plan.id}>
                                {plan.name_plan}
                            </option>
                        ))}
                    </select>

                    <select
                        value={subscription.user_id}
                        onChange={ev => setSubscription({
                            ...subscription,
                            user_id: ev.target.value
                        })}
                    >
                        <option value="">Select User</option>

                        {users.map(user => (
                            <option key={user.id} value={user.id}>
                                {user.name}
                            </option>
                        ))}
                    </select>

                    <select
                        value={subscription.type}
                        onChange={ev => setSubscription({
                            ...subscription,
                            type: ev.target.value
                        })}
                    >
                        <option value="New">New</option>
                        <option value="Renewal">Renewal</option>
                        <option value="Freeze">Freeze</option>
                        <option value="Cancel">Cancel</option>
                    </select>

                    <label>Start Date</label>
                    <input
                        value={subscription.start_date}
                        onChange={ev => setSubscription({
                            ...subscription,
                            start_date: ev.target.value
                        })}
                        type="date"
                    />

                    <label>End Date</label>
                    <input
                        value={subscription.end_date}
                        onChange={ev => setSubscription({
                            ...subscription,
                            end_date: ev.target.value
                        })}
                        type="date"
                        min={subscription.start_date}
                    />

                    <input
                        value={subscription.amount_paid}
                        onChange={ev => setSubscription({
                            ...subscription,
                            amount_paid: ev.target.value
                        })}
                        placeholder="Amount Paid"
                        type="number"
                        min="0"
                        step="0.01"
                    />

                    <select
                        value={subscription.status}
                        onChange={ev => setSubscription({
                            ...subscription,
                            status: ev.target.value
                        })}
                    >
                        <option value="Active">Active</option>
                        <option value="Expired">Expired</option>
                        <option value="Frozen">Frozen</option>
                        <option value="Cancelled">Cancelled</option>
                    </select>

                    <button className="btn">Save</button>

                </form>)}
            </div>
        </div>
    )
}

export default SubscriptionForm