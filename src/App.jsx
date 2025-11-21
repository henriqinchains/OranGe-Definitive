import "./App.css";

function App() {
  return (
    <div className="login-container">
      <div className="login-panel">
        <div className="logo">
          <img src="/images/OrangeLogo.png" alt="OranGe logo" />
          <h1>OranGe</h1>
        </div>
        <h2>Bem-vindo!</h2>
        <form>
          <label htmlFor="usuario">Usuário</label>
          <input
            type="text"
            id="usuario"
            name="usuario"
            placeholder="Digite seu usuário"
          />

          <label htmlFor="senha">Senha</label>
          <div className="password-field">
            <input
              type="password"
              id="senha"
              name="senha"
              placeholder="Digite sua senha"
            />
          </div>

          <button type="submit">Entrar</button>
        </form>
      </div>
    </div>
  );
}

export default App;
