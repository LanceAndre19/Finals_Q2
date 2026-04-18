import React from 'react';
import AddTodoForm from '../components/todo/AddTodoForm';
import TodoList from '../components/todo/TodoList';
import { useTodos } from '../context/TodoContext';

const TodoPage: React.FC = () => {
  const { todos } = useTodos();
  const activeCount = todos.filter(t => !t.completed).length;

  return (
    <div className="page todo-page">
      <header className="page-header">
        <h1>My Todos</h1>
        <p>You have {activeCount} active tasks remaining.</p>
      </header>
      
      <section className="add-todo-section">
        <AddTodoForm />
      </section>

      <section className="todo-list-section">
        <TodoList />
      </section>
    </div>
  );
};

export default TodoPage;
