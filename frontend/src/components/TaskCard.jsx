// src/components/TaskCard.jsx
// Purpose: Displays a single task. Receives data + callback functions via props
// (this component itself has no idea HOW delete/update works — good separation).

const TaskCard = ({ task, onToggleComplete, onEdit, onDelete }) => {
  const priorityClass = `priority-${task.priority.toLowerCase()}`;

  return (
    <div className={`task-card ${task.completed ? 'task-completed' : ''}`}>
      <div className="task-card-header">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleComplete(task)}
        />
        <h3>{task.title}</h3>
        <span className={`priority-badge ${priorityClass}`}>{task.priority}</span>
      </div>

      {task.description && <p className="task-description">{task.description}</p>}

      <div className="task-card-footer">
        {task.dueDate && (
          <span className="task-due-date">
            Due: {new Date(task.dueDate).toLocaleDateString()}
          </span>
        )}
        <div className="task-card-actions">
          <button className="btn btn-small" onClick={() => onEdit(task)}>
            Edit
          </button>
          <button className="btn btn-small btn-danger" onClick={() => onDelete(task._id)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
