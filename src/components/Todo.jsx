import React from "react";

const Todo = ({ todo, removeTodo, completeTodo, editTodo }) => {
  return (
    <div
      className="todo"
      style={{
        textDecoration: todo.completed ? "line-through" : "none",
        backgroundColor: todo.completed ? "#d3d3d3ff" : "transparent",
      }}
    >
      <div className="content">
        <p>{todo.text}</p>
        <p className="category">({todo.category})</p>
      </div>
      <div className="buttons">
        <button className="complete" onClick={() => completeTodo(todo.id)}>
          Completar
        </button>
        <button className="remove" onClick={() => removeTodo(todo.id)}>
          Excluir
        </button>
        <button className="edit" onClick={() => editTodo(todo.id)}>
          Editar
        </button>
      </div>
    </div>
  );
};

export default Todo;
