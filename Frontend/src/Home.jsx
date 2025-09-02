import { useState, useEffect } from "react";
import DateObject from "react-date-object";
import Todo from "./Todo";
import axios from "axios";
import useTodo from "./useTodo";

const Home = () => {
  const [todos, setTodos] = useState([]);
  const [todoPriorty, setTodoPriorty] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [catergory, setCategory] = useState("");
  const [errors, setErrors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [todo, setTodo] = useState("");
  var date = new DateObject();

  const createTodo = async () => {
    const { fetchtodos, todoloading } = useTodo();
    if (!todoloading) {
      console.log(fetchtodos);
    }
    if (!todo) {
      setErrors(["Please enter a todo title"]);
      return;
    }
    try {
      setLoading(true);
      const response = await axios.post(
        "http://localhost:3000/todos/create",
        {
          text: todo,
          dueDate,
          priority: todoPriorty.toLocaleLowerCase(),
          category: catergory.toLocaleLowerCase(),
          completed: false,
        },
        { withCredentials: true }
      );
      console.log(response.data);
      window.location.reload();
      setTodos([...todos, response?.data.data]);
      setLoading(false);
      setErrors([]);
      setTodo("");
    } catch (error) {
      setErrors(error.response.data.message, "error creating todo");
      console.log(error);
      setLoading(false);
    }
  };
  const logoutUser = async () => {
    try {
      setLoading(true);
      await axios.post("http://localhost:3000/users/logout", {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log("User logged out successfully");
      window.location.href = "/login";
    } catch (error) {
      setErrors(error.response.data.message, "error logging out");
      console.log(error);
      setLoading(false);
    }
  };

  return (
    <div className="Home">
      <div className="head">
        <h1 className="AppName">TODO App</h1>
        <h1 className="currDate">
          {` 
          
         
          ${date.month.name} ${date.weekDay.name}, ${date.year}
          
          `}
        </h1>
        <button className="logoutButton" onClick={logoutUser}>
          Logout
        </button>
      </div>
      <div className="inputsTodo">
        <input
          type="text"
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
          placeholder="Add a new todo..."
        />
        <input onChange={(e) => setDueDate(e.target.value)} type="date" />
        <select
          onChange={(e) => setTodoPriorty(e.target.value)}
          id="priorty"
          name="priorty"
        >
          <option value="Selection">Select Priorty</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
        <select
          onChange={(e) => setCategory(e.target.value)}
          id="WorkType"
          name="WorkType"
        >
          <option value="Selection">Select Category</option>
          <option value="Personal">Personal</option>
          <option value="Work">Work</option>
          <option value="Shopping">Shopping</option>
          <option value="Other">Other</option>
        </select>
        <button onClick={createTodo} disabled={loading}>
          {loading ? "Creating..." : "Create"}
        </button>
      </div>
      <div className="todoContainer">
        <Todo></Todo>
      </div>
    </div>
  );
};

export default Home;
