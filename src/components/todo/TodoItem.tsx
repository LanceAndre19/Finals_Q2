import React, { useState } from 'react';
import type { Todo } from '../../types/todo';
import { useTodos } from '../../context/TodoContext';
import { Trash2, Edit, CheckCircle, Circle, Link as LinkIcon } from 'lucide-react';
import EditTodoModal from './EditTodoModal';

interface TodoItemProps {
  todo: Todo;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo }) => {
  const { deleteTodo, updateTodo } = useTodos();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const toggleComplete = () => {
    updateTodo(todo.id, todo.title, !todo.completed);
  };

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-status" onClick={toggleComplete}>
        {todo.completed ? <CheckCircle className="status-icon completed" /> : <Circle className="status-icon" />}
      </div>
      <div className="todo-content">
        <span className="todo-title">{todo.title}</span>
        {todo.hash && (
          <div className="todo-hash" title={`Previous: ${todo.previousHash}`}>
            <LinkIcon size={12} /> {todo.hash.substring(0, 8)}...
          </div>
        )}
      </div>
      <div className="todo-actions">
        <button className="btn-icon edit" onClick={() => setIsEditModalOpen(true)}>
          <Edit size={18} />
        </button>
        <button className="btn-icon delete" onClick={() => deleteTodo(todo.id)}>
          <Trash2 size={18} />
        </button>
      </div>

      <EditTodoModal
        todo={todo}
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={updateTodo}
      />
    </div>
  );
};

export default TodoItem;
