import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  skills: z.array(z.string().min(1)).min(1),
  skillType: z.enum(["soft", "hard"])
});

// TODO: replace with DB query
const jobCategories = [
  { id: "cat-1", title: "Remote Customer Support", description: "Handle inquiries via chat/email", requiredSkills: ["communication", "empathy", "problem-solving", "typing"], probabilityScore: 0.85 },
  { id: "cat-2", title: "Virtual Assistant", description: "Executive administrative support", requiredSkills: ["organization", "time-management", "email", "scheduling"], probabilityScore: 0.75 },
  { id: "cat-3", title: "Content Writer", description: "Blog and marketing copy creation", requiredSkills: ["writing", "seo", "research", "editing"], probabilityScore: 0.70 },
  { id: "cat-4", title: "Junior Developer", description: "Entry-level software development", requiredSkills: ["javascript", "problem-solving", "git", "html"], probabilityScore: 0.65 },
  { id: "cat-5", title: "Data Entry Specialist", description: "Process and manage data records", requiredSkills: ["typing", "attention-to-detail", "excel", "organization"], probabilityScore: 0.90 }
];

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { skills, skillType } = schema.parse(body);
    
    const normalizedSkills = skills.map(s => s.toLowerCase().trim());
    const scores: Record<string, number> = {};
    
    jobCategories.forEach(cat => {
      const matches = cat.requiredSkills.filter(req => 
        normalizedSkills.some(user => 
          user.includes(req.toLowerCase()) || req.toLowerCase().includes(user)
        )
      ).length;
      
      const coverage = matches / cat.requiredSkills.length;
      const typeBoost = skillType === "soft" && cat.title.includes("Support") ? 1.15 : 1.0;
      const finalScore = Math.min(100, Math.round(coverage * 100 * typeBoost * cat.probabilityScore));
      
      if (finalScore >= 25) scores[cat.id] = finalScore;
    });

    const matchedCategories = Object.entries(scores)
      .sort(([,a], [,b]) => b - a)
      .map(([id]) => id);

    return NextResponse.json({ matchedCategories, scores });
  } catch (error) {
    return NextResponse.json(
      { error: "Invalid input: skills array and skillType required", code: "VALIDATION_ERROR" },
      { status: 400 }
    );
  }
}