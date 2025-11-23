import { useEffect, useState } from "react";
import { getTasks, createTask, updateTask, deleteTask, setAuthToken } from "./Services/APIService.js";

export default function Tasks({ onLogout } = {}) {
  const [tasks, setTasks] = useState([]);
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDesc, setTaskDesc] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // se não houver token, redireciona ao login
    const token = localStorage.getItem("token");
    if (!token) {
      window.location.hash = "#/";
      return;
    }
    loadTasks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function loadTasks() {
    setLoading(true);
    try {
      const res = await getTasks();
      setTasks(res.data || []);
    } catch (err) {
      console.error("Erro ao carregar tarefas:", err.response?.data || err.message);
      // se token inválido, redireciona para login
      if (err.response?.status === 401) {
        handleLogout();
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleCreateTask(e) {
    e.preventDefault();
    if (!taskTitle) return;
    try {
      const res = await createTask({ title: taskTitle, description: taskDesc });
      setTasks((t) => [...t, res.data]);
      setTaskTitle("");
      setTaskDesc("");
    } catch (err) {
      console.error("Erro ao criar tarefa:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Erro ao criar tarefa");
    }
  }

  async function handleToggleCompleted(task) {
    try {
      const res = await updateTask(task.id, { completed: !task.completed });
      setTasks((ts) => ts.map((t) => (t.id === task.id ? res.data : t)));
    } catch (err) {
      console.error("Erro ao atualizar tarefa:", err.response?.data || err.message);
    }
  }

  async function handleDeleteTask(taskId) {
    if (!confirm("Remover tarefa?")) return;
    try {
      await deleteTask(taskId);
      setTasks((ts) => ts.filter((t) => t.id !== taskId));
    } catch (err) {
      console.error("Erro ao remover tarefa:", err.response?.data || err.message);
    }
  }

  function handleLogout() {
    setAuthToken(null);
    if (typeof onLogout === "function") onLogout();
    window.location.hash = "#/";
  }

  return (
    <div className="tasks-page">
      <div className="tasks-panel">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2>Gerenciador de Tarefas</h2>
          <button onClick={handleLogout}>Sair</button>
        </div>

        <form onSubmit={handleCreateTask} className="task-create">
          <input value={taskTitle} onChange={(e) => setTaskTitle(e.target.value)} placeholder="Título da tarefa" required />
          <input value={taskDesc} onChange={(e) => setTaskDesc(e.target.value)} placeholder="Descrição (opcional)" />
          <button type="submit">Adicionar</button>
        </form>

        {loading ? (
          <p>Carregando tarefas...</p>
        ) : tasks.length === 0 ? (
          <p>Nenhuma tarefa encontrada.</p>
        ) : (
          <ul className="tasks-list">
            {tasks.map((t) => (
              <li key={t.id} className={t.completed ? "completed" : ""}>
                <label>
                  <input type="checkbox" checked={t.completed} onChange={() => handleToggleCompleted(t)} />
                  <strong>{t.title}</strong>
                </label>
                <p>{t.description}</p>
                <button onClick={() => handleDeleteTask(t.id)}>Remover</button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
