import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckSquare, AlertCircle, PlayCircle, ClipboardList, TrendingUp, Calendar, User } from 'lucide-react';
import { taskService } from '../services/api';
import DashboardCard from '../components/DashboardCard';
import Loader from '../components/Loader';
import Toast from '../components/Toast';

const Dashboard = () => {
  const [stats, setStats] = useState({ total: 0, pending: 0, progress: 0, completed: 0 });
  const [recentTasks, setRecentTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toastMsg, setToastMsg] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const allTasks = await taskService.getTasks();
      
      const counts = allTasks.reduce(
        (acc, task) => {
          acc.total++;
          if (task.status.toLowerCase() === 'pending') acc.pending++;
          else if (task.status.toLowerCase() === 'in progress') acc.progress++;
          else if (task.status.toLowerCase() === 'completed') acc.completed++;
          return acc;
        },
        { total: 0, pending: 0, progress: 0, completed: 0 }
      );
      
      setStats(counts);
      
      // Get recent high-priority tasks
      const recent = allTasks
        .filter(t => t.priority.toLowerCase() === 'high' || t.status.toLowerCase() !== 'completed')
        .slice(0, 5);
      setRecentTasks(recent);
      
    } catch (err) {
      console.error(err);
      setToastMsg({ message: 'Failed to load dashboard statistics.', type: 'error' });
    } finally {
      setLoading(false);
    }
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

  if (loading) return <Loader />;

  const completionPercentage = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <div>
      <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
        Welcome back, Developer!
      </h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
        Here is the progress overview of your current team tasks.
      </p>

      {/* Stats Cards */}
      <div className="dashboard-grid">
        <DashboardCard title="Total Tasks" value={stats.total} icon={ClipboardList} type="total" />
        <DashboardCard title="Pending" value={stats.pending} icon={AlertCircle} type="pending" />
        <DashboardCard title="In Progress" value={stats.progress} icon={PlayCircle} type="progress" />
        <DashboardCard title="Completed" value={stats.completed} icon={CheckSquare} type="completed" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {/* Progress Tracker Card */}
        <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <TrendingUp size={24} color="var(--primary)" />
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Task Completion Progress</h3>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', margin: '2rem 0', position: 'relative' }}>
            <div style={{
              width: '180px',
              height: '180px',
              borderRadius: '50%',
              background: `conic-gradient(var(--success) ${completionPercentage * 3.6}deg, var(--border-color) 0deg)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <div style={{
                width: '140px',
                height: '140px',
                borderRadius: '50%',
                background: 'var(--bg-surface-opaque)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: 'var(--shadow-sm)'
              }}>
                <span style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>{completionPercentage}%</span>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Done</span>
              </div>
            </div>
          </div>
          
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            You have completed <strong>{stats.completed}</strong> out of <strong>{stats.total}</strong> active tasks in your workflow.
          </p>
        </div>

        {/* Priority Focus */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.5rem' }}>Tasks Requiring Attention</h3>
          {recentTasks.length === 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '2rem 0' }}>
              <CheckSquare size={48} color="var(--success)" style={{ opacity: 0.5 }} />
              <p style={{ marginTop: '1rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>All caught up! No urgent tasks.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {recentTasks.map(task => (
                <div 
                  key={task.id} 
                  style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    padding: '1rem',
                    borderRadius: '12px',
                    background: 'var(--bg-app)',
                    border: '1px solid var(--border-color)'
                  }}
                >
                  <div style={{ overflow: 'hidden', paddingRight: '1rem' }}>
                    <Link 
                      to={`/tasks/${task.id}`} 
                      style={{ 
                        fontWeight: 700, 
                        color: 'var(--text-primary)', 
                        textDecoration: 'none',
                        fontSize: '0.95rem',
                        display: 'block',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}
                    >
                      {task.title}
                    </Link>
                    <div style={{ display: 'flex', gap: '1rem', marginTop: '0.25rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <User size={12} /> {task.assignedTo}
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Calendar size={12} /> {task.dueDate}
                      </span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
                    <span className={`badge ${getPriorityBadgeClass(task.priority)}`}>{task.priority}</span>
                    <span className={`badge ${getStatusBadgeClass(task.status)}`}>{task.status}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {toastMsg && (
        <div className="toast-container">
          <Toast message={toastMsg.message} type={toastMsg.type} onClose={() => setToastMsg(null)} />
        </div>
      )}
    </div>
  );
};

export default Dashboard;
