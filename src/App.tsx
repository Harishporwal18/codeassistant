// src/App.tsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage';
import HistoryPage from './pages/HistoryPage';
import './App.css';

function App() {
    return (
        <Router>
            <nav style={{ padding: '1rem', backgroundColor: '#333', color: '#fff' }}>
                <ul style={{ listStyle: 'none', display: 'flex', gap: '1rem' }}>
                    <li>
                        <Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>Home</Link>
                    </li>
                    <li>
                        <Link to="/history" style={{ color: '#fff', textDecoration: 'none' }}>History</Link>
                    </li>
                </ul>
            </nav>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/history" element={<HistoryPage />} />
            </Routes>
        </Router>
    );
}

export default App;
