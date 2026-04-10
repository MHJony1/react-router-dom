import React, { use } from 'react';

const Users2 = ({usersPromise}) => {
  const users = use(usersPromise);
  console.log(users);
  return (
    <div>
      <h2>This is users2 page</h2>
    </div>
  );
};

export default Users2;