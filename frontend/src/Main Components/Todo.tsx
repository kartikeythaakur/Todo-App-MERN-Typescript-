import React, { useState, useEffect, useRef } from "react";
import { toast } from "sonner";
import axios from "axios";
import TodoList from "./TodoList";

export interface ITodo {
  _id: string;
  desc: string;
  isCompleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ICreateTodo {
  desc: string;
}

export interface IUpdateTodo {
  desc?: string;
  isCompleted?: boolean;
}

export interface IApiResponse<T> {
  success: boolean;
  data?: T;
  message: string;
  error?: string;
}

const Todo = () => {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState<ITodo[]>([]);
  const [editing_id, setEditing_id] = useState<string>("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  console.log(todos);

  //Input Change function
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log(e.target.value);
    setInput(e.target.value);
  };

  // Add Todo
  const addTodo = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim())
      return toast.warning("Please enter a todo first", {
        position: "top-center",
      });

    //Update Todo
    if (editing_id) {
      try {
        const updatedTodo: IUpdateTodo = { desc: input };
        console.log(`updatedTodo: ` + updatedTodo);
        const res = await axios.put<IApiResponse<ITodo>>(
          `http://localhost:5000/api/todos/${editing_id}`,
          updatedTodo,
        );
        if (!res.data.success)
          return toast.error(res.data.message, { position: "top-right" });
        toast.success(res.data.message, { position: "top-right" });
        setEditing_id("");
        setInput("");
        getTodos();
      } catch (err) {
        console.log(err);
      }
    }
    //Add new todo
    else {
      try {
        const newTodo: ICreateTodo = { desc: input };
        const res = await axios.post<IApiResponse<ITodo>>(
          `http://localhost:5000/api/todos`,
          newTodo,
        );
        if (res.data.success === false)
          return toast.error(res.data.message, { position: "top-right" });
        console.log(res.data);
        toast.success(res.data.message, { position: "top-right" });
        getTodos();
        setInput("");
      } catch (error) {
        console.log(error);
        toast.error("Something went wrong", { position: "top-right" });
      }
    }
  };

  //Get All Todos
  const getTodos = async () => {
    try {
      const res = await axios.get<IApiResponse<ITodo[]>>(
        "http://localhost:5000/api/todos",
      );
      if (res.data.success == false)
        return toast.error(res.data.message, { position: "top-right" });
      if (!res.data.data)
        return toast.error(res.data.message, { position: "top-right" });
      setTodos(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  //Complete Todo
  const toggleTodo = async (_id: string) => {
    try {
      const toggle: IUpdateTodo = { isCompleted: true };
      const res = await axios.put<IApiResponse<ITodo>>(
        `http://localhost:5000/api/todos/${_id}`,
        toggle,
      );
      if (!res.data.success)
        return toast.error(res.data.message, { position: "top-right" });
      toast.success(res.data.message, { position: "top-right" });
      getTodos();
    } catch (error) {
      console.error(error);
    }
    toast.success("Todo completed", { position: "top-right" });
  };

  // Delete Todo
  const deleteTodo = async (_id: string) => {
    try {
      const res = await axios.delete<IApiResponse<ITodo>>(
        `http://localhost:5000/api/todos/${_id}`,
      );
      if (!res.data.success)
        return toast.error(res.data.message, { position: "top-right" });
      setTodos((prevTodos) => prevTodos.filter((todo) => todo._id !== _id));
      toast.success(res.data.message, { position: "top-right" });
    } catch (error) {
      console.error(error);
    }
  };

  // Edit Function
  const editTodo = async (_id: string, desc: string) => {
    setEditing_id(_id);
    setInput(desc);
    inputRef?.current?.focus();
  };

  useEffect(() => {
    getTodos();
  }, []);

  return (
    <>
      <div className="min-h-screen flex flex-col items-center justify-center  bg-gray-300">
        <h1 className="text-3xl font-bold mb-6">Todofy</h1>

        <form
          className="bg-white p-6 rounded-lg shadow-md flex flex-col gap-4 w-100"
          onSubmit={addTodo}
        >
          <input
            type="text"
            placeholder="Enter your todo"
            name="todoinput"
            value={input}
            ref={inputRef}
            onChange={handleChange}
            className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-1 focus:ring-black"
          />

          <button className="bg-black text-white p-2 rounded hover:bg-gray-800 transition">
            Add Todo
          </button>
        </form>

        <TodoList
          todos={todos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />
      </div>
    </>
  );
};

export default Todo;

// import { useRef, useState } from "react";
// import { toast } from "sonner";
// import TodoList from "./TodoList";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// export interface ITodo {
//   desc: string;
//   _id: number;
//   isCompleted: boolean;
// }

// const Todo = () => {
//   const [input, setInput] = useState("");
//   const [todos, setTodos] = useState<ITodo[]>([]);
//   const [editing_id, setEditing_id] = useState<number | null>(null);
//   const inputRef = useRef<HTMLInputElement | null>(null);

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setInput(e.target.value);
//   };

//   const addTodo = (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     if (!input.trim()) return;

//     if (editing_id !== null) {
//       setTodos((prev) =>
//         prev.map((todo) =>
//           todo._id === editing_id ? { ...todo, desc: input } : todo
//         )
//       );
//       toast.success("Todo updated");
//       setEditing_id(null);
//     } else {
//       setTodos((prev) => [
//         ...prev,
//         { _id: Date.now(), desc: input, isCompleted: false },
//       ]);
//       toast.success("Todo added");
//     }

//     setInput("");
//   };

//   const toggleTodo = (_id: number) => {
//     setTodos((prev) =>
//       prev.map((todo) =>
//         todo._id === _id
//           ? { ...todo, isCompleted: !todo.isCompleted }
//           : todo
//       )
//     );
//   };

//   const deleteTodo = (_id: number) => {
//     setTodos((prev) => prev.filter((todo) => todo._id !== _id));
//     toast.success("Todo deleted");
//   };

//   const editTodo = (_id: number, desc: string) => {
//     setInput(desc);
//     setEditing_id(_id);
//     inputRef.current?.focus();
//   };

//   return (
//     <div className="min-h-screen bg-muted flex items-center justify-center p-4">
//       <Card className="w-full max-w-md">
//         <CardHeader>
//           <CardTitle className="text-center text-2xl">
//             Todofy
//           </CardTitle>
//         </CardHeader>

//         <CardContent>
//           <form onSubmit={addTodo} className="flex gap-2">
//             <Input
//               ref={inputRef}
//               value={input}
//               onChange={handleChange}
//               placeholder="Enter your todo"
//             />
//             <Button type="submit">
//               {editing_id ? "Update" : "Add"}
//             </Button>
//           </form>

//           <TodoList
//             todos={todos}
//             onToggle={toggleTodo}
//             onDelete={deleteTodo}
//             onEdit={editTodo}
//           />
//         </CardContent>
//       </Card>
//     </div>
//   );
// };

// export default Todo;
