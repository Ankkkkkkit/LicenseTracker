import React, { useState } from 'react';
import AIAssistantService from '../../service/AIAssistantService';

export default function AIAssistantDashboard() {
    const [prompt, setPrompt] = useState('');
    const [response, setResponse] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!prompt) return;

        setLoading(true);
        setError(null);
        setResponse('');

        try {
            const res = await AIAssistantService.sendPrompt(prompt);
            setResponse(res.data.response);
        } catch (err) {
            setError('Failed to get a response from the AI assistant.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="container my-5">
            <div className="card shadow-sm">
                <div className="card-header">
                    <h4 className="mb-0">AI Assistant - ComplianceBot</h4>
                </div>
                <div className="card-body" style={{ minHeight: '400px' }}>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label htmlFor="ai-prompt" className="form-label">Ask ComplianceBot a question:</label>
                            <textarea
                                id="ai-prompt"
                                className="form-control"
                                rows="3"
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                placeholder="e.g., Forecast renewal cost for next 90 days"
                            />
                        </div>
                        <button type="submit" className="btn btn-primary" disabled={loading}>
                            {loading ? 'Thinking...' : 'Send Prompt'}
                        </button>
                    </form>

                    <hr />

                    <div className="mt-4">
                        <h5>Bot's Response:</h5>
                        {loading && <p>Please wait...</p>}
                        {error && <div className="alert alert-danger">{error}</div>}
                        {response && (
                            <div className="p-3 bg-light rounded border">
                                <pre style={{ whiteSpace: 'pre-wrap', wordWrap: 'break-word' }}>{response}</pre>
                            </div>
                        )}
                    </div>
                </div>
                <div className="card-footer d-flex justify-content-end gap-2">
                     <button className="btn btn-secondary" disabled={!response || loading} onClick={() => handleSubmit({ preventDefault: () => {} })}>Regenerate</button>
                     <button className="btn btn-outline-secondary" disabled={!response || loading} onClick={() => navigator.clipboard.writeText(response)}>Copy to Clipboard</button>
                </div>
            </div>
        </main>
    );
}