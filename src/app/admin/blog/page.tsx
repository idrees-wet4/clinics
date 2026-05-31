'use client'

import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, X, Loader2 } from 'lucide-react'

interface BlogPost {
  id: string
  title: string
  excerpt: string
  content?: string
  category: string
  readTime: string
  icon: string
  date: string
  featured: boolean
  active: boolean
}

const emptyForm = { title: '', excerpt: '', content: '', category: 'عام', readTime: '3 دقائق', icon: 'FileText', featured: false, active: true }

export default function AdminBlog() {
  const [items, setItems] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState<BlogPost | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)

  async function load() {
    setLoading(true)
    try {
      const res = await fetch('/api/admin/blog')
      if (!res.ok) return
      const data = await res.json()
      setItems(Array.isArray(data) ? data : [])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const ctrl = new AbortController()
    fetch('/api/admin/blog', { signal: ctrl.signal })
      .then(res => res.ok ? res.json() : null)
      .then(data => { if (data) setItems(Array.isArray(data) ? data : []) })
      .catch(() => {})
      .finally(() => setLoading(false))
    return () => ctrl.abort()
  }, [])

  function openAdd() { setEditing(null); setForm(emptyForm); setShowModal(true) }

  function openEdit(item: BlogPost) {
    setEditing(item)
    setForm({ title: item.title, excerpt: item.excerpt, content: item.content || '', category: item.category, readTime: item.readTime, icon: item.icon, featured: item.featured, active: item.active })
    setShowModal(true)
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    try {
      const url = editing ? `/api/admin/blog/${editing.id}` : '/api/admin/blog'
      const method = editing ? 'PUT' : 'POST'
      const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      if (!res.ok) { alert('فشل الحفظ'); return }
      setShowModal(false)
      await load()
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('هل أنت متأكد من حذف هذا المقال؟')) return
    const res = await fetch(`/api/admin/blog/${id}`, { method: 'DELETE' })
    if (!res.ok) { alert('فشل الحذف'); return }
    await load()
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">المقالات</h1>
        <button onClick={openAdd} className="flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700">
          <Plus className="h-4 w-4" /> إضافة مقال
        </button>
      </div>

      <div className="overflow-hidden rounded-xl bg-white shadow-sm">
        <table className="w-full text-right text-sm">
          <thead className="border-b bg-gray-50">
            <tr>
              <th className="px-4 py-3 font-medium text-gray-600">العنوان</th>
              <th className="px-4 py-3 font-medium text-gray-600">التصنيف</th>
              <th className="px-4 py-3 font-medium text-gray-600">التاريخ</th>
              <th className="px-4 py-3 font-medium text-gray-600">الحالة</th>
              <th className="px-4 py-3 font-medium text-gray-600">خيارات</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {loading ? (
              <tr><td colSpan={5} className="px-4 py-8 text-center text-gray-400">جاري التحميل...</td></tr>
            ) : items.length === 0 ? (
              <tr><td colSpan={5} className="px-4 py-8 text-center text-gray-400">لا توجد مقالات</td></tr>
            ) : items.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">{item.title}</td>
                <td className="px-4 py-3"><span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-xs text-sky-700">{item.category}</span></td>
                <td className="px-4 py-3 text-gray-500">{item.date}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${item.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                    {item.active ? 'منشور' : 'مسودة'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button onClick={() => openEdit(item)} className="rounded-lg p-1.5 text-blue-600 hover:bg-blue-50"><Pencil className="h-4 w-4" /></button>
                    <button onClick={() => handleDelete(item.id)} className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setShowModal(false)}>
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold">{editing ? 'تعديل مقال' : 'إضافة مقال'}</h2>
              <button onClick={() => setShowModal(false)}><X className="h-5 w-5 text-gray-400" /></button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label htmlFor="blog-title" className="mb-1 block text-sm font-medium text-gray-700">العنوان</label>
                <input id="blog-title" name="title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-sky-500" />
              </div>
              <div>
                <label htmlFor="blog-excerpt" className="mb-1 block text-sm font-medium text-gray-700">نص مختصر</label>
                <textarea id="blog-excerpt" name="excerpt" value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} required rows={2} className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-sky-500" />
              </div>
              <div>
                <label htmlFor="blog-content" className="mb-1 block text-sm font-medium text-gray-700">المحتوى (كامل)</label>
                <textarea id="blog-content" name="content" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} rows={5} className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-sky-500" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="blog-category" className="mb-1 block text-sm font-medium text-gray-700">التصنيف</label>
                  <input id="blog-category" name="category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-sky-500" />
                </div>
                <div>
                  <label htmlFor="blog-readTime" className="mb-1 block text-sm font-medium text-gray-700">وقت القراءة</label>
                  <input id="blog-readTime" name="readTime" value={form.readTime} onChange={(e) => setForm({ ...form, readTime: e.target.value })} className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-sky-500" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="blog-icon" className="mb-1 block text-sm font-medium text-gray-700">الأيقونة</label>
                  <input id="blog-icon" name="icon" value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-sky-500" />
                </div>
                <div>
                  <label htmlFor="blog-active" className="mb-1 block text-sm font-medium text-gray-700">الحالة</label>
                  <select id="blog-active" name="active" value={form.active ? 'true' : 'false'} onChange={(e) => setForm({ ...form, active: e.target.value === 'true' })} className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-sky-500">
                    <option value="true">منشور</option>
                    <option value="false">مسودة</option>
                  </select>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="featured" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} className="rounded border-gray-300" />
                <label htmlFor="featured" className="text-sm text-gray-700">مقال مميز</label>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="rounded-lg border px-4 py-2 text-sm text-gray-600 hover:bg-gray-50">إلغاء</button>
                <button type="submit" disabled={saving} className="flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-sm text-white hover:bg-sky-700 disabled:opacity-50">
                  {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                  {editing ? 'حفظ التغييرات' : 'إضافة'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
