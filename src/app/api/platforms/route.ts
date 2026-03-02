import { NextResponse } from 'next/server';
import { z } from 'zod';

const querySchema = z.object({
  difficulty: z.enum(['Easy Start', 'Experience Required']).optional(),
  category: z.string().optional(),
});

// TODO: Replace with database query
const PLATFORMS = Array.from({ length: 250 }, (_, i) => {
  const cats = ['Writing', 'Design', 'Development', 'Marketing', 'VA', 'Data', 'Support'];
  const cat = cats[i % cats.length];
  return {
    id: `plat_${i}`,
    name: `${cat} Platform ${i}`,
    url: `https://${cat.toLowerCase().replace(/\s/g, '')}${i}.com`,
    difficulty: i % 3 === 0 ? 'Experience Required' : 'Easy Start' as const,
    category: cat,
    affiliateCode: `ref${i}`
  };
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const params = {
    difficulty: searchParams.get('difficulty') || undefined,
    category: searchParams.get('category') || undefined,
  };
  
  const result = querySchema.safeParse(params);
  if (!result.success) {
    return NextResponse.json({ error: 'Invalid parameters', code: 'VALIDATION_ERROR' }, { status: 400 });
  }
  
  const { difficulty, category } = result.data;
  
  // Real filtering logic
  const filtered = PLATFORMS.filter(p => 
    (!difficulty || p.difficulty === difficulty) && 
    (!category || p.category.toLowerCase() === category.toLowerCase())
  );
  
  const platforms = filtered.map(({ affiliateCode, ...rest }) => rest);
  
  return NextResponse.json({ platforms });
}