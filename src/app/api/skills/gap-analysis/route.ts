import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const requestSchema = z.object({
  currentSkills: z.array(z.string()).min(1),
  targetRoleId: z.string()
});

// TODO: replace with DB
const JOB_CATEGORIES = [
  {
    id: 'remote-dev',
    title: 'Remote Software Developer',
    description: 'Build applications for distributed teams',
    requiredSkills: ['JavaScript', 'React', 'Git', 'Problem Solving', 'Communication'],
    probabilityScore: 0.9
  },
  {
    id: 'virtual-assistant',
    title: 'Virtual Assistant',
    description: 'Administrative support for remote executives',
    requiredSkills: ['Communication', 'Time Management', 'Google Workspace', 'Email Management', 'Organization'],
    probabilityScore: 0.85
  },
  {
    id: 'content-writer',
    title: 'Remote Content Writer',
    description: 'Create SEO-optimized content for blogs and websites',
    requiredSkills: ['Writing', 'SEO', 'Research', 'Editing', 'Communication'],
    probabilityScore: 0.8
  }
];

const SKILL_RESOURCES: Record<string, string> = {
  'JavaScript': 'JavaScript.info - The Modern JavaScript Tutorial (4-6 weeks)',
  'React': 'React Official Docs + Scrimba React Course (3-4 weeks)',
  'Git': 'GitHub Learning Lab - Introduction to Git (1 week)',
  'Problem Solving': 'LeetCode Easy Problems + Computational Thinking Course (2-3 weeks)',
  'Communication': 'Coursera: Communication Skills for Engineers (2 weeks)',
  'Time Management': 'Todoist Academy + Pomodoro Technique Guide (1 week)',
  'Google Workspace': 'Google Workspace Certification (1-2 weeks)',
  'Email Management': 'Superhuman Blog + Inbox Zero Method (3 days)',
  'Organization': 'Getting Things Done (GTD) Methodology Course (1 week)',
  'Writing': 'Coursera: Writing Professional Emails and Memos (2 weeks)',
  'SEO': 'Moz SEO Beginner Guide + Ahrefs Academy (2-3 weeks)',
  'Research': 'Coursera: Research Methods (2 weeks)',
  'Editing': 'Grammarly Premium + ProWritingAid tutorials (1 week)'
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validation = requestSchema.safeParse(body);
    
    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid input: currentSkills and targetRoleId required', code: 'VALIDATION_ERROR' },
        { status: 400 }
      );
    }

    const { currentSkills, targetRoleId } = validation.data;
    
    const targetRole = JOB_CATEGORIES.find(job => job.id === targetRoleId);
    if (!targetRole) {
      return NextResponse.json(
        { error: 'Target role not found', code: 'NOT_FOUND' },
        { status: 404 }
      );
    }

    const currentSkillsLower = new Set(currentSkills.map(s => s.toLowerCase()));
    const gaps = targetRole.requiredSkills.filter(
      skill => !currentSkillsLower.has(skill.toLowerCase())
    );

    const resources = gaps.map(skill => 
      SKILL_RESOURCES[skill] || `${skill} - General Udemy/Coursera course (2-3 weeks)`
    );

    let estimatedTime: string;
    const gapCount = gaps.length;
    if (gapCount === 0) estimatedTime = 'Ready to apply now';
    else if (gapCount <= 2) estimatedTime = '2-4 weeks';
    else if (gapCount <= 4) estimatedTime = '1-2 months';
    else estimatedTime = '3-4 months';

    return NextResponse.json({ gaps, resources, estimatedTime });
  } catch {
    return NextResponse.json(
      { error: 'Internal server error', code: 'INTERNAL_ERROR' },
      { status: 500 }
    );
  }
}