import React, { useState, useEffect } from 'react';
import { useExplainCode } from '../hooks/useExplainCode';

interface CodeExplainerProps {
    onSave: (code: string, explanation: string) => void;
}

const CodeExplainer: React.FC<CodeExplainerProps> = ({ onSave }) => {
    const [code, setCode] = useState<string>('');
    const { mutate, data, isLoading, isError, error } = useExplainCode();

    useEffect(() => {
        // We only save if we have both an explanation and the original code
        if (data && code) {
            onSave(code, data);
        }
    }, [data, code, onSave]);

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        if (!code.trim()) return; // Prevent empty submissions
        mutate(code); // The mutation function is called with the code
    };

    return (
        <div style={{ padding: '2rem', maxWidth: '800px', margin: 'auto' }}>
            <h1>Code Explainer AI Assistant</h1>
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '1rem' }}>
                    <label htmlFor="code" style={{ display: 'block', marginBottom: '0.5rem' }}>
                        Paste your code here:
                    </label>
                    <textarea
                        id="code"
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        rows={10}
                        cols={80}
                        style={{ width: '100%', padding: '0.5rem', fontFamily: 'monospace' }}
                        placeholder="e.g., function sum(a, b) { return a + b; }"
                        disabled={isLoading}
                    />
                </div>
                <button type="submit" disabled={isLoading}>
                    {isLoading ? 'Explaining...' : 'Explain Code'}
                </button>
            </form>

            {isError && (
                <div style={{ marginTop: '2rem', color: 'red' }}>
                    <p>Error: {error.message}</p>
                </div>
            )}

            {data && (
                <div style={{ marginTop: '2rem', border: '1px solid #ccc', padding: '1rem', backgroundColor: '#f9f9f9', whiteSpace: 'pre-wrap' }}>
                    <h3>Explanation:</h3>
                    <p>{data}</p>
                </div>
            )}
        </div>
    );
};

export default CodeExplainer;
