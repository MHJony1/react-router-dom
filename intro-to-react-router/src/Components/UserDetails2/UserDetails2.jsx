import React, { use } from 'react';

const UserDetails2 = ({userPromise}) => {
  const {name, username} = use(userPromise);
  console.log(name, username);
  return (
    <div>
      <p><small>usuername{username}</small></p>
    </div>
  );
};

export default UserDetails2;