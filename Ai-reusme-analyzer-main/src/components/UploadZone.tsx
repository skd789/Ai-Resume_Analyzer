"use client";

import { UploadCloud } from 'lucide-react';
import { useCallback, useState } from 'react';

interface UploadZoneProps {
    onFileSelect: (file: File) => void;
    isAnalyzing: boolean;
}

export function UploadZone({ onFileSelect, isAnalyzing }: UploadZoneProps) {
    const [isDragging, setIsDragging] = useState(false);

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    }, []);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const file = e.dataTransfer.files[0];
            if (file.type === 'application/pdf') {
                onFileSelect(file);
            } else {
                alert('Please upload a PDF file');
            }
        }
    }, [onFileSelect]);

    const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            onFileSelect(e.target.files[0]);
        }
    }, [onFileSelect]);

    return (
        <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`glass-panel ${isAnalyzing ? 'animate-pulse' : ''}`}
            style={{
                padding: '4rem',
                border: isDragging ? '2px dashed var(--primary)' : '2px dashed rgba(255,255,255,0.2)',
                textAlign: 'center',
                cursor: isAnalyzing ? 'wait' : 'pointer',
                transition: 'all 0.3s ease',
                background: isDragging ? 'rgba(255,255,255,0.1)' : 'var(--glass-bg)'
            }}
        >
            <input
                type="file"
                accept=".pdf"
                onChange={handleFileInput}
                style={{ display: 'none' }}
                id="resume-upload"
                disabled={isAnalyzing}
            />
            <label htmlFor="resume-upload" style={{ cursor: isAnalyzing ? 'wait' : 'pointer', width: '100%', height: '100%', display: 'block' }}>
                <div style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>
                    <UploadCloud size={64} />
                </div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
                    {isAnalyzing ? 'Analyzing Resume...' : 'Drag & Drop your Resume'}
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.6)' }}>
                    {isAnalyzing ? 'Our AI is scanning for skills and insights' : 'or click to browse (PDF only)'}
                </p>
            </label>
        </div>
    );
}
