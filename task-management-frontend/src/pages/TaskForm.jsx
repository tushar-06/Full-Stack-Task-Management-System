import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Save, ArrowLeft, AlertCircle } from 'lucide-react';
import { taskService } from '../services/api';
import Loader from '../components/Loader';
import Toast from '../components/Toast';

const TaskForm = () => {
  const { id } = useParams(); // present if editing
  const navigate = useNavigate();
  const isEdit = !!id;

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    assignedTo: '',
    priority: 'Medium',
    status: 'Pending',
    dueDate: '',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [fetchingTask, setFetchingTask] = useState(false);
  const [toastMsg, setToastMsg] = useState(null);

  useEffect(() => {
    if (isEdit) {
      fetchTaskDetails();
    }
  }, [id]);

  const fetchTaskDetails = async () => {
    try {
      setFetchingTask(true);
      const task = await taskService.getTaskById(id);
      setFormData({
        title: task.title,
        description: task.description,
        assignedTo: task.assignedTo,
        priority: task.priority,
        status: task.status,
        dueDate: task.dueDate,
      });
    } catch (err) {
      console.error(err);
      setToastMsg({ message: 'Failed to retrieve task data.', type: 'error' });
    } finally {
      setFetchingTask(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear validation error on type
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  // Perform client-side validation
  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Task Title is required';
    }
    
    if (!formData.assignedTo.trim()) {
      newErrors.assignedTo = 'Assigned To is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (formData.description.trim().length < 10) {
      newErrors.description = 'Description should contain minimum 10 characters';
    }

    if (!formData.dueDate) {
      newErrors.dueDate = 'Due Date is required';
    } else {
      const selectedDate = new Date(formData.dueDate);
      selectedDate.setHours(0,0,0,0);
      const today = new Date();
      today.setHours(0,0,0,0);
      
      if (selectedDate < today) {
        newErrors.dueDate = 'Due date cannot be in the past';
      }
    }

    if (!formData.priority) {
      newErrors.priority = 'Priority is required';
    }

    if (!formData.status) {
      newErrors.status = 'Status is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      setLoading(true);
      if (isEdit) {
        await taskService.updateTask(id, formData);
        setToastMsg({ message: 'Task updated successfully!', type: 'success' });
      } else {
        await taskService.createTask(formData);
        setToastMsg({ message: 'Task created successfully!', type: 'success' });
      }
      // Redirect after a short delay to let user see toast
      setTimeout(() => {
        navigate('/tasks');
      }, 1500);
    } catch (err) {
      console.error(err);
      if (err.response && err.response.data && err.response.data.details) {
        // Backend validation errors mapping
        setErrors(err.response.data.details);
      } else {
        const errorMsg = err.response?.data?.message || 'Server error occurred during submission.';
        setToastMsg({ message: errorMsg, type: 'error' });
      }
    } finally {
      setLoading(false);
    }
  };

  if (fetchingTask) return <Loader />;

  return (
    <div className="form-container glass-panel">
      <button 
        className="btn btn-secondary" 
        onClick={() => navigate(-1)} 
        style={{ marginBottom: '1.5rem', display: 'inline-flex', gap: '0.25rem', padding: '0.4rem 0.8rem' }}
      >
        <ArrowLeft size={16} /> Back
      </button>

      <h2 className="form-title">{isEdit ? 'Modify Task Details' : 'Create New Task'}</h2>
      
      <form onSubmit={handleSubmit}>
        {/* Title */}
        <div className="form-group">
          <label className="form-label">Task Title</label>
          <input 
            type="text" 
            name="title" 
            value={formData.title} 
            onChange={handleInputChange} 
            className="form-input" 
            placeholder="Enter a descriptive title"
          />
          {errors.title && <div className="form-error">{errors.title}</div>}
        </div>

        {/* Assigned To */}
        <div className="form-group">
          <label className="form-label">Assigned To</label>
          <input 
            type="text" 
            name="assignedTo" 
            value={formData.assignedTo} 
            onChange={handleInputChange} 
            className="form-input" 
            placeholder="Assignee Full Name"
          />
          {errors.assignedTo && <div className="form-error">{errors.assignedTo}</div>}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          {/* Priority */}
          <div className="form-group">
            <label className="form-label">Priority</label>
            <select 
              name="priority" 
              value={formData.priority} 
              onChange={handleInputChange} 
              className="form-select"
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
            {errors.priority && <div className="form-error">{errors.priority}</div>}
          </div>

          {/* Status */}
          <div className="form-group">
            <label className="form-label">Status</label>
            <select 
              name="status" 
              value={formData.status} 
              onChange={handleInputChange} 
              className="form-select"
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
            {errors.status && <div className="form-error">{errors.status}</div>}
          </div>
        </div>

        {/* Due Date */}
        <div className="form-group">
          <label className="form-label">Due Date</label>
          <input 
            type="date" 
            name="dueDate" 
            value={formData.dueDate} 
            onChange={handleInputChange} 
            className="form-input" 
          />
          {errors.dueDate && <div className="form-error">{errors.dueDate}</div>}
        </div>

        {/* Description */}
        <div className="form-group">
          <label className="form-label">Task Description</label>
          <textarea 
            name="description" 
            value={formData.description} 
            onChange={handleInputChange} 
            className="form-textarea" 
            placeholder="Provide details about the task requirements (min 10 characters)"
          />
          {errors.description && <div className="form-error">{errors.description}</div>}
        </div>

        {/* Action Button */}
        <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%', marginTop: '1rem' }}>
          <Save size={18} />
          {loading ? 'Saving Changes...' : isEdit ? 'Update Task' : 'Create Task'}
        </button>
      </form>

      {toastMsg && (
        <div className="toast-container">
          <Toast message={toastMsg.message} type={toastMsg.type} onClose={() => setToastMsg(null)} />
        </div>
      )}
    </div>
  );
};

export default TaskForm;
