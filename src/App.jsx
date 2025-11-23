import "./App.css";
import { useEffect, useState } from "react";
import { loginRequest, setAuthToken } from "./Services/APIService.js";
import Tasks from "./Tasks.jsx";

export default function App() {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [route, setRoute] = useState(window.location.hash || "#/" );

  useEffect(() => {
    function onHash() {
      setRoute(window.location.hash || "#/" );
    }
    window.addEventListener("hashchange", onHash);

    const token = localStorage.getItem("token");
    if (token && window.location.hash !== "#/tasks") {
      window.location.hash = "#/tasks";
      setRoute("#/tasks");
    }

    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await loginRequest(usuario, senha);
      const { token } = res.data ?? {};
      if (!token) throw new Error("Token não recebido do servidor");

      setAuthToken(token);
      setUsuario("");
      setSenha("");
      window.location.hash = "#/tasks";
      setRoute("#/tasks");
    } catch (err) {
      console.error("Falha no login:", err.response?.data || err.message);
      setError(err.response?.data?.message || "Falha no login. Verifique usuário/senha.");
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    setAuthToken(null);
    window.location.hash = "#/";
    setRoute("#/" );
  }

  if (route === "#/tasks") {
    return <Tasks onLogout={handleLogout} />;
  }

  return (
    <div className="login-container">
      <div className="login-panel">
        <div className="logo">
          <img src="/images/OrangeLogo.png" alt="OranGe logo" />
          <h1>OranGe</h1>
        </div>
        <h2>Bem-vindo!</h2>

        <form onSubmit={handleSubmit}>
          <label htmlFor="usuario">Usuário</label>
          <input
            type="text"
            id="usuario"
            name="usuario"
            placeholder="Digite seu usuário"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            required
          />

          <label htmlFor="senha">Senha</label>
          <div className="password-field">
            <input
              type="password"
              id="senha"
              name="senha"
              placeholder="Digite sua senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Entrando..." : "Entrar"}
          </button>

          {error && <p className="error">{error}</p>}
        </form>
      </div>
    </div>
  );
}
import "./App.css";
import { useEffect, useState } from "react";
import { loginRequest, setAuthToken } from "./Services/APIService.js";
import Tasks from "./Tasks.jsx";

export default function App() {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [route, setRoute] = useState(window.location.hash || "#/" );

  useEffect(() => {
    function onHash() {
      setRoute(window.location.hash || "#/" );
    }
    window.addEventListener("hashchange", onHash);

    const token = localStorage.getItem("token");
    if (token && window.location.hash !== "#/tasks") {
      window.location.hash = "#/tasks";
      setRoute("#/tasks");
    }

    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await loginRequest(usuario, senha);
      const { token } = res.data ?? {};
      if (!token) throw new Error("Token não recebido do servidor");

      setAuthToken(token);
      setUsuario("");
      setSenha("");
      window.location.hash = "#/tasks";
      setRoute("#/tasks");
    } catch (err) {
      console.error("Falha no login:", err.response?.data || err.message);
      setError(err.response?.data?.message || "Falha no login. Verifique usuário/senha.");
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    setAuthToken(null);
    window.location.hash = "#/";
    setRoute("#/" );
  }

  if (route === "#/tasks") {
    return <Tasks onLogout={handleLogout} />;
  }

  return (
    <div className="login-container">
      <div className="login-panel">
        <div className="logo">
          <img src="/images/OrangeLogo.png" alt="OranGe logo" />
          <h1>OranGe</h1>
        </div>
        <h2>Bem-vindo!</h2>

        <form onSubmit={handleSubmit}>
          <label htmlFor="usuario">Usuário</label>
          <input
            type="text"
            id="usuario"
            name="usuario"
            placeholder="Digite seu usuário"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            required
          />

          <label htmlFor="senha">Senha</label>
          <div className="password-field">
            <input
              type="password"
              id="senha"
              name="senha"
              placeholder="Digite sua senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Entrando..." : "Entrar"}
          </button>

          {error && <p className="error">{error}</p>}
        </form>
      </div>
    </div>
  );
}
import "./App.css";
import { useEffect, useState } from "react";
import { loginRequest, setAuthToken } from "./Services/APIService.js";
import Tasks from "./Tasks.jsx";

export default function App() {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [route, setRoute] = useState(window.location.hash || "#/" );

  useEffect(() => {
    function onHash() {
      setRoute(window.location.hash || "#/" );
    }
    window.addEventListener("hashchange", onHash);

    const token = localStorage.getItem("token");
    if (token && window.location.hash !== "#/tasks") {
      window.location.hash = "#/tasks";
      setRoute("#/tasks");
    }

    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await loginRequest(usuario, senha);
      const { token } = res.data ?? {};
      if (!token) throw new Error("Token não recebido do servidor");

      setAuthToken(token);
      setUsuario("");
      setSenha("");
      window.location.hash = "#/tasks";
      setRoute("#/tasks");
    } catch (err) {
      console.error("Falha no login:", err.response?.data || err.message);
      setError(err.response?.data?.message || "Falha no login. Verifique usuário/senha.");
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    setAuthToken(null);
    window.location.hash = "#/";
    setRoute("#/" );
  }

  if (route === "#/tasks") {
    return <Tasks onLogout={handleLogout} />;
  }

  return (
    <div className="login-container">
      <div className="login-panel">
        <div className="logo">
          <img src="/images/OrangeLogo.png" alt="OranGe logo" />
          <h1>OranGe</h1>
        </div>
        <h2>Bem-vindo!</h2>

        <form onSubmit={handleSubmit}>
          <label htmlFor="usuario">Usuário</label>
          <input
            type="text"
            id="usuario"
            name="usuario"
            placeholder="Digite seu usuário"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            required
          />

          <label htmlFor="senha">Senha</label>
          <div className="password-field">
            <input
              type="password"
              id="senha"
              name="senha"
              placeholder="Digite sua senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Entrando..." : "Entrar"}
          </button>

          {error && <p className="error">{error}</p>}
        </form>
      </div>
    </div>
  );
}
import "./App.css";
import { useEffect, useState } from "react";
import { loginRequest, setAuthToken } from "./Services/APIService.js";
import Tasks from "./Tasks.jsx";

export default function App() {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [route, setRoute] = useState(window.location.hash || "#/" );

  useEffect(() => {
    function onHash() {
      setRoute(window.location.hash || "#/" );
    }
    window.addEventListener("hashchange", onHash);

    const token = localStorage.getItem("token");
    if (token && window.location.hash !== "#/tasks") {
      window.location.hash = "#/tasks";
      setRoute("#/tasks");
    }

    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await loginRequest(usuario, senha);
      const { token } = res.data ?? {};
      if (!token) throw new Error("Token não recebido do servidor");

      setAuthToken(token);
      setUsuario("");
      setSenha("");
      window.location.hash = "#/tasks";
      setRoute("#/tasks");
    } catch (err) {
      console.error("Falha no login:", err.response?.data || err.message);
      setError(err.response?.data?.message || "Falha no login. Verifique usuário/senha.");
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    setAuthToken(null);
    window.location.hash = "#/";
    setRoute("#/" );
  }

  if (route === "#/tasks") {
    return <Tasks onLogout={handleLogout} />;
  }

  return (
    <div className="login-container">
      <div className="login-panel">
        <div className="logo">
          <img src="/images/OrangeLogo.png" alt="OranGe logo" />
          <h1>OranGe</h1>
        </div>
        <h2>Bem-vindo!</h2>

        <form onSubmit={handleSubmit}>
          <label htmlFor="usuario">Usuário</label>
          <input
            type="text"
            id="usuario"
            name="usuario"
            placeholder="Digite seu usuário"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            required
          />

          <label htmlFor="senha">Senha</label>
          <div className="password-field">
            <input
              type="password"
              id="senha"
              name="senha"
              placeholder="Digite sua senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Entrando..." : "Entrar"}
          </button>

          {error && <p className="error">{error}</p>}
        </form>
      </div>
    </div>
  );
}
import "./App.css";
import { useEffect, useState } from "react";
import { loginRequest, setAuthToken } from "./Services/APIService.js";
import Tasks from "./Tasks.jsx";

export default function App() {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [route, setRoute] = useState(window.location.hash || "#/" );

  useEffect(() => {
    function onHash() {
      setRoute(window.location.hash || "#/" );
    }
    window.addEventListener("hashchange", onHash);

    const token = localStorage.getItem("token");
    if (token && window.location.hash !== "#/tasks") {
      window.location.hash = "#/tasks";
      setRoute("#/tasks");
    }

    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await loginRequest(usuario, senha);
      const { token } = res.data ?? {};
      if (!token) throw new Error("Token não recebido do servidor");

      setAuthToken(token);
      setUsuario("");
      setSenha("");
      window.location.hash = "#/tasks";
      setRoute("#/tasks");
    } catch (err) {
      console.error("Falha no login:", err.response?.data || err.message);
      setError(err.response?.data?.message || "Falha no login. Verifique usuário/senha.");
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    setAuthToken(null);
    window.location.hash = "#/";
    setRoute("#/" );
  }

  if (route === "#/tasks") {
    return <Tasks onLogout={handleLogout} />;
  }

  return (
    <div className="login-container">
      <div className="login-panel">
        <div className="logo">
          <img src="/images/OrangeLogo.png" alt="OranGe logo" />
          <h1>OranGe</h1>
        </div>
        <h2>Bem-vindo!</h2>

        <form onSubmit={handleSubmit}>
          <label htmlFor="usuario">Usuário</label>
          <input
            type="text"
            id="usuario"
            name="usuario"
            placeholder="Digite seu usuário"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            required
          />

          <label htmlFor="senha">Senha</label>
          <div className="password-field">
            <input
              type="password"
              id="senha"
              name="senha"
              placeholder="Digite sua senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Entrando..." : "Entrar"}
          </button>

          {error && <p className="error">{error}</p>}
        </form>
      </div>
    </div>
  );
}
import "./App.css";
import { useEffect, useState } from "react";
import { loginRequest, setAuthToken } from "./Services/APIService.js";
import Tasks from "./Tasks.jsx";

export default function App() {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [route, setRoute] = useState(window.location.hash || "#/" );

  useEffect(() => {
    function onHash() {
      setRoute(window.location.hash || "#/" );
    }
    window.addEventListener("hashchange", onHash);

    const token = localStorage.getItem("token");
    if (token && window.location.hash !== "#/tasks") {
      window.location.hash = "#/tasks";
      setRoute("#/tasks");
    }

    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await loginRequest(usuario, senha);
      const { token } = res.data ?? {};
      if (!token) throw new Error("Token não recebido do servidor");

      setAuthToken(token);
      setUsuario("");
      setSenha("");
      window.location.hash = "#/tasks";
      setRoute("#/tasks");
    } catch (err) {
      console.error("Falha no login:", err.response?.data || err.message);
      setError(err.response?.data?.message || "Falha no login. Verifique usuário/senha.");
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    setAuthToken(null);
    window.location.hash = "#/";
    setRoute("#/" );
  }

  if (route === "#/tasks") {
    return <Tasks onLogout={handleLogout} />;
  }

  return (
    <div className="login-container">
      <div className="login-panel">
        <div className="logo">
          <img src="/images/OrangeLogo.png" alt="OranGe logo" />
          <h1>OranGe</h1>
        </div>
        <h2>Bem-vindo!</h2>

        <form onSubmit={handleSubmit}>
          <label htmlFor="usuario">Usuário</label>
          <input
            type="text"
            id="usuario"
            name="usuario"
            placeholder="Digite seu usuário"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            required
          />

          <label htmlFor="senha">Senha</label>
          <div className="password-field">
            <input
              type="password"
              id="senha"
              name="senha"
              placeholder="Digite sua senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Entrando..." : "Entrar"}
          </button>

          {error && <p className="error">{error}</p>}
        </form>
      </div>
    </div>
  );
}
import "./App.css";
import { useEffect, useState } from "react";
import { loginRequest, setAuthToken } from "./Services/APIService.js";
import Tasks from "./Tasks.jsx";

export default function App() {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [route, setRoute] = useState(window.location.hash || "#/");

  useEffect(() => {
    function onHash() {
      setRoute(window.location.hash || "#/");
    }
    window.addEventListener("hashchange", onHash);

    const token = localStorage.getItem("token");
    if (token && window.location.hash !== "#/tasks") {
      window.location.hash = "#/tasks";
      setRoute("#/tasks");
    }

    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await loginRequest(usuario, senha);
      const { token } = res.data ?? {};
      if (!token) throw new Error("Token não recebido do servidor");

      setAuthToken(token);
      setUsuario("");
      setSenha("");
      window.location.hash = "#/tasks";
      setRoute("#/tasks");
    } catch (err) {
      console.error("Falha no login:", err.response?.data || err.message);
      setError(
        err.response?.data?.message || "Falha no login. Verifique usuário/senha."
      );
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    setAuthToken(null);
    window.location.hash = "#/";
    setRoute("#/");
  }

  if (route === "#/tasks") {
    return <Tasks onLogout={handleLogout} />;
  }

  return (
    <div className="login-container">
      <div className="login-panel">
        <div className="logo">
          <img src="/images/OrangeLogo.png" alt="OranGe logo" />
          <h1>OranGe</h1>
        </div>
        <h2>Bem-vindo!</h2>

        <form onSubmit={handleSubmit}>
          <label htmlFor="usuario">Usuário</label>
          <input
            type="text"
            id="usuario"
            name="usuario"
            placeholder="Digite seu usuário"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            required
          />

          <label htmlFor="senha">Senha</label>
          <div className="password-field">
            <input
              type="password"
              id="senha"
              name="senha"
              placeholder="Digite sua senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Entrando..." : "Entrar"}
          </button>

          {error && <p className="error">{error}</p>}
        </form>
      </div>
    </div>
  );
}
import "./App.css";
import { useEffect, useState } from "react";
import { loginRequest, setAuthToken } from "./Services/APIService.js";
import Tasks from "./Tasks.jsx";

export default function App() {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [route, setRoute] = useState(window.location.hash || "#/");

  useEffect(() => {
    function onHash() {
      setRoute(window.location.hash || "#/");
    }
    window.addEventListener("hashchange", onHash);

    const token = localStorage.getItem("token");
    if (token && window.location.hash !== "#/tasks") {
      window.location.hash = "#/tasks";
      setRoute("#/tasks");
    }

    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await loginRequest(usuario, senha);
      const { token } = res.data ?? {};
      if (!token) throw new Error("Token não recebido do servidor");

      setAuthToken(token);
      setUsuario("");
      setSenha("");
      window.location.hash = "#/tasks";
      setRoute("#/tasks");
    } catch (err) {
      console.error("Falha no login:", err.response?.data || err.message);
      setError(
        err.response?.data?.message || "Falha no login. Verifique usuário/senha."
      );
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    setAuthToken(null);
    window.location.hash = "#/";
    setRoute("#/");
  }

  if (route === "#/tasks") {
    return <Tasks onLogout={handleLogout} />;
  }

  return (
    <div className="login-container">
      <div className="login-panel">
        <div className="logo">
          <img src="/images/OrangeLogo.png" alt="OranGe logo" />
          <h1>OranGe</h1>
        </div>
        <h2>Bem-vindo!</h2>

        <form onSubmit={handleSubmit}>
          <label htmlFor="usuario">Usuário</label>
          <input
            type="text"
            id="usuario"
            name="usuario"
            placeholder="Digite seu usuário"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            required
          />

          <label htmlFor="senha">Senha</label>
          <div className="password-field">
            <input
              type="password"
              id="senha"
              name="senha"
              placeholder="Digite sua senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Entrando..." : "Entrar"}
          </button>

          {error && <p className="error">{error}</p>}
        </form>
      </div>
    </div>
  );
}
import "./App.css";
import { useEffect, useState } from "react";
import api, { loginRequest, setAuthToken, getTasks, createTask, updateTask, deleteTask } from "./Services/APIService.js";

export default function App() {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem("token"));
  const [tasks, setTasks] = useState([]);
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDesc, setTaskDesc] = useState("");
  const [tasksLoading, setTasksLoading] = useState(false);

  useEffect(() => {
    // Apenas para debug: listar usuários disponíveis
    async function fetchUsers() {
      try {
    import api, { loginRequest, setAuthToken } from "./Services/APIService.js";
    import Tasks from "./Tasks.jsx";
        console.log("Usuarios:", res.data);
      } catch (err) {
        console.warn(
          "Erro ao obter usuários:",
          err.response?.data || err.message
        );
      }
    }
    fetchUsers();
    // se já estiver logado, carrega tarefas
    if (loggedIn) {
      const [route, setRoute] = useState(window.location.hash || "#/");
      loadTasks();
    }
  }, []);

  async function loadTasks() {
    setTasksLoading(true);
    try {
      const res = await getTasks();
      setTasks(res.data || []);
    } catch (err) {
      console.error("Erro ao carregar tarefas:", err.response?.data || err.message);
    } finally {
      setTasksLoading(false);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await loginRequest(usuario, senha);
      const { token } = res.data ?? {};
      if (!token) throw new Error("Token não recebido do servidor");

      setAuthToken(token);
        setLoggedIn(true);
        // carrega as tarefas do usuário
        loadTasks();

      // ação pós-login (limpar forms / indicar sucesso no login)
      console.log("Login bem‑sucedido:", res.data);
      setUsuario("");
      setSenha("");
      alert("Login efetuado com sucesso");
    } catch (err) {
      console.error("Falha no login:", err.response?.data || err.message);
      setError(
        err.response?.data?.message ||
          "Falha no login. Verifique usuário/senha."
      );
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
          // ação pós-login: navegar para a página de tarefas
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

  return (
    <div className="login-container">
      <div className="login-panel">
        <div className="logo">
          <img src="/images/OrangeLogo.png" alt="OranGe logo" />
          <h1>OranGe</h1>
        </div>
        <h2>Bem-vindo!</h2>

        <form onSubmit={handleSubmit}>
          <label htmlFor="usuario">Usuário</label>
          <input
            type="text"
            id="usuario"
            name="usuario"
            placeholder="Digite seu usuário"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            required
          />

          <label htmlFor="senha">Senha</label>
          <div className="password-field">
            <input
              type="password"
              id="senha"
              name="senha"
              placeholder="Digite sua senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Entrando..." : "Entrar"}
          </button>

          {error && <p className="error">{error}</p>}
        </form>

        {loggedIn && (
          <div className="tasks-panel">
            <h3>Suas tarefas</h3>
            <form onSubmit={handleCreateTask} className="task-create">
              <input value={taskTitle} onChange={(e) => setTaskTitle(e.target.value)} placeholder="Título da tarefa" required />
              <input value={taskDesc} onChange={(e) => setTaskDesc(e.target.value)} placeholder="Descrição (opcional)" />
              <button type="submit">Adicionar</button>
            </form>

            {tasksLoading ? (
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
        )}
      </div>
    </div>
  );

