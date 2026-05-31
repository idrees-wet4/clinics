'use client'

import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, X, Loader2 } from 'lucide-react'

interface FAQ {
  id: string
  question: string
  answer: string
  category: string
  order: number
}

const emptyForm = { question: '', answer: '', category: 'عام', order: 0 }

export default function AdminFAQs() {
  const [items, setItems] = useState<FAQ[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState<FAQ | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)

  async function load() {
    setLoading(true)
    try {
      const res = await fetch('/api/admin/faqs')
      if (!res.ok) return
      const data = await res.json()
      setItems(Array.isArray(data) ? data : [])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const ctrl = new AbortController()
    fetch('/api/admin/faqs', { signal: ctrl.signal })
      .then(res => res.ok ? res.json() : null)
      .then(data => { if (data) setItems(Array.isArray(data) ? data : []) })
      .catch(() => {})
      .finally(() => setLoading(false))
    return () => ctrl.abort()
  }, [])

  function openAdd() { setEditing(null); setForm(emptyForm); setShowModal(true) }

  function openEdit(item: FAQ) {
    setEditing(item)
    setForm({ question: item.question, answer: item.answer, category: item.category, order: item.order })
    setShowModal(true)
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    try {
      const url = editing ? `/api/admin/faqs/${editing.id}` : '/api/admin/faqs'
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
    if (!confirm('هل أنت متأكد من حذف هذا السؤال؟')) return
    const res = await fetch(`/api/admin/faqs/${id}`, { method: 'DELETE' })
    if (!res.ok) { alert('فشل الحذف'); return }
    await load()
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">الأسئلة الشائعة</h1>
        <button onClick={openAdd} className="flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700">
          <Plus className="h-4 w-4" /> إضافة سؤال
        </button>
      </div>

      <div className="overflow-hidden rounded-xl bg-white shadow-sm">
        <table className="w-full text-right text-sm">
          <thead className="border-b bg-gray-50">
            <tr>
              <th className="px-4 py-3 font-medium text-gray-600">الترتيب</th>
              <th className="px-4 py-3 font-medium text-gray-600">السؤال</th>
              <th className="px-4 py-3 font-medium text-gray-600">التصنيف</th>
              <th className="px-4 py-3 font-medium text-gray-600">خيارات</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {loading ? (
              <tr><td colSpan={4} className="px-4 py-8 text-center text-gray-400">جاري التحميل...</td></tr>
            ) : items.length === 0 ? (
              <tr><td colSpan={4} className="px-4 py-8 text-center text-gray-400">لا توجد أسئلة</td></tr>
            ) : items.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">{item.order}</td>
                <td className="px-4 py-3 font-medium">{item.question}</td>
                <td className="px-4 py-3"><span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-xs text-sky-700">{item.category}</span></td>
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
              <h2 className="text-lg font-bold">{editing ? 'تعديل سؤال' : 'إضافة سؤال'}</h2>
              <button onClick={() => setShowModal(false)}><X className="h-5 w-5 text-gray-400" /></button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label htmlFor="faq-question" className="mb-1 block text-sm font-medium text-gray-700">السؤال</label>
                <input id="faq-question" name="question" value={form.question} onChange={(e) => setForm({ ...form, question: e.target.value })} required className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-sky-500" />
              </div>
              <div>
                <label htmlFor="faq-answer" className="mb-1 block text-sm font-medium text-gray-700">الإجابة</label>
                <textarea id="faq-answer" name="answer" value={form.answer} onChange={(e) => setForm({ ...form, answer: e.target.value })} required rows={4} className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-sky-500" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="faq-category" className="mb-1 block text-sm font-medium text-gray-700">التصنيف</label>
                  <input id="faq-category" name="category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-sky-500" />
                </div>
                <div>
                  <label htmlFor="faq-order" className="mb-1 block text-sm font-medium text-gray-700">الترتيب</label>
                  <input id="faq-order" name="order" type="number" value={form.order} onChange={(e) => setForm({ ...form, order: Number(e.target.value) })} className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-sky-500" />
                </div>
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
