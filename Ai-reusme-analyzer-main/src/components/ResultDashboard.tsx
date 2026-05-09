"use client";

import { CheckCircle, AlertTriangle, TrendingUp } from 'lucide-react';
import { ScoreGauge } from './ScoreGauge';

interface AnalysisResult {
    score: number;
    skills: string[];
    strengths: string[];
    improvements: string[];
}

interface ResultDashboardProps {
    result: AnalysisResult;
    onReset: () => void;
}

export function ResultDashboard({ result, onReset }: ResultDashboardProps) {
    return (
        <div className="animate-fade-in" style={{ width: '100%', maxWidth: '1000px', margin: '0 auto' }}>
            <div className="glass-panel" style={{ padding: '3rem', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '3rem' }}>
                    <h2 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Resume Analysis</h2>
                    <ScoreGauge score={result.score} />
                    <div style={{ marginTop: '1rem', color: result.score > 70 ? 'var(--success)' : 'var(--warning)', fontWeight: 'bold' }}>
                        {result.score > 70 ? 'Ready for Application' : 'Needs Optimization'}
                    </div>
                </div>

                {/* Skills Section */}
                <div style={{ marginBottom: '3rem' }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <TrendingUp size={24} color="var(--accent)" />
                        Detected Skills
                    </h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                        {result.skills.length > 0 ? (
                            result.skills.map((skill, i) => (
                                <span key={i} style={{
                                    background: 'rgba(6, 182, 212, 0.15)',
                                    color: 'var(--accent)',
                                    padding: '0.5rem 1rem',
                                    borderRadius: '99px',
                                    fontWeight: 600,
                                    fontSize: '0.9rem'
                                }}>
                                    {skill}
                                </span>
                            ))
                        ) : (
                            <span style={{ color: 'rgba(255,255,255,0.5)' }}>No tech skills detected. Try adding more keywords.</span>
                        )}
                    </div>
                </div>

                {/* Feedback Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    {/* Strengths */}
                    <div style={{ background: 'rgba(16, 185, 129, 0.05)', padding: '1.5rem', borderRadius: '12px', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                        <h3 style={{ color: 'var(--success)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <CheckCircle size={20} />
                            Strengths
                        </h3>
                        <ul style={{ listStyle: 'none' }}>
                            {result.strengths.map((item, i) => (
                                <li key={i} style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'start', gap: '0.5rem' }}>
                                    <span style={{ color: 'var(--success)', marginTop: '4px' }}>•</span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Improvements */}
                    <div style={{ background: 'rgba(239, 68, 68, 0.05)', padding: '1.5rem', borderRadius: '12px', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                        <h3 style={{ color: 'var(--error)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <AlertTriangle size={20} />
                            Areas for Improvement
                        </h3>
                        <ul style={{ listStyle: 'none' }}>
                            {result.improvements.map((item, i) => (
                                <li key={i} style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'start', gap: '0.5rem' }}>
                                    <span style={{ color: 'var(--error)', marginTop: '4px' }}>•</span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div style={{ marginTop: '3rem', textAlign: 'center' }}>
                    <button onClick={onReset} className="btn-primary" style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', boxShadow: 'none' }}>
                        Analyze Another Resume
                    </button>
                </div>
            </div>
        </div>
    );
}
