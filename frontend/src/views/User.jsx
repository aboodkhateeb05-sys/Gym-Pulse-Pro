import React, { useState , useEffect} from 'react'
import axiosClient from '../axios/axiosClint'
import { Link } from 'react-router-dom'

function User() {
  const [users , setUsers] = useState([]);
  const [loading , setLoading] = useState(false);

  const getUsers = ()=>{
    setLoading(true);
    axiosClient.get('/users')
    .then(({data})=>{
      setLoading(false)
      console.log(data)
      setUsers(data.data)
    }).catch(()=>{
      setLoading(false);
    })
  }
  
  useEffect(()=>{
    getUsers();
  },[])

  const onDelete = (userId) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      axiosClient.delete(`/users/${userId}`)
        .then(() => {
          //TODO show notification
          getUsers(); 
        })
        .catch((error) => {
          console.error("Error deleting user:", error);
        });
    }
  };

  return (
    <div>
      <div style={{display:'flex' , justifyContent:'space-between' , alignItems:'center'}}>
        <h1>Users</h1>
        <Link to="/users/new" className="btn-add">Add New</Link>
      </div>
      <div className="card animated fadeInDown">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Create Date</th>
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
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.created_at}</td>
                <td>
                  <Link className="btn-edit" to={`/users/${user.id}`}>
                    Edit
                  </Link>
                  &nbsp;
                  <button className="btn-delete" onClick={ev=>onDelete(user.id)} >Delete</button>
                </td>
              </tr>
            ))}
          </tbody>}
        </table>
      </div>
    </div>
  )
}

export default User