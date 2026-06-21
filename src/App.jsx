import React from 'react';
import Chatbot from "./components/Chatbot";
import ReportForm from './components/ReportForm';
import SafetyTips from './components/SafetyTips';
import './App.css'; // Import external CSS

function App() {
  return (
    <div className="container">
      <header className="header">
        <h1>Digital Shield</h1>
        <p className="subtitle">
          Empowering women through awareness, protection, and support
        </p>
      </header>

      <main className="mainContent">
        <section className="section">
          <SafetyTips />
        </section>

        <section className="section">
          <Chatbot />
        </section>

        <section className="section">
          <ReportForm />
        </section>
      </main>

      <footer className="footer">
        <small>© 2025 Digital Shield. All rights reserved.</small>
      </footer>
    </div>
  );
}

export default App;
