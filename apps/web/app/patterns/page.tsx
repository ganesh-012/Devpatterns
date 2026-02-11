import Link from "next/link";
import { getPatterns } from "../lib/patterns";
import { Pattern } from "../lib/patterns";
import Searchbar from "@/components/Searchbar";
import { Suspense } from "react"

export default async function Patterns({ query } : { query : string}) {

  const patterns: Pattern[] = await getPatterns();

  console.log(query, "query in the patterns page");

  const filteredPatterns =
    query === ""
      ? patterns
      : patterns.filter((pattern: Pattern) => pattern.tags.includes(query));
  console.log(filteredPatterns.length, "filteredpaterns in patterns page");

  return (
    <>
      <Suspense fallback={<div>Loading search...</div>}>
        <Searchbar />
      </Suspense>
      <div className="bg-white py-10">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {filteredPatterns.length === 0 ? (
            <p className="text-center text-gray-500">No patterns found.</p>
          ) : (
            <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 lg:mx-0 lg:max-w-none lg:grid-cols-3">
              {filteredPatterns.map((pattern: Pattern) => (
                <article
                  key={pattern.id}
                  className="flex flex-col justify-between rounded-2xl border border-gray-300 p-6 shadow-sm  transition hover:shadow-lg"
                >
                  {/* Title + solution */}
                  <div className="group relative">
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-indigo-600">
                      <Link href={`/patterns/${pattern.slug}`}>
                        <span className="absolute inset-0" />
                        {pattern.title}
                      </Link>
                    </h3>

                    <p className="mt-4 line-clamp-4 text-sm text-gray-600">
                      {pattern.solution}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {pattern.tags.map((tag : string) => (
                      <span
                        key={tag}
                        className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="mt-6">
                    <Link
                      href={`/patterns/${pattern.slug}`}
                      className="inline-flex items-center text-sm font-semibold text-indigo-600 hover:text-indigo-500"
                    >
                      See more →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}