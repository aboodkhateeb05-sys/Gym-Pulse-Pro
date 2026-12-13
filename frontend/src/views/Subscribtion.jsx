import React, { useState, useEffect } from 'react'
import axiosClient from '../axios/axiosClint'
import { Link } from 'react-router-dom'

function Subscriptions() {
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(false);

  const getSubscriptions = () => {
    setLoading(true);

    axiosClient.get('/subscriptions')
    .then((response) => {
        console.log("Response:", response);
        console.log("Data:", response.data);
        setSubscriptions(response.data.data);
    })
    .catch((error) => {
        console.log("Error:", error.response?.data || error.message);
        console.log("Status:", error.response?.status);
    })
    .finally(() => {
        setLoading(false);
    });
}
  useEffect(() => {
    getSubscriptions();
  }, [])

  const onDelete = (subscriptionId) => {
    if (window.confirm("Are you sure you want to delete this subscription?")) {
      axiosClient.delete(`/subscriptions/${subscriptionId}`)
        .then(() => {
          //TODO show notification
          getSubscriptions();
        })
        .catch((error) => {
          console.error("Error deleting subscription:", error);
        });
    }
  };

  return (
    <div>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h1>Subscriptions</h1>
        <Link to="/subscriptions/new" className="btn-add">Add New</Link>
      </div>

      <div className="card animated fadeInDown">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Member Name</th>
              <th>Plan Name</th>
              <th>User Name</th>
              <th>Type</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Amount Paid</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          {loading && <tbody>
            <tr>
              <td colSpan={10}>
                {loading && <div className="text-center">Loading...</div>}
              </td>
            </tr>
          </tbody>}

          {!loading && <tbody>
            {subscriptions.map((subscription) => (
              <tr key={subscription.id}>
                <td>{subscription.id}</td>
                <td>{subscription.member_name}</td>
                <td>{subscription.plan_name}</td>
                <td>{subscription.user_name}</td>
                <td>{subscription.type}</td>
                <td>{subscription.start_date}</td>
                <td>{subscription.end_date}</td>
                <td>{subscription.amount_paid}</td>
                <td>{subscription.status}</td>
                <td>
                  <Link
                    className="btn-edit"
                    to={`/subscriptions/${subscription.id}`}
                  >
                    Edit
                  </Link>
                  &nbsp;
                  <button
                    className="btn-delete"
                    onClick={ev => onDelete(subscription.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>}
        </table>
      </div>
    </div>
  )
}

export default Subscriptions