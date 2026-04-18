import React from 'react';
import { useTodos } from '../../context/TodoContext';
import TodoItem from './TodoItem';
import { Loader2 } from 'lucide-react';

const TodoList: React.FC = () => {
  const { todos, isLoading } = useTodos();

  if (isLoading) {
    return (
      <div className="todo-list-state">
        <Loader2 className="spinner" />
        <p>Syncing with chain...</p>
      </div>
    );
  }

  if (todos.length === 0) {
    return (
      <div className="todo-list-state">
        <p>No todos found. Start by adding one above!</p>
      </div>
    );
  }

  return (
    <div className="todo-list">
      {/* Bug fix requirement: Replace index key with unique id */}
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
};

export default TodoList;
