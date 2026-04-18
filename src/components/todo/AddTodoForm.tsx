import React from 'react';
import { useForm } from 'react-hook-form';
import { useTodos } from '../../context/TodoContext';
import { PlusCircle } from 'lucide-react';

interface FormData {
  title: string;
}

const AddTodoForm: React.FC = () => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>();
  const { addTodo } = useTodos();

  const onSubmit = async (data: FormData) => {
    await addTodo(data.title);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="add-todo-form">
      <div className="input-group">
        <input
          {...register('title', { required: 'Title is required' })}
          placeholder="What needs to be done?"
          className={errors.title ? 'error' : ''}
        />
        <button type="submit" className="btn-primary">
          <PlusCircle size={20} /> Add
        </button>
      </div>
      {errors.title && <span className="error-message">{errors.title.message}</span>}
    </form>
  );
};

export default AddTodoForm;
