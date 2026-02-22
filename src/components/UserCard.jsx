// import React from 'react'
import React, { useEffect, useState } from "react";
import axios from "axios";

const BASEURL = "https://jsonplaceholder.typicode.com";
const Users = () => {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    const getUsers = async () => {
      try {
        const result = await axios.get(`${BASEURL}/users`);
        //  console.log(result.data,"-----");
        setUsers(result.data);
      } catch (error) {
        console.error(error);
      }
    };
    getUsers();
  }, []);

  console.log(users, "users");

  return (
    <div>
      {users.map((user) => {
        return <p key={user.id}>{user.name}</p>;
      })}
    </div>
  );
};

export default Users;
