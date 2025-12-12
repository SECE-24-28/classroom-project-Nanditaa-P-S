import React, { useState, useEffect } from "react";
import axios from "axios";
const FetchApiComponent = () => {
  const [data, setData] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      const response = await axios("https://jsonplaceholder.typicode.com/users");
      setData(response.data);
    };
    fetchData();
  }, []);
  return (
    <div>
      {data.map((user) => (
        <div key={user.id}>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
          <p>{user.phone}</p>
        </div>
      ))}
    </div>
  );
};
export default FetchApiComponent;