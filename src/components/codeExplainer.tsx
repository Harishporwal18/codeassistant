import React, { useState, useEffect } from 'react';
import { useExplainCode } from '../hooks/useExplainCode';

interface CodeExplainerProps {
    onSave: (code: string, explanation: string) => void;
}

const CodeExplainer: React.FC<CodeExplainerProps> = ({ onSave }) => {
    const [code, setCode] = useState<string>('');
    const [role, setRole] = useState<string>('senior-engineer');
    const [verbosity, setVerbosity] = useState<string>('detailed');
    const [focus, setFocus] = useState<string>('general');
    const { mutate, data, isLoading, isError, error } = useExplainCode();

    useEffect(() => {
        // We only save if we have both an explanation and the original code
        if (data && code) {
            onSave(code, data);
        }
    }, [data, code, onSave]);

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        if (!code.trim()) return;
        // Pass the code and all options to the mutate function
        mutate({ code, options: { role, verbosity, focus } });
    };

    return (
        <div style={{ padding: '2rem', maxWidth: '800px', margin: 'auto' }}>
            <h1>Code Explainer AI Assistant</h1>
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '1rem' }}>
                    <label htmlFor="code" style={{ display: 'block', marginBottom: '0.5rem' }}>
                        Paste your code here:
                    </label>

                    <div style={{ marginBottom: '1rem', display: 'flex', gap: '1rem' }}>
                        <div>
                            <label htmlFor="role">AI Role:</label>
                            <select id="role" value={role} onChange={(e) => setRole(e.target.value)}>
                                <option value="senior-engineer">Senior Engineer</option>
                                <option value="technical-writer">Technical Writer</option>
                                <option value="beginner-teacher">Beginner Teacher</option>
                            </select>
                        </div>
                        <div>
                            <label htmlFor="verbosity">Verbosity:</label>
                            <select id="verbosity" value={verbosity} onChange={(e) => setVerbosity(e.target.value)}>
                                <option value="concise">Concise</option>
                                <option value="detailed">Detailed</option>
                            </select>
                        </div>
                        <div>
                            <label htmlFor="focus">Focus:</label>
                            <select id="focus" value={focus} onChange={(e) => setFocus(e.target.value)}>
                                <option value="general">General</option>
                                <option value="bugs">Find Bugs</option>
                                <option value="performance">Suggest Performance Improvements</option>
                            </select>
                        </div>
                    </div>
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

            {/* Conditional rendering for the loader */}
            {isLoading && (
                <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center' }}>
                    <div className="loader" style={{
                        border: '4px solid #f3f3f3',
                        borderTop: '4px solid #3498db',
                        borderRadius: '50%',
                        width: '30px',
                        height: '30px',
                        animation: 'spin 1s linear infinite'
                    }}></div>
                </div>
            )}

            {data && !isLoading && (
                <div style={{ marginTop: '2rem', border: '1px solid #ccc', padding: '1rem', backgroundColor: '#f9f9f9', whiteSpace: 'pre-wrap' }}>
                    <h3>Explanation:</h3>
                    <p>{data}</p>
                </div>
            )}
        </div>
    );
};

export default CodeExplainer;
