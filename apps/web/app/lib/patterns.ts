import prisma from "@repo/db/client"

export interface Pattern {
  id: string;
  title: string;
  slug: string;
  problem: string;
  solution: string;
  code: string;
  usage: string | null;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  userId: string;
};

export async function getPatterns(){
  const patterns: Pattern[] = await prisma.pattern.findMany({
    orderBy: { createdAt: "desc" },
  })
  return patterns
}
