import React from "react";

localStorage.setItem("user", "Azim");
localStorage.setItem("age", 21);

localStorage.removeItem("age");

let user1 = localStorage.getItem("user");
let user2 = localStorage.getItem("age");

console.log(user1, user2);

// storing object in localStorage
const user = {
  userName: "Kadivar",
  age: 21,
  dob: "04-03-2004",
};

console.log(user);

localStorage.setItem("user", JSON.stringify(user));

// Getting string from localStorage
const newuser = localStorage.getItem("user");

console.log(newuser);
console.log(typeof newuser);

// Converting string back into object
const olduser = JSON.parse(newuser);

console.log(olduser);
console.log(typeof olduser);

const App = () => {
  return (
    <div>
      <h1>Local Storage</h1>
    </div>
  );
};

export default App;
