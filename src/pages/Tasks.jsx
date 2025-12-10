import { useState, useEffect } from "react";
import {
  setAuthToken,
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../Services/APIService.js";
import TodoAdd from "../components/TodoAdd.jsx";
import Search from "../components/Search.jsx";
import Filter from "../components/Filter.jsx";
import Todo from "../components/Todo.jsx";
import "./Tasks.css";
import RainBackground from "../components/RainBackground";

export default function Tasks({ onLogout } = {}) {
  const [todos, setTodos] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("None");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      window.location.hash = "#/";
    } else {
      //garantir que o token seja aplicado no serviço API
      setAuthToken(token);
      loadTasks();
    }
  }, []);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const response = await getTasks();
      // Mapear os dados da API para o formato usado no componente
      const tasksFromAPI = response.data.map((task) => ({
        id: task.id,
        text: task.title,
        category: task.category || "Pessoal",
        completed: task.completed,
      }));
      setTodos(tasksFromAPI);
    } catch (error) {
      console.error("Erro ao carregar tarefas:", error);
      if (error.response?.status === 401) {
        handleLogout();
      }
    } finally {
      setLoading(false);
    }
  };

  const addTodo = async (text, category) => {
    try {
      const response = await createTask({
        title: text,
        description: "",
        category: category,
      });
      const newTask = {
        id: response.data.id,
        text: response.data.title,
        category: response.data.category,
        completed: response.data.completed,
      };
      setTodos([...todos, newTask]);
    } catch (error) {
      console.error("Erro ao adicionar tarefa:", error);
      alert("Erro ao adicionar tarefa");
    }
  };

  const removeTodo = async (id) => {
    try {
      await deleteTask(id);
      const filteredTodos = todos.filter((todo) => todo.id !== id);
      setTodos(filteredTodos);
    } catch (error) {
      console.error("Erro ao remover tarefa:", error);
      alert("Erro ao remover tarefa");
    }
  };

  const completeTodo = async (id) => {
    try {
      const todo = todos.find((t) => t.id === id);
      await updateTask(id, { completed: !todo.completed });
      const newTodos = todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      );
      setTodos(newTodos);
    } catch (error) {
      console.error("Erro ao completar tarefa:", error);
      alert("Erro ao completar tarefa");
    }
  };

  const editTodo = async (id) => {
    const newText = prompt("Digite o novo texto da tarefa:");

    if (!newText) return;

    try {
      await updateTask(id, { title: newText });
      setTodos(
        todos.map((todo) =>
          todo.id === id ? { ...todo, text: newText } : todo
        )
      );
    } catch (error) {
      console.error("Erro ao editar tarefa:", error);
      alert("Erro ao editar tarefa");
    }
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
        {loading ? (
          <div className="loading">Carregando tarefas...</div>
        ) : (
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
        )}
        <TodoAdd addTodo={addTodo} onLogout={handleLogout} />
      </div>
    </div>
  );
}
