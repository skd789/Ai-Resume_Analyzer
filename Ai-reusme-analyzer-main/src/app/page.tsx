"use client";

import { useState } from 'react';
import { UploadZone } from '@/components/UploadZone';
import { ResultDashboard } from '@/components/ResultDashboard';
import { Zap, Target, Award, Shield, CheckCircle, BarChart } from 'lucide-react';

interface AnalysisResult {
  score: number;
  skills: string[];
  strengths: string[];
  improvements: string[];
}

export default function Home() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleFileSelect = async (file: File) => {
    setIsAnalyzing(true);
    const formData = new FormData();
    formData.append('resume', file);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Analysis failed');

      const data = await response.json();
      setResult(data.data);
    } catch (error) {
      console.error(error);
      alert('Something went wrong. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setResult(null);
  };

  return (
    <main style={{ minHeight: '100vh', background: 'var(--background)' }}>
      {/* Navigation / Header */}
      <nav className="container" style={{ padding: '1.5rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontWeight: 'bold', fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Award className="text-primary" style={{ color: 'var(--primary)' }} />
          <span>Resume<span style={{ color: 'var(--primary)' }}>AI</span></span>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container" style={{ padding: '4rem 2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        {!result && (
          <div className="animate-fade-in" style={{ marginBottom: '3rem' }}>
            <h1 className="gradient-text" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1.5rem', lineHeight: 1.1 }}>
              Optimize Your Resume <br /> with AI Precision
            </h1>
            <p style={{ fontSize: '1.25rem', color: 'rgba(255,255,255,0.7)', maxWidth: '600px', margin: '0 auto 2rem' }}>
              Unlock hidden opportunities. Get instant scoring, skill gap analysis, and tailored feedback to land your dream job.
            </p>
          </div>
        )}

        <div style={{ width: '100%', maxWidth: result ? '100%' : '700px' }}>
          {result ? (
            <ResultDashboard result={result} onReset={handleReset} />
          ) : (
            <UploadZone onFileSelect={handleFileSelect} isAnalyzing={isAnalyzing} />
          )}
        </div>
      </section>

      {/* Features Section - Only show if not analyzing/showing results (or keep it below?) Let's hide it when showing results to focus on data. */}
      {!result && (
        <>
          <section className="container animate-fade-in" style={{ padding: '4rem 2rem' }}>
            <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '3rem' }}>Why Use Resume<span style={{ color: 'var(--primary)' }}>AI</span>?</h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
              {/* Feature 1 */}
              <div className="glass-panel" style={{ padding: '2rem' }}>
                <div style={{ background: 'rgba(139, 92, 246, 0.1)', width: '50px', height: '50px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                  <Zap color="var(--primary)" />
                </div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Instant Analysis</h3>
                <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.6 }}>
                  Stop waiting for recruiters. Get immediate feedback on your resume's structure, content, and ATS compatibility.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="glass-panel" style={{ padding: '2rem' }}>
                <div style={{ background: 'rgba(6, 182, 212, 0.1)', width: '50px', height: '50px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                  <Target color="var(--accent)" />
                </div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Skill Match Detection</h3>
                <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.6 }}>
                  Our AI scans for industry-standard keywords and skills, ensuring you don't get filtered out by automated systems.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="glass-panel" style={{ padding: '2rem' }}>
                <div style={{ background: 'rgba(16, 185, 129, 0.1)', width: '50px', height: '50px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                  <BarChart color="var(--success)" />
                </div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Actionable Scoring</h3>
                <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.6 }}>
                  Receive a concrete score out of 100 with clear, bulleted lists of strengths and areas for improvement.
                </p>
              </div>
            </div>
          </section>

          {/* Value Prop Section */}
          <section style={{ background: 'var(--background-secondary)', padding: '6rem 2rem' }}>
            <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
              <div>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>
                  Designed for the <span className="gradient-text">Modern Job Market</span>
                </h2>
                <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.7)', marginBottom: '2rem', lineHeight: 1.8 }}>
                  Recruiting has changed. ATS bots read your resume before humans do. We help you speak their language without losing your unique voice.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <CheckCircle size={20} color="var(--primary)" />
                    <span>Free to use for all job seekers</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <CheckCircle size={20} color="var(--primary)" />
                    <span>Privacy-first: files processed in memory</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <CheckCircle size={20} color="var(--primary)" />
                    <span>Tailored for Tech, Business, and Creative roles</span>
                  </div>
                </div>
              </div>

              <div className="glass-panel" style={{ padding: '3rem', position: 'relative' }}>
                <div style={{ position: 'absolute', top: '-20px', right: '-20px', background: 'var(--secondary)', width: '80px', height: '80px', borderRadius: '50%', filter: 'blur(40px)', opacity: 0.5 }}></div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>How it works</h3>
                <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '2rem' }}>
                  <div style={{ background: 'rgba(255,255,255,0.1)', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>1</div>
                  <div>
                    <h4 style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>Upload PDF</h4>
                    <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.6)' }}>Drag and drop your resume file.</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '2rem' }}>
                  <div style={{ background: 'rgba(255,255,255,0.1)', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>2</div>
                  <div>
                    <h4 style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>AI Parsing</h4>
                    <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.6)' }}>We extract text and analyze context.</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '1.5rem' }}>
                  <div style={{ background: 'rgba(255,255,255,0.1)', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>3</div>
                  <div>
                    <h4 style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>Get Results</h4>
                    <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.6)' }}>View your score and improve.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <footer style={{ padding: '2rem', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem' }}>
            <p>© 2024 ResumeAI. All rights reserved.</p>
          </footer>
        </>
      )}
    </main>
  );
}
