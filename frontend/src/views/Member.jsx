import React, { useState, useEffect } from 'react'
import axiosClient from '../axios/axiosClint'
import { Link } from 'react-router-dom'

function Members() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(false);

  const getMembers = () => {
    setLoading(true);
    axiosClient.get('/members')
    .then(({data}) => {
      setLoading(false)
      console.log(data)
      setMembers(data.data)
    }).catch(() => {
      setLoading(false);
    })
  }

  useEffect(() => {
    getMembers();
  }, [])

  const onDelete = (memberId) => {
    if (window.confirm("Are you sure you want to delete this member?")) {
      axiosClient.delete(`/members/${memberId}`)
        .then(() => {
          //TODO show notification
          getMembers();
        })
        .catch((error) => {
          console.error("Error deleting member:", error);
        });
    }
  };

  return (
    <div>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h1>Members</h1>
        <Link to="/members/new" className="btn-add">Add New</Link>
      </div>

      <div className="card animated fadeInDown">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Full Name</th>
              <th>Phone</th>
              <th>Join Date</th>
              <th>Expiry Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          {loading && <tbody>
            <tr>
              <td colSpan={7}>
                {loading && <div className="text-center">Loading...</div>}
              </td>
            </tr>
          </tbody>}

          {!loading && <tbody>
            {members.map((member) => (
              <tr key={member.id}>
                <td>{member.id}</td>
                <td>{member.name_full}</td>
                <td>{member.phone}</td>
                <td>{member.join_date}</td>
                <td>{member.expiry_date}</td>
                <td>{member.status}</td>
                <td>
                  <Link
                    className="btn-edit"
                    to={`/members/${member.id}`}
                  >
                    Edit
                  </Link>
                  &nbsp;
                  <button
                    className="btn-delete"
                    onClick={ev => onDelete(member.id)}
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

export default Members