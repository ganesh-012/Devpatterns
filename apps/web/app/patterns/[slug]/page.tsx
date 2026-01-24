import prisma from "@repo/db/client"

export default async function PatternDetail({ params }: {params : {slug : string}}) {
  const { slug } = await params;

  const pattern: any = await prisma.pattern.findUnique({
    where: {
      slug
    },
  })

  return (
    <div className="mx-auto max-w-3xl px-6 py-10 shadow-lg mt-5">
      <h1 className="text-3xl font-bold tracking-tight text-gray-900">
        {pattern.title}
      </h1>

      {/* Tags */}
      <div className="mt-4 flex flex-wrap gap-2">
        {pattern.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600"
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* Problem */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-gray-900">Problem</h2>
        <p className="mt-3 text-gray-700 whitespace-pre-line">
          {pattern.problem}
        </p>
      </section>

      {/* Solution */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-gray-900">Solution</h2>
        <p className="mt-3 text-gray-700 whitespace-pre-line">
          {pattern.solution}
        </p>
      </section>

      {/* Code */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-gray-900">Code</h2>
        <pre className="mt-4 overflow-x-auto rounded-lg bg-gray-900 p-4 text-sm text-gray-100">
          <code>{pattern.code}</code>
        </pre>
      </section>
    </div>
  )
}
