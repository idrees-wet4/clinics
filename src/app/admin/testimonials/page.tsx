'use client'

import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, X, Loader2 } from 'lucide-react'

interface Testimonial {
  id: string
  name: string
  text: string
  stars: number
  date: string
  service: string
  active: boolean
}

const emptyForm = { name: '', text: '', stars: 5, date: '', service: '', active: true }

export default function AdminTestimonials() {
  const [items, setItems] = useState<Testimonial[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState<Testimonial | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)

  async function load() {
    setLoading(true)
    try {
      const res = await fetch('/api/admin/testimonials')
      if (!res.ok) return
      const data = await res.json()
      setItems(Array.isArray(data) ? data : [])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const ctrl = new AbortController()
    fetch('/api/admin/testimonials', { signal: ctrl.signal })
      .then(res => res.ok ? res.json() : null)
      .then(data => { if (data) setItems(Array.isArray(data) ? data : []) })
      .catch(() => {})
      .finally(() => setLoading(false))
    return () => ctrl.abort()
  }, [])

  function openAdd() { setEditing(null); setForm(emptyForm); setShowModal(true) }

  function openEdit(item: Testimonial) {
    setEditing(item)
    setForm({ name: item.name, text: item.text, stars: item.stars, date: item.date, service: item.service, active: item.active })
    setShowModal(true)
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    try {
      const url = editing ? `/api/admin/testimonials/${editing.id}` : '/api/admin/testimonials'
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
    if (!confirm('هل أنت متأكد من حذف هذا الرأي؟')) return
    const res = await fetch(`/api/admin/testimonials/${id}`, { method: 'DELETE' })
    if (!res.ok) { alert('فشل الحذف'); return }
    await load()
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">آراء المرضى</h1>
        <button onClick={openAdd} className="flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700">
          <Plus className="h-4 w-4" /> إضافة رأي
        </button>
      </div>

      <div className="overflow-hidden rounded-xl bg-white shadow-sm">
        <table className="w-full text-right text-sm">
          <thead className="border-b bg-gray-50">
            <tr>
              <th className="px-4 py-3 font-medium text-gray-600">الاسم</th>
              <th className="px-4 py-3 font-medium text-gray-600">الرأي</th>
              <th className="px-4 py-3 font-medium text-gray-600">التقييم</th>
              <th className="px-4 py-3 font-medium text-gray-600">الخدمة</th>
              <th className="px-4 py-3 font-medium text-gray-600">خيارات</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {loading ? (
              <tr><td colSpan={5} className="px-4 py-8 text-center text-gray-400">جاري التحميل...</td></tr>
            ) : items.length === 0 ? (
              <tr><td colSpan={5} className="px-4 py-8 text-center text-gray-400">لا توجد آراء</td></tr>
            ) : items.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">{item.name}</td>
                <td className="max-w-xs truncate px-4 py-3 text-gray-500">{item.text}</td>
                <td className="px-4 py-3">
                  <span className="text-amber-500">{'★'.repeat(item.stars)}</span>
                </td>
                <td className="px-4 py-3 text-gray-500">{item.service}</td>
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
              <h2 className="text-lg font-bold">{editing ? 'تعديل رأي' : 'إضافة رأي'}</h2>
              <button onClick={() => setShowModal(false)}><X className="h-5 w-5 text-gray-400" /></button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="testimonial-name" className="mb-1 block text-sm font-medium text-gray-700">الاسم</label>
                  <input id="testimonial-name" name="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-sky-500" />
                </div>
                <div>
                  <label htmlFor="testimonial-service" className="mb-1 block text-sm font-medium text-gray-700">الخدمة</label>
                  <input id="testimonial-service" name="service" value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-sky-500" />
                </div>
              </div>
              <div>
                <label htmlFor="testimonial-text" className="mb-1 block text-sm font-medium text-gray-700">نص الرأي</label>
                <textarea id="testimonial-text" name="text" value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} required rows={3} className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-sky-500" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="testimonial-stars" className="mb-1 block text-sm font-medium text-gray-700">التقييم (1-5)</label>
                  <select id="testimonial-stars" name="stars" value={form.stars} onChange={(e) => setForm({ ...form, stars: Number(e.target.value) })} className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-sky-500">
                    {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} نجوم</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="testimonial-date" className="mb-1 block text-sm font-medium text-gray-700">التاريخ</label>
                  <input id="testimonial-date" name="date" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-sky-500" />
                </div>
              </div>
              <div>
                <label htmlFor="testimonial-active" className="mb-1 block text-sm font-medium text-gray-700">الحالة</label>
                <select id="testimonial-active" name="active" value={form.active ? 'true' : 'false'} onChange={(e) => setForm({ ...form, active: e.target.value === 'true' })} className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-sky-500">
                  <option value="true">نشط</option>
                  <option value="false">غير نشط</option>
                </select>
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
