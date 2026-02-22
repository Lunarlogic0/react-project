// import React from 'react'
import React, { useEffect, useState } from "react";
import axios from "axios";
import UserCard from "../components/UserCard";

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
        // return <p key={user.id}>{user.name}</p>;
        return <UserCard
        key = {user.id}
        userDetail = {user}/>;
      })}
    </div>
  );
};

export default Users;