import { useState, useEffect } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import FilterBar from './components/FilterBar';
import { fetchTodos, createTodo, updateTodo, deleteTodo } from './services/api';

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingTodo, setEditingTodo] = useState(null);
  const [filters, setFilters] = useState({});
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    loadTodos();
  }, [filters]);

  const loadTodos = async () => {
    try {
      setLoading(true);
      const data = await fetchTodos(filters);
      setTodos(data);

      // Extract unique categories
      const uniqueCategories = [
        ...new Set(data.map((todo) => todo.category).filter(Boolean)),
      ];
      setCategories(uniqueCategories);
    } catch (error) {
      console.error('Failed to load todos:', error);
      alert('Failed to load todos. Please check your server connection.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTodo = async (todoData) => {
    try {
      await createTodo(todoData);
      loadTodos();
    } catch (error) {
      alert('Failed to create todo');
    }
  };

  const handleUpdateTodo = async (todoData) => {
    try {
      await updateTodo(editingTodo.id, todoData);
      setEditingTodo(null);
      loadTodos();
    } catch (error) {
      alert('Failed to update todo');
    }
  };

  const handleToggleTodo = async (id, completed) => {
    try {
      await updateTodo(id, { completed });
      loadTodos();
    } catch (error) {
      alert('Failed to update todo');
    }
  };

  const handleDeleteTodo = async (id) => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      try {
        await deleteTodo(id);
        loadTodos();
      } catch (error) {
        alert('Failed to delete todo');
      }
    }
  };

  const handleEditTodo = (todo) => {
    setEditingTodo(todo);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingTodo(null);
  };

  const handleFilterChange = (key, value) => {
    if (key === 'reset') {
      setFilters({});
    } else {
      setFilters((prev) => ({
        ...prev,
        [key]: value,
      }));
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Todo List</h1>
      </header>

      <main className="app-main">
        <section className="form-section">
          <h2>{editingTodo ? 'Edit Todo' : 'Add New Todo'}</h2>
          <TodoForm
            onSubmit={editingTodo ? handleUpdateTodo : handleCreateTodo}
            initialData={editingTodo}
          />
          {editingTodo && (
            <button onClick={handleCancelEdit} className="btn btn-secondary">
              Cancel Edit
            </button>
          )}
        </section>

        <section className="list-section">
          <div className="list-header">
            <h2>My Todos ({todos.length})</h2>
          </div>

          <FilterBar
            filters={filters}
            onFilterChange={handleFilterChange}
            categories={categories}
          />

          <TodoList
            todos={todos}
            onToggle={handleToggleTodo}
            onDelete={handleDeleteTodo}
            onEdit={handleEditTodo}
            loading={loading}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
