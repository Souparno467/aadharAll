import React from 'react';
import PersonForm from './components/PersonForm';
import PersonList from './components/PersonList';
import ErrorBoundary from './components/ErrorBoundary';
import './App.css';

function App() {
  return (
    <ErrorBoundary>
      <div className="App">
        <div className="app-container">
        <header className="app-header">
          <h1 className="app-title">
            <span className="title-emoji">👥</span>
            Person Manager
          </h1>
          <p className="app-subtitle">Manage your personal information with style</p>
        </header>
          
          <div className="card">
            <ErrorBoundary>
              <PersonForm />
            </ErrorBoundary>
          </div>
          
          <hr className="section-divider" />
          
          <div className="card">
            <ErrorBoundary>
              <PersonList />
            </ErrorBoundary>
          </div>
        </div>
      </div>
    </ErrorBoundary>
  );
}

export default App;
