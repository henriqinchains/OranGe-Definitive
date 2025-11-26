import { useState, useEffect } from "react";
import { setAuthToken } from "./Services/APIService.js";
import TodoAdd from "./components/TodoAdd.jsx";
import Search from "./components/Search.jsx";
import Filter from "./components/Filter.jsx";
import Todo from "./components/Todo.jsx";
import "./Tasks.css";
import RainBackground from "./components/RainBackground";

export default function Tasks({ onLogout } = {}) {
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn React", category: "Trabalho", completed: false },
    { id: 2, text: "Build a ToDo App", category: "Pessoal", completed: false },
    { id: 3, text: "Master JavaScript", category: "Estudos", completed: false },
  ]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("None");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      window.location.hash = "#/";
    } else {
      //garantir que o token seja aplicado no serviço API
      setAuthToken(token);
    }
  }, []);

  const addTodo = (text, category) => {
    const newTodos = [
      ...todos,
      {
        id: Math.floor(Math.random() * 10000),
        text,
        category,
        completed: false,
      },
    ];
    setTodos(newTodos);
  };

  const removeTodo = (id) => {
    const newTodos = [...todos];
    const filteredTodos = newTodos.filter((todo) => todo.id !== id);
    setTodos(filteredTodos);
  };

  const completeTodo = (id) => {
    const newTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(newTodos);
  };

  const editTodo = (id) => {
    const newText = prompt("Digite o novo texto da tarefa:");

    if (!newText) return;

    setTodos(
      todos.map((todo) => (todo.id === id ? { ...todo, text: newText } : todo))
    );
  };

  const handleLogout = () => {
    setAuthToken(null);
    if (typeof onLogout === "function") onLogout();
    window.location.hash = "#/";
  };

  return (
    <div className="tasks-page">
      <RainBackground />
      <div id="app" className="app">
        <h1 id="txtGerenciador">Gerenciador de Tarefas</h1>

        <div className="top-bar">
          <div className="left-controls">
            <Search search={search} setSearch={setSearch} />
          </div>
          <div className="right-controls"></div>
        </div>

        <Filter filter={filter} setFilter={setFilter} setSort={setSort} />
        <div className="todo-list">
          {todos
            .filter((todo) => {
              if (filter === "all") return true;
              if (filter === "completed") return todo.completed;
              if (filter === "incomplete") return !todo.completed;
              return true;
            })
            .filter((todo) =>
              todo.text.toLowerCase().includes(search.toLowerCase())
            )
            .sort((a, b) => {
              if (sort === "asc") return a.text.localeCompare(b.text);
              if (sort === "desc") return b.text.localeCompare(a.text);
              return 0;
            })
            .map((todo) => (
              <Todo
                key={todo.id}
                todo={todo}
                removeTodo={removeTodo}
                completeTodo={completeTodo}
                editTodo={editTodo}
              />
            ))}
        </div>
        <TodoAdd addTodo={addTodo} onLogout={handleLogout} />
      </div>
    </div>
  );
}
