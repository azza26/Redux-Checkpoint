import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setFilter, clearCompleted } from '../../redux/actions/taskActions';
import './Filter.css';

const Filter = () => {
  const dispatch = useDispatch();
  const { filter, tasks } = useSelector((state) => state.tasks);
  
  const completedCount = tasks.filter(task => task.isDone).length;

  const handleFilterChange = (filterType) => {
    dispatch(setFilter(filterType));
  };

  const handleClearCompleted = () => {
    if (completedCount > 0) {
      if (window.confirm(`Êtes-vous sûr de vouloir supprimer ${completedCount} tâche${completedCount > 1 ? 's' : ''} terminée${completedCount > 1 ? 's' : ''} ?`)) {
        dispatch(clearCompleted());
      }
    }
  };

  return (
    <div className="filter-container">
      <h3 className="filter-title">
        <span className="title-icon">🔍</span> Filtres & Actions
      </h3>
      
      <div className="filter-options">
        <div className="filter-group">
          <h4>Afficher :</h4>
          <div className="filter-buttons">
            <button
              onClick={() => handleFilterChange('ALL')}
              className={`filter-btn ${filter === 'ALL' ? 'active' : ''}`}
            >
              <span className="btn-icon">📋</span>
              Toutes
            </button>
            
            <button
              onClick={() => handleFilterChange('NOT_DONE')}
              className={`filter-btn ${filter === 'NOT_DONE' ? 'active' : ''}`}
            >
              <span className="btn-icon">⏳</span>
              En cours
            </button>
            
            <button
              onClick={() => handleFilterChange('DONE')}
              className={`filter-btn ${filter === 'DONE' ? 'active' : ''}`}
            >
              <span className="btn-icon">✅</span>
              Terminées
            </button>
          </div>
        </div>
        
        <div className="actions-group">
          <h4>Actions :</h4>
          <button
            onClick={handleClearCompleted}
            className="action-btn clear-btn"
            disabled={completedCount === 0}
            title={completedCount === 0 ? 'Aucune tâche terminée à supprimer' : `Supprimer ${completedCount} tâche${completedCount > 1 ? 's' : ''} terminée${completedCount > 1 ? 's' : ''}`}
          >
            <span className="btn-icon">🗑️</span>
            Supprimer les terminées
            {completedCount > 0 && (
              <span className="badge">{completedCount}</span>
            )}
          </button>
        </div>
      </div>
      
      <div className="filter-info">
        <p>
          <strong>Filtre actif :</strong> 
          <span className={`filter-status filter-${filter.toLowerCase()}`}>
            {filter === 'ALL' ? ' Toutes les tâches' : 
             filter === 'DONE' ? ' Tâches terminées' : ' Tâches en cours'}
          </span>
        </p>
        <p className="hint">
          💡 Utilisez les filtres pour mieux organiser votre liste de tâches
        </p>
      </div>
    </div>
  );
};

export default Filter;