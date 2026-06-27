import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Eye, Edit, Trash2, Calendar, User, ArrowUpDown, PlusCircle } from 'lucide-react';
import { taskService } from '../services/api';
import ConfirmationModal from '../components/ConfirmationModal';
import Loader from '../components/Loader';
import Toast from '../components/Toast';

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  
  // Sorting state
  const [sortOrder, setSortOrder] = useState('asc'); // 'asc' or 'desc'
  
  // Modal state
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState(null);

  // Toast notifications
  const [toastMsg, setToastMsg] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, [searchTerm, statusFilter, priorityFilter]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      
      // We will perform the query dynamically using our combined searchAndFilter logic
      const filters = {
        title: searchTerm,
        assignedTo: searchTerm, // The backend handles checks for title OR assignedTo matching
        status: statusFilter,
        priority: priorityFilter
      };

      // Since search combines title and assignedTo, the backend implementation of searchAndFilter
      // uses OR behavior if they are queried or handles them dynamically. Let's fetch using the search/filter parameters.
      // Wait, let's call getTasks with the filters:
      const data = await taskService.getTasks({
        title: searchTerm,
        assignedTo: searchTerm,
        status: statusFilter,
        priority: priorityFilter
      });
      
      setTasks(data);
    } catch (err) {
      console.error(err);
      setToastMsg({ message: 'Failed to retrieve task records.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const taskToUpdate = tasks.find(t => t.id === id);
      if (!taskToUpdate) return;

      const updatedData = { ...taskToUpdate, status: newStatus };
      await taskService.updateTask(id, updatedData);
      
      // Local state update
      setTasks(prev => prev.map(t => t.id === id ? { ...t, status: newStatus } : t));
      setToastMsg({ message: `Task status updated to "${newStatus}"`, type: 'success' });
    } catch (err) {
      console.error(err);
      setToastMsg({ message: 'Failed to update task status.', type: 'error' });
    }
  };

  const handleDeleteClick = (task) => {
    setTaskToDelete(task);
    setDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!taskToDelete) return;
    try {
      await taskService.deleteTask(taskToDelete.id);
      setTasks(prev => prev.filter(t => t.id !== taskToDelete.id));
      setToastMsg({ message: 'Task deleted successfully.', type: 'success' });
    } catch (err) {
      console.error(err);
      setToastMsg({ message: 'Failed to delete task.', type: 'error' });
    } finally {
      setDeleteModalOpen(false);
      setTaskToDelete(null);
    }
  };

  // Toggle sorting by Due Date
  const handleSortByDueDate = () => {
    const nextOrder = sortOrder === 'asc' ? 'desc' : 'asc';
    setSortOrder(nextOrder);
    setTasks(prev => [...prev].sort((a, b) => {
      const dateA = new Date(a.dueDate);
      const dateB = new Date(b.dueDate);
      return nextOrder === 'asc' ? dateA - dateB : dateB - dateA;
    }));
  };

  const getPriorityBadgeClass = (priority) => {
    switch (priority.toLowerCase()) {
      case 'high': return 'badge-high';
      case 'medium': return 'badge-medium';
      case 'low': return 'badge-low';
      default: return '';
    }
  };

  const getStatusBadgeClass = (status) => {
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
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>Task Registry</h2>
          <p style={{ color: 'var(--text-secondary)' }}>View, search, and edit your project tasks.</p>
        </div>
        <Link to="/create" className="btn btn-primary">
          <PlusCircle size={18} /> Add New Task
        </Link>
      </div>

      {/* Search & Filter Controls */}
      <div className="control-panel glass-panel">
        <div className="search-bar">
          <Search size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search by title or assignee..." 
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filters-group">
          <select 
            className="filter-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          <select 
            className="filter-select"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
          >
            <option value="">All Priorities</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>

          <button className="btn btn-secondary" onClick={handleSortByDueDate} style={{ gap: '0.25rem' }}>
            <ArrowUpDown size={16} />
            Sort Due Date ({sortOrder.toUpperCase()})
          </button>
        </div>
      </div>

      {/* Task Listing Table */}
      {loading && tasks.length === 0 ? (
        <Loader />
      ) : tasks.length === 0 ? (
        <div className="glass-panel empty-state">
          <ClipboardList size={54} color="var(--text-muted)" style={{ opacity: 0.5 }} />
          <h3 className="empty-state-title">No Tasks Found</h3>
          <p className="empty-state-desc">Try clearing filters or search to view active tasks, or create a brand new one.</p>
        </div>
      ) : (
        <div className="table-container glass-panel">
          <table className="task-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Assigned To</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Due Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map(task => (
                <tr key={task.id}>
                  <td style={{ fontWeight: 700, maxWidth: '220px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {task.title}
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <User size={16} color="var(--text-muted)" />
                      <span>{task.assignedTo}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`badge ${getPriorityBadgeClass(task.priority)}`}>
                      {task.priority}
                    </span>
                  </td>
                  <td>
                    <select
                      className={`filter-select ${getStatusBadgeClass(task.status)}`}
                      value={task.status}
                      onChange={(e) => handleStatusChange(task.id, e.target.value)}
                      style={{ 
                        border: 'none', 
                        padding: '0.25rem 0.5rem', 
                        fontSize: '0.75rem', 
                        borderRadius: '20px',
                        cursor: 'pointer',
                        fontWeight: 700
                      }}
                    >
                      <option value="Pending" style={{ color: 'black', background: 'white' }}>Pending</option>
                      <option value="In Progress" style={{ color: 'black', background: 'white' }}>In Progress</option>
                      <option value="Completed" style={{ color: 'black', background: 'white' }}>Completed</option>
                    </select>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Calendar size={16} color="var(--text-muted)" />
                      <span>{formatDate(task.dueDate)}</span>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <Link to={`/tasks/${task.id}`} className="btn btn-secondary" style={{ padding: '0.4rem 0.6rem' }} title="View Task Details">
                        <Eye size={16} />
                      </Link>
                      <Link to={`/edit/${task.id}`} className="btn btn-secondary" style={{ padding: '0.4rem 0.6rem' }} title="Edit Task">
                        <Edit size={16} color="var(--primary)" />
                      </Link>
                      <button 
                        onClick={() => handleDeleteClick(task)} 
                        className="btn btn-secondary" 
                        style={{ padding: '0.4rem 0.6rem' }}
                        title="Delete Task"
                      >
                        <Trash2 size={16} color="var(--danger)" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Confirmation modal for delete */}
      <ConfirmationModal 
        isOpen={deleteModalOpen}
        title="Delete Task Confirmation"
        message={`Are you sure you want to delete "${taskToDelete?.title}"? This action cannot be undone.`}
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          setDeleteModalOpen(false);
          setTaskToDelete(null);
        }}
      />

      {toastMsg && (
        <div className="toast-container">
          <Toast message={toastMsg.message} type={toastMsg.type} onClose={() => setToastMsg(null)} />
        </div>
      )}
    </div>
  );
};

export default TaskList;
