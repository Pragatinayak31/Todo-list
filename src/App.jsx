import React, { useState } from "react";
import Input from "./Components/Input";
import Todo from "./Components/Todo";

const App = () => {
   let [Todos , setTodos] = useState([])
  return (
    <div className="flex justify-center items-center flex-col w-screen h-screen bg-black">
      <Input todos={Todos} setTodos = {setTodos}/>
      <Todo todos={Todos}/>
    </div>
  );
};

export default App;
