import React from 'react';

export default function FooterComponent() {
    return (
        <footer className="bg-light text-center text-muted py-3 mt-auto">
            <div className="container">
                <small>License Tracker © {new Date().getFullYear()} — Manage and track software licenses securely.</small>
            </div>
        </footer>
    );
}