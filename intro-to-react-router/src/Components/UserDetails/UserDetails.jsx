import React from 'react';
import { useLoaderData, useParams } from 'react-router';

const UserDetails = () => {
  const user = useLoaderData();

  const params = useParams();
  console.log(params);

  const {website, company} = user;
  return (
    <div>
      <h3>User Deatils here.</h3>
      <p>Company: {company.name}</p>
      <p>Website: {website}</p>
    </div>
  );
};

export default UserDetails;