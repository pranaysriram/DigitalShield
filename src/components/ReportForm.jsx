import React, { useState } from 'react';
import { db } from '../firebase/firebase';
import { collection, addDoc, Timestamp } from 'firebase/firestore';
import './ReportForm.css';

export default function ReportForm() {
  const [username, setUsername] = useState('');
  const [message, setMessage] = useState('');
  const [alert, setAlert] = useState('');

  const submitReport = async () => {
    if (!username.trim() || !message.trim()) {
      setAlert('Please fill all required fields.');
      return;
    }
    try {
      await addDoc(collection(db, 'reports'), {
        username,
        message,
        createdAt: Timestamp.now(),
      });
      setAlert('Report submitted successfully!');
      setUsername('');
      setMessage('');
    } catch (error) {
      setAlert('Error submitting report. Please try again.');
    }
  };

  return (
    <div className="report-container">
      <h2>Report Online Harassment</h2>
      <input
        className="report-input"
        placeholder="Profile Link"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <textarea
        className="report-textarea"
        placeholder="Description"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        rows={4}
      />
      <button onClick={submitReport} className="report-button">
        Submit Report
      </button>
      {alert && (
        <div 
          className={`report-alert ${
            alert === 'Report submitted successfully!' 
              ? 'report-alert-success' 
              : 'report-alert-error'
          }`}
        >
          {alert}
        </div>
      )}
    </div>
  );
}
