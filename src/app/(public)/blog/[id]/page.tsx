import { adminDb } from "@/lib/firebase-admin"
import Icon from "@/components/Icon"
import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"

interface Props {
  params: Promise<{ id: string }>
}

interface BlogPost {
  title: string
  excerpt: string
  content?: string
  category: string
  readTime: string
  icon: string
  date: string
  active: boolean
}

async function getPost(id: string): Promise<(BlogPost & { id: string }) | null> {
  if (!adminDb) return null
  try {
    const doc = await adminDb.collection("blog").doc(id).get()
    if (!doc.exists) return null
    return { id: doc.id, ...doc.data() } as BlogPost & { id: string }
  } catch {
    return null
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const post = await getPost(id)
  if (!post) return { title: "المقال غير موجود" }
  return { title: post.title, description: post.excerpt }
}

export default async function BlogPostPage({ params }: Props) {
  const { id } = await params
  const post = await getPost(id)

  if (!post || !post.active) notFound()

  return (
    <section className="bg-gradient-to-b from-white to-sky-50 px-4 py-16 md:px-8">
      <div className="mx-auto max-w-3xl">
        <Link href="/blog" className="mb-6 inline-flex items-center gap-1 text-sm text-sky-600 hover:text-sky-700">
          ← العودة إلى المقالات
        </Link>

        <article className="rounded-2xl bg-white p-8 shadow-md">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100 text-sky-600">
              <Icon name={post.icon} className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-sky-50 px-3 py-1 text-xs text-sky-700">{post.category}</span>
                <span className="text-xs text-gray-400">{post.readTime}</span>
              </div>
              <span className="text-xs text-gray-400">{post.date}</span>
            </div>
          </div>

          <h1 className="mb-6 text-2xl font-bold text-gray-900 md:text-3xl">{post.title}</h1>

          <p className="mb-6 text-lg leading-relaxed text-gray-600">{post.excerpt}</p>

          {post.content ? (
            <div className="prose prose-gray max-w-none leading-relaxed text-gray-700">
              {post.content.split('\n').map((paragraph, i) => (
                paragraph.trim() ? <p key={i} className="mb-4">{paragraph}</p> : null
              ))}
            </div>
          ) : (
            <p className="text-gray-400">المحتوى الكامل لهذا المقال قيد الإعداد</p>
          )}
        </article>
      </div>
    </section>
  )
}
