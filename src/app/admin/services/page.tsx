'use client'

import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, X, Loader2 } from 'lucide-react'

interface Service {
  id: string
  title: string
  desc: string
  icon: string
  badge?: string
  active: boolean
  order: number
}

const emptyForm = { title: '', desc: '', icon: 'Tooth', badge: '', active: true, order: 0 }

export default function AdminServices() {
  const [items, setItems] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState<Service | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)

  async function load() {
    setLoading(true)
    try {
      const res = await fetch('/api/admin/services')
      if (!res.ok) return
      const data = await res.json()
      setItems(Array.isArray(data) ? data : [])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const ctrl = new AbortController()
    fetch('/api/admin/services', { signal: ctrl.signal })
      .then(res => res.ok ? res.json() : null)
      .then(data => { if (data) setItems(Array.isArray(data) ? data : []) })
      .catch(() => {})
      .finally(() => setLoading(false))
    return () => ctrl.abort()
  }, [])

  function openAdd() { setEditing(null); setForm(emptyForm); setShowModal(true) }

  function openEdit(item: Service) {
    setEditing(item)
    setForm({ title: item.title, desc: item.desc, icon: item.icon, badge: item.badge || '', active: item.active, order: item.order })
    setShowModal(true)
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    try {
      const url = editing ? `/api/admin/services/${editing.id}` : '/api/admin/services'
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
    if (!confirm('هل أنت متأكد من حذف هذه الخدمة؟')) return
    const res = await fetch(`/api/admin/services/${id}`, { method: 'DELETE' })
    if (!res.ok) { alert('فشل الحذف'); return }
    await load()
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">الخدمات</h1>
        <button onClick={openAdd} className="flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700">
          <Plus className="h-4 w-4" /> إضافة خدمة
        </button>
      </div>

      <div className="overflow-hidden rounded-xl bg-white shadow-sm">
        <table className="w-full text-right text-sm">
          <thead className="border-b bg-gray-50">
            <tr>
              <th className="px-4 py-3 font-medium text-gray-600">الترتيب</th>
              <th className="px-4 py-3 font-medium text-gray-600">العنوان</th>
              <th className="px-4 py-3 font-medium text-gray-600">الوصف</th>
              <th className="px-4 py-3 font-medium text-gray-600">الحالة</th>
              <th className="px-4 py-3 font-medium text-gray-600">خيارات</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {loading ? (
              <tr><td colSpan={5} className="px-4 py-8 text-center text-gray-400">جاري التحميل...</td></tr>
            ) : items.length === 0 ? (
              <tr><td colSpan={5} className="px-4 py-8 text-center text-gray-400">لا توجد خدمات</td></tr>
            ) : items.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">{item.order}</td>
                <td className="px-4 py-3 font-medium">{item.title}</td>
                <td className="max-w-xs truncate px-4 py-3 text-gray-500">{item.desc}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${item.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                    {item.active ? 'نشط' : 'غير نشط'}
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
              <h2 className="text-lg font-bold">{editing ? 'تعديل خدمة' : 'إضافة خدمة'}</h2>
              <button onClick={() => setShowModal(false)}><X className="h-5 w-5 text-gray-400" /></button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label htmlFor="service-title" className="mb-1 block text-sm font-medium text-gray-700">العنوان</label>
                <input id="service-title" name="title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-sky-500" />
              </div>
              <div>
                <label htmlFor="service-desc" className="mb-1 block text-sm font-medium text-gray-700">الوصف</label>
                <textarea id="service-desc" name="desc" value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} required rows={3} className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-sky-500" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="service-icon" className="mb-1 block text-sm font-medium text-gray-700">الأيقونة</label>
                  <input id="service-icon" name="icon" value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-sky-500" />
                </div>
                <div>
                  <label htmlFor="service-badge" className="mb-1 block text-sm font-medium text-gray-700">الوسم (اختياري)</label>
                  <input id="service-badge" name="badge" value={form.badge} onChange={(e) => setForm({ ...form, badge: e.target.value })} className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-sky-500" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="service-order" className="mb-1 block text-sm font-medium text-gray-700">الترتيب</label>
                  <input id="service-order" name="order" type="number" value={form.order} onChange={(e) => setForm({ ...form, order: Number(e.target.value) })} className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-sky-500" />
                </div>
                <div>
                  <label htmlFor="service-active" className="mb-1 block text-sm font-medium text-gray-700">الحالة</label>
                  <select id="service-active" name="active" value={form.active ? 'true' : 'false'} onChange={(e) => setForm({ ...form, active: e.target.value === 'true' })} className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-sky-500">
                    <option value="true">نشط</option>
                    <option value="false">غير نشط</option>
                  </select>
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
