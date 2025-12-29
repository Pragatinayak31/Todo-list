import React from "react";

const Todo = ({todos}) => {
  return (
    <div className="w-full h-100 max-w-md mx-auto mt-6 bg-[#1e293b] p-6 rounded-lg shadow-lg">
      <h2 className="text-xl font-semibold text-white mb-3">Your Tasks</h2>
      <ul className="mt-4">
        {todos.map((e,i)=>{
          return   <li key={i} className=" text-white px-3 py-2 rounded-lg hover:bg-blue-900 ">{e}</li>
        })}
      </ul>
    </div>
  );
};

export default Todo; 

