import React from 'react'

function Dashboard() {
  fetch(`http://localhost:8000/api/users` , {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token')}`
    },
  })
  .then((response) => response.json())
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.error('Error fetching users:', error);
  });
  return (
    <div>Dashboard</div>
  )
}

export default Dashboard