import { updateTask, deleteTask } from '../api/tasks.js';

function TaskList({ tasks, onTaskUpdated, onTaskDeleted }) {
  const activeTasks = tasks.filter(task => !task.completed);
  const completedTasks = tasks.filter(task => task.completed);

  const handleToggle = async (task) => {
    try {
      const updated = await updateTask(task.id, !task.completed);
      onTaskUpdated(updated);
    } catch (err) {
      console.error('Failed to update task:', err);
      alert('Failed to update task. Please try again.');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this task?')) return;
    try {
      await deleteTask(id);
      onTaskDeleted(id);
    } catch (err) {
      console.error('Failed to delete task:', err);
      alert('Failed to delete task. Please try again.');
    }
  };

  const TaskItem = ({ task }) => (
    <div className={`card mb-2 ${task.completed ? 'bg-light' : ''}`}>
      <div className="card-body d-flex align-items-center py-2">
        <input
          type="checkbox"
          className="form-check-input me-3"
          style={{ width: '20px', height: '20px' }}
          checked={task.completed}
          onChange={() => handleToggle(task)}
        />
        <div className="flex-grow-1">
          <span
            style={{
              textDecoration: task.completed ? 'line-through' : 'none',
              color: task.completed ? '#6c757d' : 'inherit'
            }}
          >
            {task.title}
          </span>
        </div>
        <button
          className="btn btn-outline-danger btn-sm ms-2"
          onClick={() => handleDelete(task.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );

  return (
    <div>
      {/* Active Tasks Section */}
      <section className="mb-4">
        <h5 className="mb-3">
          Active Tasks ({activeTasks.length})
        </h5>
        {activeTasks.length === 0 ? (
          <p className="text-muted">No active tasks. Add one above!</p>
        ) : (
          activeTasks.map(task => <TaskItem key={task.id} task={task} />)
        )}
      </section>

      {/* Completed Tasks Section */}
      {completedTasks.length > 0 && (
        <section>
          <h5 className="mb-3">
            Completed Tasks ({completedTasks.length})
          </h5>
          {completedTasks.map(task => <TaskItem key={task.id} task={task} />)}
        </section>
      )}
    </div>
  );
}

export default TaskList;