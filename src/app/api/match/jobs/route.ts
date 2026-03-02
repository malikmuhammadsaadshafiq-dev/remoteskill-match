import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const schema = z.object({ 
  assessmentId: z.string(), 
  filters: z.record(z.any()).optional() 
});

// TODO: replace with DB
const assessments = [{ id: 'asm_123', userId: 'usr_456', skills: ['communication', 'javascript', 'project-management'], createdAt: '2024-01-15', topMatches: [] }];
const jobs = [
  { id: 'job_1', title: 'Remote Customer Support', description: 'Support role', requiredSkills: ['communication', 'empathy'], probabilityScore: 0.85 },
  { id: 'job_2', title: 'Junior Web Developer', description: 'Dev role', requiredSkills: ['javascript', 'html', 'css'], probabilityScore: 0.75 },
  { id: 'job_3', title: 'Project Manager', description: 'PM role', requiredSkills: ['project-management', 'communication', 'leadership'], probabilityScore: 0.90 },
  { id: 'job_4', title: 'Data Entry Specialist', description: 'Data role', requiredSkills: ['typing', 'attention-to-detail'], probabilityScore: 0.95 },
  { id: 'job_5', title: 'UX Designer', description: 'Design role', requiredSkills: ['figma', 'user-research', 'communication'], probabilityScore: 0.70 }
];

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: 'Invalid input', code: 'VALIDATION_ERROR' }, { status: 400 });
  
  const { assessmentId, filters } = parsed.data;
  const assessment = assessments.find(a => a.id === assessmentId);
  if (!assessment) return NextResponse.json({ error: 'Assessment not found', code: 'NOT_FOUND' }, { status: 404 });
  
  const userSkills = new Set(assessment.skills);
  
  const matches = jobs.map(job => {
    const required = new Set(job.requiredSkills);
    const overlap = [...userSkills].filter(s => required.has(s)).length;
    const coverage = required.size > 0 ? overlap / required.size : 0;
    const score = coverage * job.probabilityScore;
    return { ...job, matchScore: score, rank: 0 };
  }).filter(job => {
    if (!filters) return true;
    if (filters.minProbability && job.matchScore < filters.minProbability) return false;
    return true;
  }).sort((a, b) => b.matchScore - a.matchScore).slice(0, 3).map((job, idx) => ({ ...job, rank: idx + 1 }));
  
  return NextResponse.json({ 
    matches, 
    probabilities: matches.map(m => Number(m.matchScore.toFixed(2))) 
  });
}