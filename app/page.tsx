'use client';
import { useState } from 'react';
import styles from './page.module.css';
import { ITodo } from './todos';


export default function TodosPage() {
  const [todos, setTodos] = useState<ITodo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1 className={styles.title}>Todo App</h1>

        <input
          type="text"
          placeholder="Search todos..."
          className={styles.input}
        />
        
        <form className={styles.form}>
          <input
            type="text"
            placeholder="Add a new todo..."
            className={styles.input}
            disabled={loading}
          />
          <button 
            type="submit" 
            disabled={loading}
            className={styles.button}
          >
            {loading ? 'Adding...' : 'Add Todo'}
          </button>
        </form>

        {error && (
          <div className={styles.error}>
            Error: {error}
          </div>
        )}

        {loading && !error && (
          <div className={styles.loading}>Loading...</div>
        )}


        <div className={styles.todosContainer}>
          {todos.length === 0 && !loading ? (
            <p className={styles.emptyState}>
              No todos yet. Add one above!
            </p>
          ) : (
            <ul className={styles.todosList}>
              {todos.map((todo) => (
                <li key={todo.id} className={styles.todoItem}>
                  <span className={todo.completed ? styles.completed : ''}>
                    {todo.text}
                  </span>
                  <small className={styles.timestamp}>
                    {new Date(todo.createdAt).toLocaleDateString()}
                  </small>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
    </div>
  );
}