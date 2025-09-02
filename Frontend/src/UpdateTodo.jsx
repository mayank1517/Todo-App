import { useState } from "react";

const UpdateTodo = ({ todo }) => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState([]);
  return (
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
      <button onClick={console.log("ok")} disabled={loading}>
        {loading ? "Creating..." : "Create"}
      </button>
    </div>
  );
};

export default UpdateTodo;
