import React, { useState } from "react";
import "./header.scss"
import { Button, Form, ListGroup } from "react-bootstrap";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export default function Header() {
    const [todos, setTodos] = useState<Todo[]>([
      { id: 1, text: "Code a todo list", completed: true },
      { id: 2, text: "Learn React Typescript", completed: false },
    ]);
    const [newTodo, setNewTodo] = useState("");
    const [moveDoneToEnd, setMoveDoneToEnd] = useState(false);

    const addTodo = () => {
      if (!newTodo.trim()) return;
      const updatedTodos = [
        ...todos,
        { id: Date.now(), text: newTodo, completed: false },
      ];
      setTodos(updatedTodos);
      setNewTodo("");
    };

    const toggleTodo = (id: number) => {
      const updatedTodos = todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      );
      setTodos(updatedTodos);
    };

    const displayedTodos = moveDoneToEnd
      ? [...todos.filter((t) => !t.completed), ...todos.filter((t) => t.completed)]
      : todos;
  return (
    <div>
      <div className="todo-container">
      <div className="todo-card">
        <h2 className="todo-title">Todo List</h2>
        <p className="todo-subtitle">Get things done, one item at a time</p>

        <ListGroup variant="flush" className="todo-list">
          {displayedTodos.map((todo) => (
            <ListGroup.Item
              key={todo.id}
              className={`todo-item ${todo.completed ? "completed" : ""}`}
            >
              <Form.Check
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                label={todo.text}
              />
            </ListGroup.Item>
          ))}
        </ListGroup>

        <div className="todo-toggle">
          <Form.Check
            type="switch"
            id="move-done"
            label="Move done items at the end?"
            checked={moveDoneToEnd}
            onChange={() => setMoveDoneToEnd(!moveDoneToEnd)}
          />
        </div>

        <div className="todo-input">
          <Form.Control
            type="text"
            placeholder="Add to the todo list"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
          />
          <Button variant="light" onClick={addTodo}>
            ADD ITEM
          </Button>
        </div>
      </div>
    </div>
    </div>
  )
}
