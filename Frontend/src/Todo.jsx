import { MdOutlineEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import { useState, useEffect } from "react";
import useTodo from "./useTodo";
import axios from "axios";

const Todo = () => {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState(false);
  const { fetchtodos } = useTodo();

  // const updateTodo = async (id) => {
  //   const todo = todos.find((t) => t._id === id);

  //   try {
  //     setLoading(true);
  //     const response = await axios.put(
  //       `http://localhost:3000/todos/update/${id}`,
  //       {
  //         withCredentials: true,
  //         headers: {
  //           "Content-Type": "application/json",
  //         },
  //       }
  //     );
  //     console.log(response.data);
  //     const updatedTodos = todos.map((todo) =>
  //       todo._id === id ? { ...todo, text: updatedText } : todo
  //     );
  //     setTodos(updatedTodos);
  //     setLoading(false);
  //     setErrors([]);
  //   } catch (error) {
  //     setErrors(error.response.data.message, "error updating todo");
  //     console.log(error);
  //     setLoading(false);
  //   }
  // };

  const deleteTodo = async (id) => {
    try {
      setLoading(true);
      await axios.delete(`http://localhost:3000/todos/delete/${id}`, {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      });

      setLoading(false);
    } catch (error) {
      setErrors(error.response.data.message, "error deleting todo");
      console.log(error);
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (errors.length > 0) return <div>Error: {errors}</div>;

  return (
    <div>
      {fetchtodos.length != 0 ? (
        fetchtodos?.map((todo) => (
          <div key={todo._id} className="todo">
            <input type="checkbox" name="completed" id="completed" />
            <h2>{todo.text}</h2>
            <p>
              Due:{" "}
              {new Date(todo.dueDate).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
            <p>Priority: {todo.priority}</p>
            <p>Category: {todo.category}</p>
            <button onClick={() => updateTodo(todo._id)}>
              <MdOutlineEdit color="rgb(70, 130, 169)" />
            </button>
            <button onClick={() => deleteTodo(todo._id)}>
              <MdDelete color="rgb(70, 130, 169)" />
            </button>
          </div>
        ))
      ) : (
        <p>no todos</p>
      )}
    </div>
  );
};

export default Todo;
