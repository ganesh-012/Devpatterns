"use server"

import prisma from "@repo/db/client";
import { slugify } from "../lib/slugify";
import { authOptions } from "../lib/auth";
import { getServerSession } from "next-auth";

export async function createPattern(data: {
  title: string;
  problem: string;
  solution: string;
  code: string;
  tags: { name: string }[];
}) {
  const slug = slugify(data.title);
  const tagNames = data.tags.map(tag => tag.name);
  
  const session = await getServerSession(authOptions)

  if (!session?.user?.id) {
    throw new Error("Unauthorized")
  }

  console.log(data,'in the server action')
  const pattern = await prisma.pattern.create({
    data: {
      title: data.title,
      slug,
      problem: data.problem,
      solution: data.solution,
      code: data.code,
      tags: tagNames,
      userId : session.user.id
    },
  });

  return pattern;
}
