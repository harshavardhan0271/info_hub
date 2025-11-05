import React, { useState } from 'react';
import Weather from './components/Weather';
import CurrencyConverter from './components/CurrencyConverter';
import QuoteGenerator from './components/QuoteGenerator';
import './styles/App.css';

function App() {
  const [activeTab, setActiveTab] = useState('weather');

  const tabs = [
    { id: 'weather', label: '🌤️ Weather', component: <Weather /> },
    { id: 'currency', label: '💱 Currency', component: <CurrencyConverter /> },
    { id: 'quote', label: '💫 Quotes', component: <QuoteGenerator /> }
  ];

  return (
    <div className="app">
      <header className="app-header">
        <h1>🚀 ByteXL InfoHub</h1>
        <p>Your all-in-one information dashboard</p>
      </header>

      <nav className="tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <main className="main-content">
        {tabs.find(tab => tab.id === activeTab)?.component}
      </main>

      <footer className="app-footer">
        <p>Built with ❤️ for ByteXL Coding Challenge</p>
      </footer>
    </div>
  );
}

export default App;