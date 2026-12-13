import React, { useState , useEffect} from 'react'
import axiosClient from '../axios/axiosClint'
import { Link } from 'react-router-dom'

function Plans() {
  const [plans , setPlans] = useState([]);
  const [loading , setLoading] = useState(false);

  const getPlans = ()=>{
    setLoading(true);
    axiosClient.get('/plans')
    .then(({data})=>{
      setLoading(false)
      console.log(data)
      setPlans(data.data)
    }).catch(()=>{
      setLoading(false);
    })
  }
  
  useEffect(()=>{
    getPlans();
  },[])

  const onDelete = (planId) => {
    if (window.confirm("Are you sure you want to delete this plan?")) {
      axiosClient.delete(`/plans/${planId}`)
        .then(() => {
          //TODO show notification
          getPlans(); 
        })
        .catch((error) => {
          console.error("Error deleting plan:", error);
        });
    }
  };

  return (
    <div>
      <div style={{display:'flex' , justifyContent:'space-between' , alignItems:'center'}}>
        <h1>Plans</h1>
        <Link to="/plans/new" className="btn-add">Add New</Link>
      </div>
      <div className="card animated fadeInDown">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Duration</th>
              <th>Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          {loading &&<tbody>
            <tr>
              <td colSpan={5}>
                {loading && <div className="text-center">Loading...</div>}
              </td>
            </tr>
          </tbody>}
          {!loading &&<tbody> 
            {plans.map((plan) => (
              <tr key={plan.id}>
                <td>{plan.id}</td>
                <td>{plan.name_plan}</td>
                <td>{plan.duration_days}</td>
                <td>{plan.price_amount}</td>
                <td>{plan.status}</td>
                <td>
                  <Link className="btn-edit" to={`/plans/${plan.id}`}>
                    Edit
                  </Link>
                  &nbsp;
                  <button className="btn-delete" onClick={ev=>onDelete(plan.id)} >Delete</button>
                </td>
              </tr>
            ))}
          </tbody>}
        </table>
      </div>
    </div>
  )
}

export default Plans