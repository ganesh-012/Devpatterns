import prisma from "@repo/db/client"

export async function getPatterns() {
  return prisma.pattern.findMany({
    orderBy: { createdAt: "desc" },
  })
}
