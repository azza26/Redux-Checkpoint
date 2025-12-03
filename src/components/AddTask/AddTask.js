import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../../redux/actions/taskActions';
import './AddTask.css';

const AddTask = () => {
  const [taskDescription, setTaskDescription] = useState('');
  const [error, setError] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!taskDescription.trim()) {
      setError('Veuillez entrer une description de tâche');
      return;
    }
    
    if (taskDescription.length < 3) {
      setError('La description doit contenir au moins 3 caractères');
      return;
    }
    
    dispatch(addTask(taskDescription));
    setTaskDescription('');
    setError('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      handleSubmit(e);
    }
  };

  return (
    <div className="add-task-container">
      <h3 className="add-task-title">
        <span className="title-icon">➕</span> Ajouter une nouvelle tâche
      </h3>
      
      <form onSubmit={handleSubmit} className="add-task-form">
        <div className="input-group">
          <input
            type="text"
            value={taskDescription}
            onChange={(e) => {
              setTaskDescription(e.target.value);
              if (error) setError('');
            }}
            onKeyPress={handleKeyPress}
            placeholder="Que devez-vous faire ? Ex: 'Faire les courses'"
            className="task-input"
            maxLength="200"
          />
          
          <button type="submit" className="add-button">
            <span className="button-icon">✓</span>
            Ajouter
          </button>
        </div>
        
        {error && <div className="error-message">{error}</div>}
        
        <div className="input-info">
          <span className="char-count">
            {taskDescription.length}/200 caractères
          </span>
          <span className="hint">
            💡 Appuyez sur Entrée pour ajouter rapidement
          </span>
        </div>
      </form>
      
      <div className="tips">
        <h4>💡 Conseils :</h4>
        <ul>
          <li>Soyez spécifique dans vos descriptions</li>
          <li>Priorisez les tâches importantes</li>
          <li>Utilisez les filtres pour mieux organiser</li>
        </ul>
      </div>
    </div>
  );
};

export default AddTask;