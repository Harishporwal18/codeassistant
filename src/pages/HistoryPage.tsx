// src/pages/HistoryPage.tsx
import React, { useState, useEffect } from 'react';
import { CodeHistoryItem } from '../types';

const HistoryPage: React.FC = () => {
    const [history, setHistory] = useState<CodeHistoryItem[]>([]);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editedText, setEditedText] = useState<string>('');

    useEffect(() => {
        const storedHistory = localStorage.getItem('codeHistory');
        if (storedHistory) {
            setHistory(JSON.parse(storedHistory));
        }
    }, []);

    const handleEdit = (item: CodeHistoryItem) => {
        setEditingId(item.id);
        setEditedText(item.explanation);
    };

    const handleSave = (id: string) => {
        const updatedHistory = history.map(item =>
            item.id === id ? { ...item, explanation: editedText } : item
        );
        setHistory(updatedHistory);
        localStorage.setItem('codeHistory', JSON.stringify(updatedHistory));
        setEditingId(null);
    };

    const handleDelete = (id: string) => {
        const updatedHistory = history.filter(item => item.id !== id);
        setHistory(updatedHistory);
        localStorage.setItem('codeHistory', JSON.stringify(updatedHistory));
    };

    return (
        <div style={{ padding: '2rem', maxWidth: '800px', margin: 'auto' }}>
            <h1>Code Explanation History</h1>
            {history.length === 0 ? (
                <p>No history found. Explain some code on the home page!</p>
            ) : (
                <ul style={{ listStyle: 'none', padding: 0 }}>
                    {history.map(item => (
                        <li key={item.id} style={{ borderBottom: '1px solid #eee', padding: '1rem' }}>
                            <strong>Code:</strong>
                            <pre style={{ backgroundColor: '#f4f4f4', padding: '0.5rem', overflowX: 'auto', fontFamily: 'monospace' }}>
                <code>{item.code}</code>
              </pre>
                            <strong>Explanation:</strong>
                            {editingId === item.id ? (
                                <>
                  <textarea
                      value={editedText}
                      onChange={(e) => setEditedText(e.target.value)}
                      style={{ width: '100%', margin: '0.5rem 0' }}
                  />
                                    <button onClick={() => handleSave(item.id)}>Save</button>
                                </>
                            ) : (
                                <>
                                    <p style={{ whiteSpace: 'pre-wrap' }}>{item.explanation}</p>
                                    <button onClick={() => handleEdit(item)}>Edit</button>
                                </>
                            )}
                            <button onClick={() => handleDelete(item.id)} style={{ marginLeft: '0.5rem' }}>Delete</button>
                            <br />
                            <small>Timestamp: {new Date(item.timestamp).toLocaleString()}</small>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default HistoryPage;
