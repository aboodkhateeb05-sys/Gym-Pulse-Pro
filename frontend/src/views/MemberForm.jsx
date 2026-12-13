import React from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import { useState } from 'react';
import { useEffect } from 'react';
import axiosClient from '../axios/axiosClint';
import { useStateContext } from '../context/ContextProvider';

function MemberForm() {
    const navigate = useNavigate();
    const {id} = useParams();
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState(null);
    const {setNotification} = useStateContext();

    const [member, setMember] = useState({
        id: null,
        name_full: '',
        phone: '',
        join_date: '',
        expiry_date: '',
        status: 'Active',
    });

    useEffect(() => {
        if(id){
            setLoading(true);

            axiosClient.get(`/members/${id}`)
            .then(({data}) => {
                setLoading(false);
                setMember({
                    ...data.data,
                    expiry_date: data.data.expiry_date ?? ''
                });
            })
            .catch(() => {
                setLoading(false);
                setErrors({message: ['Error loading member']});
            })
        }
    }, [id])

    const onSubmit = (ev) => {
        ev.preventDefault();
        setErrors(null);

        if(member.id){
            axiosClient.put(`/members/${member.id}`, member)
            .then(() => {
                setNotification('Member was successfully updated');
                navigate('/members');
            })
            .catch((err) => {
                const response = err.response;

                if(response && response.status === 422){
                    setErrors(response.data.errors);
                }else{
                    setErrors({message: ['Error updating member']});
                }
            })
        }else{
            axiosClient.post('/members', member)
            .then(() => {
                setNotification('Member was successfully created');
                navigate('/members');
            })
            .catch((err) => {
                const response = err.response;

                if(response && response.status === 422){
                    setErrors(response.data.errors);
                }else{
                    setErrors({message: ['Error creating member']});
                }
            })
        }
    }

    return (
        <div>
            {id && <h1>Update Member : {member.name_full}</h1>}
            {!id && <h1>New Member</h1>}

            <div className="card animated fadeInDown">

                {loading && (
                    <div className="text-center">Loading...</div>
                )}

                {errors && <div className="alert">
                    {Object.keys(errors).map(key => (
                        <p key={key}>{errors[key][0]}</p>
                    ))}
                </div>}

                {!loading && (!id || member.id) && (
                <form onSubmit={ev => onSubmit(ev)}>

                    <input
                        value={member.name_full}
                        onChange={ev => setMember({
                            ...member,
                            name_full: ev.target.value
                        })}
                        placeholder="Full Name"
                    />

                    <input
                        value={member.phone}
                        onChange={ev => setMember({
                            ...member,
                            phone: ev.target.value
                        })}
                        placeholder="Phone Number"
                        type="tel"
                    />

                    <label>Join Date</label>
                    <input
                        value={member.join_date}
                        onChange={ev => setMember({
                            ...member,
                            join_date: ev.target.value
                        })}
                        type="date"
                    />

                    <label>Expiry Date</label>
                    <input
                        value={member.expiry_date}
                        onChange={ev => setMember({
                            ...member,
                            expiry_date: ev.target.value
                        })}
                        type="date"
                        min={member.join_date}
                    />

                    <select
                        value={member.status}
                        onChange={ev => setMember({
                            ...member,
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

export default MemberForm