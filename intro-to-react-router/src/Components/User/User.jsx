import React, { Suspense, useState } from 'react';
import { Link } from 'react-router';

const User = ({user}) => {
  const {id, name, email, phone} = user;
  const [showInfo, setShowInfo] = useState(false);

  const userPromise = fetch(`https://jsonplaceholder.typicode.com/users/${id}`) .then(res => res.json());
  
  const userStyle ={
    border: '2px solid red',
    borderRadius: '20px',
    margin: '10px',
    padding: '10px',
    textAlign: 'center'
  }
  return (
    <div style={userStyle}>
      <h3>Name:{name}</h3>
      <p>Email:{email}</p>
      <p><small>
         Phone:{phone}
      </small>
      </p>
      <Link to={`/users/${id}`}>Show Details</Link>
      <button onClick={()=> setShowInfo(!showInfo)}>{showInfo ? 'Hide' : 'Show'} Info</button>
      {
        showInfo && <Suspense fallback ={<span>Loading...</span>}><UserDetails2 userPromise = {userPromise}></UserDetails2></Suspense>
      }
       
    </div>
  );
};

export default User;