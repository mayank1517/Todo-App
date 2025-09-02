import { Routes, Route } from "react-router-dom";
import Login from "./Login";
import Register from "./Register";
import Home from "./Home";
import NotFoundPage from "./NotFoundPage";
import UpdateTodo from "./UpdateTodo";
function App() {
  const token = localStorage.getItem("jwt");
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<NotFoundPage />} />
        <Route path="/update" element={<UpdateTodo />} />
      </Routes>
    </div>
  );
}

export default App;
