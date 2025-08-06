import { useState, useEffect } from "react";

const User = ({ name, location }) => {
  const [Count, setCount] = useState(0);
  const [Count2, setCount2] = useState(1);

useEffect( ()=> {
  const timer = setInterval(()=>
  {console.log("this is being rendered");},1000
  )
 return () => {
  clearInterval(timer);
 }
}

)


  return (
    <div className="userCard">
      <h1>
        <button
          className="btn"
          onClick={() => {
            setCount(Count + 10);
            setCount2(Count2 + 10);
          }}
        >
          Count+:
        </button>
        <button
          className="btn-clear"
          onClick={() => {
            setCount(0);
            setCount2(0);
          }}
        >
          Clear
        </button>{" "}
        {Count}
      </h1>
      <h1>Count2: {Count2}</h1>
      <h1>Name: {name} </h1>
      <h3>Location: {location}</h3>
      <h4>Contact: @balamern</h4>
      <h4>Mobile: 7373878201</h4>
    </div>
  );
};

export default User;
