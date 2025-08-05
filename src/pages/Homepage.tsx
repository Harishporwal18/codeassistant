// src/pages/HomePage.tsx
import React, { useState, useCallback } from 'react';
import CodeExplainer from '../components/CodeExplainer';
import { CodeHistoryItem } from '../types';

const HomePage: React.FC = () => {
    const [history, setHistory] = useState<CodeHistoryItem[]>(() => {
        const storedHistory = localStorage.getItem('codeHistory');
        return storedHistory ? JSON.parse(storedHistory) : [];
    });

    // Wrap the function in useCallback to memoize it
    const handleSaveHistory = useCallback((code: string, explanation: string) => {
        const newItem: CodeHistoryItem = {
            id: Date.now().toString(),
            code,
            explanation,
            timestamp: new Date().toISOString(),
        };
        // Use a functional update to get the latest state
        setHistory(prevHistory => {
            const updatedHistory = [newItem, ...prevHistory];
            localStorage.setItem('codeHistory', JSON.stringify(updatedHistory));
            return updatedHistory;
        });
    }, []); // Empty dependency array means this function is created only once


    return (
        <div>
            <CodeExplainer onSave={handleSaveHistory} />
        </div>
    );
};

export default HomePage;
