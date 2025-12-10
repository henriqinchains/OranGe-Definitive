import { useEffect, useState } from "react";
import { loginRequest, setAuthToken } from "../Services/APIService.js";
import Tasks from "./Tasks.jsx";
import "./Login.css";
import RainBackground from "../components/RainBackground";

export default function Login() {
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
        err.response?.data?.message ||
          "Falha no login. Verifique usuário/senha."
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
    <div className="page">
      <RainBackground />
      <div id="login-container" className="login-container">
        <div id="login-panel" className="login-panel">
          <div className="logo">
            <img src="src\images\OrangeLogo.png" alt="OranGe logo" />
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
    </div>
  );
}
