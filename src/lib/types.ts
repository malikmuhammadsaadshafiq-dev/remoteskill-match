export interface Skill {
  id: string;
  name: string;
  type: 'soft' | 'hard';
  categoryMappings: string[];
}

export interface JobCategory {
  id: string;
  title: string;
  description: string;
  requiredSkills: string[];
  probabilityScore: number;
}

export interface Platform {
  id: string;
  name: string;
  url: string;
  difficulty: 'Easy Start' | 'Experience Required';
  category: string;
  affiliateCode: string;
}

export interface UserAssessment {
  id: string;
  userId: string;
  skills: string[];
  createdAt: string;
  topMatches: string[];
}

export interface MatchResult {
  id: string;
  assessmentId: string;
  jobCategoryId: string;
  matchScore: number;
  rank: number;
}

export interface Roadmap {
  id: string;
  userId: string;
  jobTypeId: string;
  milestones: object[];
  startDate: string;
  endDate: string;
}

export interface ShareToken {
  token: string;
  resultsData: object;
  createdAt: string;
  expiresAt: string;
  viewCount: number;
}