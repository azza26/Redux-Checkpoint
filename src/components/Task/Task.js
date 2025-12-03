import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTask, deleteTask, editTask } from '../../redux/actions/taskActions';
import './Task.css';

const Task = ({ task }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedDescription, setEditedDescription] = useState(task.description);
  const dispatch = useDispatch();

  const handleToggle = () => {
    dispatch(toggleTask(task.id));
  };

  const handleDelete = () => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) {
      dispatch(deleteTask(task.id));
    }
  };

  const handleEdit = () => {
    if (isEditing && editedDescription.trim() && editedDescription !== task.description) {
      if (editedDescription.length < 3) {
        alert('La description doit contenir au moins 3 caractères');
        return;
      }
      dispatch(editTask(task.id, editedDescription));
    }
    setIsEditing(!isEditing);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && isEditing) {
      handleEdit();
    }
    if (e.key === 'Escape' && isEditing) {
      setEditedDescription(task.description);
      setIsEditing(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  return (
    <div className={`task-card ${task.isDone ? 'done' : ''}`}>
      <div className="task-checkbox">
        <input
          type="checkbox"
          checked={task.isDone}
          onChange={handleToggle}
          id={`task-${task.id}`}
          className="checkbox-input"
        />
        <label 
          htmlFor={`task-${task.id}`} 
          className="checkbox-label"
        >
          <span className="checkmark">
            {task.isDone ? '✓' : ''}
          </span>
        </label>
      </div>

      <div className="task-content">
        {isEditing ? (
          <input
            type="text"
            value={editedDescription}
            onChange={(e) => setEditedDescription(e.target.value)}
            onKeyDown={handleKeyPress}
            className="edit-input"
            autoFocus
            maxLength="200"
          />
        ) : (
          <div className="task-description">
            <span className={task.isDone ? 'text-done' : ''}>
              {task.description}
            </span>
            {task.createdAt && (
              <span className="task-date">
                📅 {formatDate(task.createdAt)}
              </span>
            )}
          </div>
        )}

        <div className="task-actions">
          <button
            onClick={handleEdit}
            className={`action-btn ${isEditing ? 'save-btn' : 'edit-btn'}`}
            title={isEditing ? 'Sauvegarder' : 'Modifier'}
          >
            {isEditing ? '💾' : '✏️'}
          </button>
          
          <button
            onClick={handleDelete}
            className="action-btn delete-btn"
            title="Supprimer"
          >
            🗑️
          </button>
          
          {isEditing && (
            <button
              onClick={() => {
                setEditedDescription(task.description);
                setIsEditing(false);
              }}
              className="action-btn cancel-btn"
              title="Annuler"
            >
              ❌
            </button>
          )}
        </div>
      </div>

      <div className="task-status">
        <span className={`status-badge ${task.isDone ? 'status-done' : 'status-pending'}`}>
          {task.isDone ? 'Terminé' : 'En cours'}
        </span>
      </div>
    </div>
  );
};

export default Task;