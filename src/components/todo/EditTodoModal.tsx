import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import type { Todo } from '../../types/todo';
import { X, Save } from 'lucide-react';

interface EditTodoModalProps {
  todo: Todo;
  isOpen: boolean;
  onClose: () => void;
  onSave: (id: string, title: string, completed: boolean) => Promise<void>;
}

interface FormData {
  title: string;
  completed: boolean;
}

const EditTodoModal: React.FC<EditTodoModalProps> = ({ todo, isOpen, onClose, onSave }) => {
  const { register, handleSubmit, reset } = useForm<FormData>({
    defaultValues: {
      title: todo.title,
      completed: todo.completed,
    },
  });

  useEffect(() => {
    reset({
      title: todo.title,
      completed: todo.completed,
    });
  }, [todo, reset]);

  if (!isOpen) return null;

  const onSubmit = async (data: FormData) => {
    await onSave(todo.id, data.title, data.completed);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3>Edit Todo</h3>
          <button onClick={onClose} className="btn-icon">
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="modal-form">
          <div className="form-group">
            <label>Title</label>
            <input {...register('title', { required: true })} />
          </div>
          <div className="form-group checkbox">
            <input type="checkbox" {...register('completed')} id="edit-completed" />
            <label htmlFor="edit-completed">Completed</label>
          </div>
          <div className="modal-actions">
            <button type="button" onClick={onClose} className="btn-secondary">Cancel</button>
            <button type="submit" className="btn-primary">
              <Save size={18} /> Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditTodoModal;
