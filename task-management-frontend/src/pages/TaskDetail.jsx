import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Edit, Trash2, Calendar, User, Clock, CheckSquare } from 'lucide-react';
import { taskService } from '../services/api';
import Loader from '../components/Loader';
import ConfirmationModal from '../components/ConfirmationModal';
import Toast from '../components/Toast';

const TaskDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState(null);

  useEffect(() => {
    fetchTaskDetails();
  }, [id]);

  const fetchTaskDetails = async () => {
    try {
      setLoading(true);
      const data = await taskService.getTaskById(id);
      setTask(data);
    } catch (err) {
      console.error(err);
      setToastMsg({ message: 'Failed to retrieve task details.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      await taskService.deleteTask(id);
      setToastMsg({ message: 'Task deleted successfully.', type: 'success' });
      setTimeout(() => {
        navigate('/tasks');
      }, 1500);
    } catch (err) {
      console.error(err);
      setToastMsg({ message: 'Failed to delete task.', type: 'error' });
    } finally {
      setDeleteModalOpen(false);
    }
  };

  const getPriorityBadgeClass = (priority) => {
    if (!priority) return '';
    switch (priority.toLowerCase()) {
      case 'high': return 'badge-high';
      case 'medium': return 'badge-medium';
      case 'low': return 'badge-low';
      default: return '';
    }
  };

  const getStatusBadgeClass = (status) => {
    if (!status) return '';
    switch (status.toLowerCase()) {
      case 'pending': return 'badge-pending';
      case 'in progress': return 'badge-progress';
      case 'completed': return 'badge-completed';
      default: return '';
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatDateTime = (dateTimeStr) => {
    if (!dateTimeStr) return '';
    return new Date(dateTimeStr).toLocaleString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) return <Loader />;
  if (!task) return (
    <div className="glass-panel empty-state">
      <h3 className="empty-state-title">Task Not Found</h3>
      <p className="empty-state-desc">The requested task details do not exist or have been removed.</p>
      <Link to="/tasks" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>Back to Registry</Link>
    </div>
  );

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto' }}>
      <button 
        className="btn btn-secondary" 
        onClick={() => navigate(-1)} 
        style={{ marginBottom: '1.5rem', display: 'inline-flex', gap: '0.25rem', padding: '0.4rem 0.8rem' }}
      >
        <ArrowLeft size={16} /> Back
      </button>

      <div className="glass-panel" style={{ padding: '2.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
          <div>
            <span className={`badge ${getPriorityBadgeClass(task.priority)}`} style={{ marginBottom: '0.5rem' }}>
              {task.priority} Priority
            </span>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>{task.title}</h2>
          </div>
          <span className={`badge ${getStatusBadgeClass(task.status)}`} style={{ fontSize: '0.9rem', padding: '0.4rem 1rem' }}>
            {task.status}
          </span>
        </div>

        {/* User and Date Details */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '1.5rem', 
          borderTop: '1px solid var(--border-color)', 
          borderBottom: '1px solid var(--border-color)',
          padding: '1.5rem 0',
          marginBottom: '2rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary-glow)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <User size={20} />
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Assigned To</div>
              <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{task.assignedTo}</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--warning-glow)', color: 'var(--warning)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Calendar size={20} />
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Due Date</div>
              <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{formatDate(task.dueDate)}</div>
            </div>
          </div>
        </div>

        {/* Task Description */}
        <div style={{ marginBottom: '2.5rem' }}>
          <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
            Description
          </h4>
          <p style={{ color: 'var(--text-secondary)', whiteSpace: 'pre-wrap', lineHeight: '1.7', fontSize: '1.05rem' }}>
            {task.description}
          </p>
        </div>

        {/* Timestamps */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '2.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Clock size={14} />
            <span>Created: {formatDateTime(task.createdAt)}</span>
          </div>
          {task.updatedAt && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Clock size={14} />
              <span>Updated: {formatDateTime(task.updatedAt)}</span>
            </div>
          )}
        </div>

        {/* Actions Button Panel */}
        <div style={{ display: 'flex', gap: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
          <Link to={`/edit/${task.id}`} className="btn btn-primary" style={{ flex: 1, textDecoration: 'none' }}>
            <Edit size={16} /> Edit Task
          </Link>
          <button onClick={() => setDeleteModalOpen(true)} className="btn btn-danger" style={{ flex: 1 }}>
            <Trash2 size={16} /> Delete Task
          </button>
        </div>
      </div>

      <ConfirmationModal 
        isOpen={deleteModalOpen}
        title="Delete Task Confirmation"
        message={`Are you sure you want to delete "${task?.title}"? This action cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteModalOpen(false)}
      />

      {toastMsg && (
        <div className="toast-container">
          <Toast message={toastMsg.message} type={toastMsg.type} onClose={() => setToastMsg(null)} />
        </div>
      )}
    </div>
  );
};

export default TaskDetail;
