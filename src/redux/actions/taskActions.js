import { ActionTypes } from '../constants/actionTypes';

// Ajouter une nouvelle tâche
export const addTask = (description) => {
  return {
    type: ActionTypes.ADD_TASK,
    payload: {
      id: Date.now(), // Utiliser timestamp comme ID unique
      description,
      isDone: false,
      createdAt: new Date().toISOString()
    }
  };
};

// Basculer l'état d'une tâche (fait/pas fait)
export const toggleTask = (id) => {
  return {
    type: ActionTypes.TOGGLE_TASK,
    payload: id
  };
};

// Supprimer une tâche
export const deleteTask = (id) => {
  return {
    type: ActionTypes.DELETE_TASK,
    payload: id
  };
};

// Modifier une tâche
export const editTask = (id, newDescription) => {
  return {
    type: ActionTypes.EDIT_TASK,
    payload: {
      id,
      description: newDescription
    }
  };
};

// Définir le filtre
export const setFilter = (filterType) => {
  return {
    type: ActionTypes.SET_FILTER,
    payload: filterType
  };
};

// Supprimer toutes les tâches terminées
export const clearCompleted = () => {
  return {
    type: ActionTypes.CLEAR_COMPLETED
  };
};

// Charger des tâches initiales
export const loadTasks = () => {
  const initialTasks = [
    { id: 1, description: 'Apprendre Redux', isDone: true, createdAt: '2024-01-01' },
    { id: 2, description: 'Créer une application ToDo', isDone: false, createdAt: '2024-01-02' },
    { id: 3, description: 'Faire les courses', isDone: false, createdAt: '2024-01-03' },
    { id: 4, description: 'Faire du sport', isDone: true, createdAt: '2024-01-04' },
    { id: 5, description: 'Lire un livre', isDone: false, createdAt: '2024-01-05' }
  ];
  
  return {
    type: ActionTypes.LOAD_TASKS,
    payload: initialTasks
  };
};