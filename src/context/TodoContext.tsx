import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { Todo } from '../types/todo';
import client from '../api/client';

interface TodoContextType {
  todos: Todo[];
  isLoading: boolean;
  isTampered: boolean;
  fetchTodos: () => Promise<void>;
  addTodo: (title: string) => Promise<void>;
  updateTodo: (id: string, title: string, completed: boolean) => Promise<void>;
  deleteTodo: (id: string) => Promise<void>;
  verifyIntegrity: () => Promise<void>;
}

const TodoContext = createContext<TodoContextType | undefined>(undefined);

export const TodoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isTampered, setIsTampered] = useState(false);

  const fetchTodos = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await client.get<Todo[]>('/todos');
      setTodos(response.data);
      await verifyIntegrity();
    } catch (error) {
      console.error('Failed to fetch todos', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const verifyIntegrity = async () => {
    try {
      const response = await client.get<boolean>('/todos/verify');
      setIsTampered(!response.data);
    } catch (error) {
      console.error('Integrity check failed', error);
    }
  };

  const addTodo = async (title: string) => {
    try {
      const response = await client.post<Todo>('/todos', { title });
      // Maintain immutability
      setTodos((prev) => [...prev, response.data]);
      await verifyIntegrity();
    } catch (error: any) {
      alert(error.response?.data || 'Failed to add todo');
    }
  };

  const updateTodo = async (id: string, title: string, completed: boolean) => {
    try {
      const response = await client.put<Todo>(`/todos/${id}`, { id, title, completed });
      
      // Bug fix requirement: Use map instead of filter for update
      // Bug fix requirement: Correct filter/update logic (Replace title comparison with id comparison)
      setTodos((prev) => prev.map((t) => (t.id === id ? response.data : t)));
      
      await verifyIntegrity();

      // Advanced: Auto-delete completed todos after 15 seconds
      if (completed) {
        setTimeout(() => {
          deleteTodo(id);
        }, 15000);
      }
    } catch (error) {
      console.error('Failed to update todo', error);
    }
  };

  const deleteTodo = async (id: string) => {
    try {
      await client.delete(`/todos/${id}`);
      // Maintain immutability
      setTodos((prev) => prev.filter((t) => t.id !== id));
      await verifyIntegrity();
    } catch (error) {
      console.error('Failed to delete todo', error);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  return (
    <TodoContext.Provider
      value={{
        todos,
        isLoading,
        isTampered,
        fetchTodos,
        addTodo,
        updateTodo,
        deleteTodo,
        verifyIntegrity,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
};

export const useTodos = () => {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error('useTodos must be used within a TodoProvider');
  }
  return context;
};
