interface AnalysisResult {
    score: number;
    skills: string[];
    strengths: string[];
    improvements: string[];
}

const SKILL_KEYWORDS = [
    'JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'Java', 'C++', 'SQL',
    'AWS', 'Docker', 'Kubernetes', 'HTML', 'CSS', 'Git', 'Agile', 'Scrum',
    'Communication', 'Leadership', 'Problem Solving'
];

export async function analyzeResume(text: string): Promise<AnalysisResult> {
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const lowerText = text.toLowerCase();

    // 1. Extract Skills
    const skills = SKILL_KEYWORDS.filter(skill =>
        lowerText.includes(skill.toLowerCase())
    );

    // 2. Calculate Score (Mock Logic)
    // Base score 50, +3 for each skill (max 40), +10 for length checking
    let score = 50;
    score += Math.min(skills.length * 3, 40);
    if (text.length > 1000) score += 10;

    // Cap at 100
    score = Math.min(score, 100);

    // 3. Generate Strengths
    const strengths = [];
    if (skills.length > 5) strengths.push('Strong technical skill set detected.');
    if (lowerText.includes('experience')) strengths.push('Clear work experience section.');
    if (lowerText.includes('education')) strengths.push('Education background highlighted.');
    if (text.length > 2000) strengths.push('Detailed and comprehensive history.');

    // 4. Generate Improvements
    const improvements = [];
    if (skills.length < 5) improvements.push('Consider adding more technical skills/keywords.');
    if (!lowerText.includes('metrics') && !lowerText.includes('%')) improvements.push('Quantify your achievements with metrics (e.g., "Improved specific X by 20%").');
    if (!lowerText.includes('summary') && !lowerText.includes('profile')) improvements.push('Add a professional summary at the top.');
    if (text.length < 1000) improvements.push('Resume might be too short. Expand on your responsibilities.');

    return {
        score,
        skills,
        strengths,
        improvements
    };
}
