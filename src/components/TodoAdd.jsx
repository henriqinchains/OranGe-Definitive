import { useState } from "react";

const TodoAdd = ({ addTodo, onLogout }) => {
  const [value, setValue] = useState("");
  const [category, setCategory] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value || !category) return;
    addTodo(value, category);
    setValue("");
    setCategory("");
  };

  const handleLogout = () => {
    if (typeof onLogout === "function") onLogout();
  };

  return (
    <div className="todo-add">
      <h2>Adicionar Nova Tarefa</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Digite o título"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="" disabled>
            Selecione a categoria
          </option>
          <option value="Trabalho">Trabalho</option>
          <option value="Pessoal">Pessoal</option>
          <option value="Estudos">Estudos</option>
        </select>

        <div className="button-container">
          <button type="submit" className="buttonAdd">
            Adicionar
          </button>
          <button className="buttonExit" onClick={handleLogout}>
            Sair
          </button>
        </div>
      </form>
    </div>
  );
};

export default TodoAdd;
