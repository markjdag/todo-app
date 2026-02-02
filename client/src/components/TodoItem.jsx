const TodoItem = ({ todo, onToggle, onDelete, onEdit }) => {
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const isOverdue = (dueDate) => {
    if (!dueDate) return false;
    return new Date(dueDate) < new Date() && !todo.completed;
  };

  const getPriorityClass = (priority) => {
    return `priority-${priority}`;
  };

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''} ${isOverdue(todo.due_date) ? 'overdue' : ''}`}>
      <div className="todo-header">
        <div className="todo-check">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => onToggle(todo.id, !todo.completed)}
          />
          <h3>{todo.title}</h3>
        </div>
        <div className="todo-actions">
          <button onClick={() => onEdit(todo)} className="btn-edit">
            Edit
          </button>
          <button onClick={() => onDelete(todo.id)} className="btn-delete">
            Delete
          </button>
        </div>
      </div>

      {todo.description && (
        <p className="todo-description">{todo.description}</p>
      )}

      <div className="todo-meta">
        {todo.priority && (
          <span className={`badge ${getPriorityClass(todo.priority)}`}>
            {todo.priority}
          </span>
        )}
        {todo.category && (
          <span className="badge category">{todo.category}</span>
        )}
        {todo.tags && todo.tags.length > 0 && (
          <div className="tags">
            {todo.tags.map((tag, index) => (
              <span key={index} className="tag">
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {todo.due_date && (
        <div className="todo-due-date">
          <span className={isOverdue(todo.due_date) ? 'overdue-text' : ''}>
            Due: {formatDate(todo.due_date)}
          </span>
        </div>
      )}
    </div>
  );
};

export default TodoItem;
