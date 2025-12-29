import React from "react";
import { useState } from "react";

const Input = ({todos , setTodos}) => {
    let [inpVal , setinpVal] = useState("")
  return (
    <div className="w-full max-w-md mx-auto bg-[#0f172a] p-6 rounded-lg shadow-lg">
      <h1 className="text-2xl font-bold text-center text-white mb-4">
        ADD YOUR DAILY TASK HERE...
      </h1>

      <div className="flex gap-3">
        <input value={inpVal}
         onChange={(e)=>setinpVal(e.target.value)}
          type="text"
          placeholder="Add your task"
          className="flex-1 border border-blue-400 bg-[#1e293b] text-white px-3 py-2 rounded-lg "
        />
        <div className="flex gap-2">
          <button onClick={()=>{
            setTodos([...todos, inpVal])
            setinpVal("")
          }} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            ADD
          </button>
          <button onClick={()=>{
            let newTodos = [...todos];
            newTodos.pop();
            setTodos(newTodos)
          }} className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition">
            Remove
          </button>
        </div>
      </div>
    </div>
  );
};

export default Input;   
