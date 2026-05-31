import { adminDb } from "@/lib/firebase-admin"
import Icon from "@/components/Icon"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "المقالات",
  description: "مقالات طبية عن صحة الأسنان، زراعة الأسنان، التقويم، التبييض، وأحدث التقنيات في طب الأسنان",
}

interface BlogPost {
  title: string
  excerpt: string
  category: string
  readTime: string
  icon: string
  date: string
  active: boolean
}

async function getPosts(): Promise<(BlogPost & { id: string })[]> {
  if (!adminDb) return []
  try {
    const snapshot = await adminDb.collection("blog").orderBy("date", "desc").get()
    return snapshot.docs
      .map((doc) => ({ id: doc.id, ...doc.data() } as BlogPost & { id: string }))
      .filter((p) => p.active)
  } catch {
    return []
  }
}

export default async function BlogPage() {
  const posts = await getPosts()

  return (
    <section className="bg-gradient-to-b from-white to-sky-50 px-4 py-16 md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">المقالات</h1>
          <p className="mx-auto max-w-2xl text-gray-600">
            مقالات طبية تثقيفية عن صحة الأسنان وأحدث التقنيات في عالم طب الأسنان
          </p>
        </div>

        {posts.length === 0 ? (
          <p className="text-center text-gray-400">لا توجد مقالات متاحة حالياً</p>
        ) : (
          <div className="grid gap-6 justify-center grid-cols-[repeat(auto-fill,minmax(280px,1fr))]">
            {posts.map((post) => (
              <article
                key={post.id}
                className="group rounded-2xl bg-white p-6 shadow-md transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-100 text-sky-600">
                    <Icon name={post.icon} className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-xs text-sky-700">
                      {post.category}
                    </span>
                    <span className="mr-2 text-xs text-gray-400">{post.readTime}</span>
                  </div>
                </div>
                <h3 className="mb-2 text-lg font-bold text-gray-900 group-hover:text-sky-600 transition-colors">
                  {post.title}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-gray-600">{post.excerpt}</p>
                <div className="flex items-center justify-between border-t pt-4 text-xs text-gray-400">
                  <span>{post.date}</span>
                  <Link
                    href={`/blog/${post.id}`}
                    className="font-medium text-sky-600 hover:text-sky-700 transition-colors"
                  >
                    اقرأ المزيد ←
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
