import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Provider } from 'react-redux';
import store from './redux/store';
import { loadTasks } from './redux/actions/taskActions';
import Header from './components/Header/Header';
import AddTask from './components/AddTask/AddTask';
import Filter from './components/Filter/Filter';
import ListTask from './components/ListTask/ListTask';
import './App.css';

// Composant principal de l'application
const TodoApp = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    // Charger les tâches initiales
    dispatch(loadTasks());
  }, [dispatch]);

  return (
    <div className="app-container">
      <Header />
      
      <main className="main-content">
        <div className="container">
          <div className="app-grid">
            <div className="sidebar">
              <AddTask />
              <Filter />
            </div>
            
            <div className="content">
              <ListTask />
            </div>
          </div>
          
          <div className="app-info">
            <div className="info-card">
              <h4>ℹ️ À propos de cette application</h4>
              <p>
                Cette application ToDo utilise Redux pour gérer l'état global des tâches.
                Toutes les actions (ajout, suppression, modification, filtrage) sont gérées
                par le store Redux.
              </p>
              <div className="tech-stack">
                <span className="tech-badge">React</span>
                <span className="tech-badge">Redux</span>
                <span className="tech-badge">React-Redux</span>
                <span className="tech-badge">CSS3</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

// Wrapper avec Provider Redux
const App = () => {
  return (
    <Provider store={store}>
      <TodoApp />
    </Provider>
  );
};

export default App;