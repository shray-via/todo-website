import { useState } from 'react';
import { createTask } from '../api/tasks.js';
import Button from './Button.jsx';

function NewTaskForm({ onTaskCreated }) {
  const [title, setTitle] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    setIsSubmitting(true);
    try {
      const newTask = await createTask(title);
      onTaskCreated(newTask);
      setTitle('');
    } catch (err) {
      console.error('Failed to create task:', err);
      alert('Failed to create task. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <div className="input-group">
        <input
          type="text"
          className="form-control form-control-lg"
          placeholder="Add a new task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={isSubmitting}
        />
        <Button
          type="submit"
          label={isSubmitting ? 'Adding...' : 'Add Task'}
          disabled={isSubmitting || !title.trim()}
          variant="primary"
          className="btn-lg"
        />
      </div>
    </form>
  );
}

export default NewTaskForm;