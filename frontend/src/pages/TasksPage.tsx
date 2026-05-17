import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { Task } from '../types/task';
import { listTasks, createTask, updateTask, deleteTask } from '../services/taskService';

const TasksPage: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');

  const refresh = async () => {
    try {
      setLoading(true);
      const data = await listTasks();
      setTasks(data);
      setError('');
    } catch (err) {
      console.error(err);
      setError('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      await createTask({ title: title.trim(), description: description.trim() || undefined });
      setTitle('');
      setDescription('');
      await refresh();
    } catch (err) {
      console.error(err);
      setError('Failed to create task');
    }
  };

  const startEdit = (task: Task) => {
    setEditingId(task.id);
    setEditTitle(task.title);
    setEditDescription(task.description ?? '');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditTitle('');
    setEditDescription('');
  };

  const saveEdit = async (id: number) => {
    if (!editTitle.trim()) return;
    try {
      await updateTask(id, {
        title: editTitle.trim(),
        description: editDescription.trim() === '' ? null : editDescription.trim(),
      });
      cancelEdit();
      await refresh();
    } catch (err) {
      console.error(err);
      setError('Failed to update task');
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await deleteTask(id);
      await refresh();
    } catch (err) {
      console.error(err);
      setError('Failed to delete task');
    }
  };

  return (
    <Layout>
      <section style={styles.section}>
        <h2 style={styles.heading}>New task</h2>
        <form onSubmit={handleCreate} style={styles.form}>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title (required)"
            required
            maxLength={255}
            style={styles.input}
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description (optional)"
            maxLength={5000}
            style={{ ...styles.input, minHeight: '80px', fontFamily: 'inherit' }}
          />
          <button type="submit" style={styles.primaryButton}>Add task</button>
        </form>
      </section>

      <section style={styles.section}>
        <h2 style={styles.heading}>My tasks</h2>
        {error && <div style={styles.error}>{error}</div>}
        {loading ? (
          <p style={styles.muted}>Loading…</p>
        ) : tasks.length === 0 ? (
          <p style={styles.muted}>No tasks yet. Add one above.</p>
        ) : (
          <ul style={styles.list}>
            {tasks.map((task) => (
              <li key={task.id} style={styles.card}>
                {editingId === task.id ? (
                  <div style={styles.cardBody}>
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      maxLength={255}
                      style={styles.input}
                    />
                    <textarea
                      value={editDescription}
                      onChange={(e) => setEditDescription(e.target.value)}
                      maxLength={5000}
                      style={{ ...styles.input, minHeight: '60px', fontFamily: 'inherit' }}
                    />
                    <div style={styles.cardActions}>
                      <button onClick={() => saveEdit(task.id)} style={styles.primaryButton}>Save</button>
                      <button onClick={cancelEdit} style={styles.secondaryButton}>Cancel</button>
                    </div>
                  </div>
                ) : (
                  <div style={styles.cardBody}>
                    <h3 style={styles.cardTitle}>{task.title}</h3>
                    {task.description && <p style={styles.cardDescription}>{task.description}</p>}
                    <p style={styles.cardMeta}>
                      Created {new Date(task.createdAt).toLocaleString()}
                    </p>
                    <div style={styles.cardActions}>
                      <button onClick={() => startEdit(task)} style={styles.secondaryButton}>Edit</button>
                      <button onClick={() => handleDelete(task.id)} style={styles.dangerButton}>Delete</button>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </Layout>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  section: {
    marginBottom: '2.5rem',
  },
  heading: {
    fontSize: '1.25rem',
    color: '#E5E5E5',
    marginBottom: '1rem',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
    backgroundColor: '#262626',
    padding: '1.5rem',
    borderRadius: '8px',
    border: '1px solid #404040',
  },
  input: {
    width: '100%',
    padding: '0.6rem 0.75rem',
    border: '1px solid #404040',
    borderRadius: '6px',
    fontSize: '1rem',
    boxSizing: 'border-box',
    backgroundColor: '#171717',
    color: '#E5E5E5',
  },
  primaryButton: {
    padding: '0.6rem 1.25rem',
    backgroundColor: '#3B82F6',
    color: '#FFFFFF',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 600,
    alignSelf: 'flex-start',
  },
  secondaryButton: {
    padding: '0.5rem 1rem',
    backgroundColor: '#404040',
    color: '#E5E5E5',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 500,
  },
  dangerButton: {
    padding: '0.5rem 1rem',
    backgroundColor: '#EF4444',
    color: '#FFFFFF',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 500,
  },
  error: {
    padding: '0.75rem',
    backgroundColor: '#7f1d1d',
    color: '#fecaca',
    borderRadius: '4px',
    marginBottom: '1rem',
  },
  muted: {
    color: '#b0b0b0',
  },
  list: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  card: {
    backgroundColor: '#262626',
    border: '1px solid #404040',
    borderRadius: '8px',
    padding: '1rem 1.25rem',
  },
  cardBody: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  cardTitle: {
    margin: 0,
    color: '#E5E5E5',
    fontSize: '1.1rem',
  },
  cardDescription: {
    color: '#cccccc',
    margin: 0,
    whiteSpace: 'pre-wrap',
  },
  cardMeta: {
    color: '#808080',
    fontSize: '0.85rem',
    margin: 0,
  },
  cardActions: {
    display: 'flex',
    gap: '0.5rem',
    marginTop: '0.5rem',
  },
};

export default TasksPage;
