"use client";

import { useEffect, useState } from 'react';

interface ScoreGaugeProps {
    score: number;
}

export function ScoreGauge({ score }: ScoreGaugeProps) {
    const [displayScore, setDisplayScore] = useState(0);

    useEffect(() => {
        const timer = setTimeout(() => setDisplayScore(score), 100);
        return () => clearTimeout(timer);
    }, [score]);

    // Calculate circle properties
    const radius = 60;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (displayScore / 100) * circumference;

    const getColor = (s: number) => {
        if (s >= 80) return '#10b981'; // Green
        if (s >= 60) return '#f59e0b'; // Orange
        return '#ef4444'; // Red
    };

    return (
        <div style={{ position: 'relative', width: '150px', height: '150px', margin: '0 auto' }}>
            <svg width="150" height="150" style={{ transform: 'rotate(-90deg)' }}>
                <circle
                    cx="75"
                    cy="75"
                    r={radius}
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="10"
                    fill="transparent"
                />
                <circle
                    cx="75"
                    cy="75"
                    r={radius}
                    stroke={getColor(displayScore)}
                    strokeWidth="10"
                    fill="transparent"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    style={{ transition: 'stroke-dashoffset 1s ease-out' }}
                />
            </svg>
            <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center'
            }}>
                <span style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{displayScore}</span>
            </div>
        </div>
    );
}
