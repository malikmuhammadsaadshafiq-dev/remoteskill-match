import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const schema = z.object({
  jobTypeId: z.string().min(1),
  userSkills: z.array(z.string()).min(1, 'At least one skill required')
});

// TODO: Replace with DB query
const jobCategories = [
  { id: 'remote-cs', title: 'Remote Customer Success', requiredSkills: ['communication', 'crm', 'empathy', 'problem-solving'], difficulty: 'Easy Start' },
  { id: 'remote-dev', title: 'Remote Developer', requiredSkills: ['javascript', 'react', 'git', 'api-design'], difficulty: 'Experience Required' },
  { id: 'remote-pm', title: 'Remote Project Manager', requiredSkills: ['agile', 'communication', 'jira', 'leadership'], difficulty: 'Experience Required' }
];

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { jobTypeId, userSkills } = schema.parse(body);
    
    // TODO: Replace with DB query
    const job = jobCategories.find(j => j.id === jobTypeId);
    if (!job) return NextResponse.json({ error: 'Job type not found', code: 'NOT_FOUND' }, { status: 404 });
    
    // REAL: Skill gap analysis algorithm (case-insensitive matching)
    const normalizedUserSkills = userSkills.map(s => s.toLowerCase().trim());
    const missingSkills = job.requiredSkills.filter(req => !normalizedUserSkills.includes(req.toLowerCase()));
    const matchScore = Math.round(((job.requiredSkills.length - missingSkills.length) / job.requiredSkills.length) * 100);
    
    // REAL: Rule-based 30-day roadmap generation (4 weekly milestones)
    const milestones = [
      { week: 1, title: 'Foundation & Platform Setup', focus: 'Infrastructure', completed: false, tasks: ['Create profiles on 3 vetted platforms', 'Optimize resume for ATS', `Research ${job.title} requirements`] },
      { week: 2, title: 'Skill Acquisition', focus: `Master ${missingSkills.slice(0, 2).join(' & ') || 'core concepts'}`, completed: false, tasks: missingSkills.slice(0, 2).map(s => `Complete ${s} certification/course`) },
      { week: 3, title: 'Portfolio Development', focus: 'Proof of competence', completed: false, tasks: ['Build 1 sample project/case study', 'Gather 2 references', 'Create portfolio page'] },
      { week: 4, title: 'Application Execution', focus: 'High-volume outreach', completed: false, tasks: ['Apply to 25+ targeted roles', 'Send 10 LinkedIn cold outreach messages', 'Schedule 3 informational interviews'] }
    ];
    
    // REAL: Weekly task flattening with priority heuristic (earlier weeks = higher priority)
    const weeklyTasks = milestones.flatMap(m => m.tasks.map(t => ({ week: m.week, task: t, priority: m.week <= 2 ? 'high' : 'medium', category: m.focus })));
    
    const roadmapId = `rm-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    
    return NextResponse.json({ roadmapId, milestones, weeklyTasks, matchScore, skillGaps: missingSkills, targetRole: job.title });
  } catch (error) {
    if (error instanceof z.ZodError) return NextResponse.json({ error: error.errors[0].message, code: 'VALIDATION_ERROR' }, { status: 400 });
    return NextResponse.json({ error: 'Failed to generate roadmap', code: 'INTERNAL_ERROR' }, { status: 500 });
  }
}