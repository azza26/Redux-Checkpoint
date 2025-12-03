import React from 'react';
import { useSelector } from 'react-redux';
import Task from '../Task/Task';
import './ListTask.css';

const ListTask = () => {
  const { tasks, filter } = useSelector((state) => state.tasks);

  // Filtrer les tâches selon le filtre actif
  const filteredTasks = tasks.filter((task) => {
    switch (filter) {
      case 'DONE':
        return task.isDone;
      case 'NOT_DONE':
        return !task.isDone;
      default:
        return true; // 'ALL'
    }
  });

  // Calculer les statistiques
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.isDone).length;
  const pendingTasks = totalTasks - completedTasks;

  if (totalTasks === 0) {
    return (
      <div className="empty-tasks">
        <div className="empty-icon">📝</div>
        <h3>Aucune tâche pour le moment</h3>
        <p>Commencez par ajouter votre première tâche ci-dessus !</p>
        <div className="empty-tips">
          <p>💡 <strong>Astuce :</strong> Utilisez le formulaire d'ajout pour créer vos premières tâches</p>
        </div>
      </div>
    );
  }

  if (filteredTasks.length === 0) {
    return (
      <div className="empty-filter">
        <div className="filter-icon">🔍</div>
        <h3>Aucune tâche correspondante</h3>
        <p>
          Aucune tâche ne correspond au filtre "{getFilterLabel(filter)}"
          {filter !== 'ALL' && ` (${filter === 'DONE' ? 'terminées' : 'en cours'})`}
        </p>
      </div>
    );
  }

  const getFilterLabel = (filterType) => {
    switch (filterType) {
      case 'ALL': return 'Toutes';
      case 'DONE': return 'Terminées';
      case 'NOT_DONE': return 'En cours';
      default: return 'Toutes';
    }
  };

  return (
    <div className="list-task-container">
      <div className="list-header">
        <h3 className="list-title">
          <span className="title-icon">📋</span> Liste des tâches
          <span className="task-count"> ({filteredTasks.length})</span>
        </h3>
        
        <div className="list-stats">
          <div className="stat-item">
            <span className="stat-label">Total:</span>
            <span className="stat-value total">{totalTasks}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Terminées:</span>
            <span className="stat-value completed">{completedTasks}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">En cours:</span>
            <span className="stat-value pending">{pendingTasks}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Filtre:</span>
            <span className={`stat-value filter-${filter.toLowerCase()}`}>
              {getFilterLabel(filter)}
            </span>
          </div>
        </div>
      </div>

      <div className="tasks-list">
        {filteredTasks.map((task) => (
          <Task key={task.id} task={task} />
        ))}
      </div>

      <div className="list-footer">
        <div className="progress-container">
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0}%` }}
            ></div>
          </div>
          <span className="progress-text">
            Progression: {completedTasks}/{totalTasks} ({totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0}%)
          </span>
        </div>
      </div>
    </div>
  );
};

export default ListTask;