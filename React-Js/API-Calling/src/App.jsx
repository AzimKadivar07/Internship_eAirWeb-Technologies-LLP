import React from 'react'
import axios from 'axios';
import { useState } from 'react';
const App = () => {
   // API Calling With Fetch 

  // const getData = async () => {
  //   const response = await fetch('https://jsonplaceholder.typicode.com/users');
  //   console.log(response);

  //    const data = await response.json();
  //    console.log(data);

  // API Calling With Axios 
 const [data, setdata] = useState([])
  const getData = async () => {
    const response =  await axios.get('https://jsonplaceholder.typicode.com/users')
    setdata(response.data)
  }
  return (
    <div>
      <button onClick={getData}>Get Data</button>
        {data.map(function(elem){
       return <h3 key={elem.id}>Hello {elem.name}</h3>
        })}
    </div>
  )
}
export default App