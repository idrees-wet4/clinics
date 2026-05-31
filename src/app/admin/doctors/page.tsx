'use client'

import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, X, Loader2 } from 'lucide-react'

interface Doctor {
  id: string
  name: string
  title: string
  bio: string
  icon: string
  experience: string
  specialties: string[]
  active: boolean
}

const emptyForm = { name: '', title: '', bio: '', icon: 'UserRound', experience: '', specialties: [] as string[], active: true }

export default function AdminDoctors() {
  const [items, setItems] = useState<Doctor[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState<Doctor | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [specialtyInput, setSpecialtyInput] = useState('')

  async function load() {
    setLoading(true)
    try {
      const res = await fetch('/api/admin/doctors')
      if (!res.ok) return
      const data = await res.json()
      setItems(Array.isArray(data) ? data : [])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const ctrl = new AbortController()
    fetch('/api/admin/doctors', { signal: ctrl.signal })
      .then(res => res.ok ? res.json() : null)
      .then(data => { if (data) setItems(Array.isArray(data) ? data : []) })
      .catch(() => {})
      .finally(() => setLoading(false))
    return () => ctrl.abort()
  }, [])

  function openAdd() { setEditing(null); setForm(emptyForm); setShowModal(true) }

  function openEdit(item: Doctor) {
    setEditing(item)
    setForm({ name: item.name, title: item.title, bio: item.bio, icon: item.icon, experience: item.experience, specialties: item.specialties, active: item.active })
    setShowModal(true)
  }

  function addSpecialty() {
    if (specialtyInput.trim() && !form.specialties.includes(specialtyInput.trim())) {
      setForm({ ...form, specialties: [...form.specialties, specialtyInput.trim()] })
      setSpecialtyInput('')
    }
  }

  function removeSpecialty(s: string) {
    setForm({ ...form, specialties: form.specialties.filter((x) => x !== s) })
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    try {
      const url = editing ? `/api/admin/doctors/${editing.id}` : '/api/admin/doctors'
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
    if (!confirm('هل أنت متأكد من حذف هذا الطبيب؟')) return
    const res = await fetch(`/api/admin/doctors/${id}`, { method: 'DELETE' })
    if (!res.ok) { alert('فشل الحذف'); return }
    await load()
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">الأطباء</h1>
        <button onClick={openAdd} className="flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700">
          <Plus className="h-4 w-4" /> إضافة طبيب
        </button>
      </div>

      <div className="overflow-hidden rounded-xl bg-white shadow-sm">
        <table className="w-full text-right text-sm">
          <thead className="border-b bg-gray-50">
            <tr>
              <th className="px-4 py-3 font-medium text-gray-600">الاسم</th>
              <th className="px-4 py-3 font-medium text-gray-600">اللقب</th>
              <th className="px-4 py-3 font-medium text-gray-600">الخبرة</th>
              <th className="px-4 py-3 font-medium text-gray-600">الحالة</th>
              <th className="px-4 py-3 font-medium text-gray-600">خيارات</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {loading ? (
              <tr><td colSpan={5} className="px-4 py-8 text-center text-gray-400">جاري التحميل...</td></tr>
            ) : items.length === 0 ? (
              <tr><td colSpan={5} className="px-4 py-8 text-center text-gray-400">لا يوجد أطباء</td></tr>
            ) : items.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">{item.name}</td>
                <td className="px-4 py-3 text-gray-500">{item.title}</td>
                <td className="px-4 py-3 text-gray-500">{item.experience}</td>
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
              <h2 className="text-lg font-bold">{editing ? 'تعديل طبيب' : 'إضافة طبيب'}</h2>
              <button onClick={() => setShowModal(false)}><X className="h-5 w-5 text-gray-400" /></button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="doctor-name" className="mb-1 block text-sm font-medium text-gray-700">الاسم</label>
                  <input id="doctor-name" name="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-sky-500" />
                </div>
                <div>
                  <label htmlFor="doctor-title" className="mb-1 block text-sm font-medium text-gray-700">اللقب</label>
                  <input id="doctor-title" name="title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-sky-500" />
                </div>
              </div>
                <div>
                  <label htmlFor="doctor-bio" className="mb-1 block text-sm font-medium text-gray-700">نبذة</label>
                  <textarea id="doctor-bio" name="bio" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} required rows={3} className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-sky-500" />
                </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="doctor-experience" className="mb-1 block text-sm font-medium text-gray-700">الخبرة</label>
                  <input id="doctor-experience" name="experience" value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-sky-500" />
                </div>
                <div>
                  <label htmlFor="doctor-icon" className="mb-1 block text-sm font-medium text-gray-700">الأيقونة</label>
                  <input id="doctor-icon" name="icon" value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-sky-500" />
                </div>
              </div>
                <div>
                  <label htmlFor="specialty-input" className="mb-1 block text-sm font-medium text-gray-700">التخصصات</label>
                  <div className="flex gap-2">
                  <input id="specialty-input" name="specialty" value={specialtyInput} onChange={(e) => setSpecialtyInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addSpecialty())} className="flex-1 rounded-lg border px-3 py-2 text-sm outline-none focus:border-sky-500" placeholder="أضف تخصص..." />
                  <button type="button" onClick={addSpecialty} className="rounded-lg bg-gray-100 px-3 py-2 text-sm hover:bg-gray-200">إضافة</button>
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {form.specialties.map((s) => (
                    <span key={s} className="flex items-center gap-1 rounded-full bg-sky-50 px-3 py-1 text-xs text-sky-700">
                      {s}
                      <button type="button" onClick={() => removeSpecialty(s)}><X className="h-3 w-3" /></button>
                    </span>
                  ))}
                </div>
              </div>
                <div>
                  <label htmlFor="doctor-active" className="mb-1 block text-sm font-medium text-gray-700">الحالة</label>
                  <select id="doctor-active" name="active" value={form.active ? 'true' : 'false'} onChange={(e) => setForm({ ...form, active: e.target.value === 'true' })} className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-sky-500">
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
