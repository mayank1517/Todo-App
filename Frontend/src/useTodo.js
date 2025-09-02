import { useEffect, useState } from "react";
const useTodo = () => {
  const [fetchtodos, setTodos] = useState([]);
  const [todoloading, setTodoLoading] = useState(false);
  const [errors, setErrors] = useState([]);
  const fetchTodos = async () => {
    try {
      setTodoLoading(true);
      const response = await axios.get("http://localhost:3000/todos/todos", {
        withCredentials: true,
      });
      console.log(response?.data?.data);
      setTodoLoading(false);
      setTodos(response?.data?.data);
    } catch (error) {
      setErrors(error.response?.data?.message || "Error fetching todos");
    } finally {
      setTodoLoading(false);
    }
  };
  useEffect(() => {
    fetchTodos();
  }, []);
  return { fetchtodos, todoloading, errors };
};
export default useTodo;
