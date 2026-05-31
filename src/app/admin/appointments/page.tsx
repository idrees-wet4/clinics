'use client'

import { useEffect, useState } from 'react'
import { Trash2, Loader2 } from 'lucide-react'

interface Appointment {
  id: string
  name: string
  phone: string
  service: string
  date: string
  time: string
  message: string
  status: string
  createdAt: string
}

const statuses = ['جديد', 'مؤكد', 'ملغي', 'مكتمل']
const statusColors: Record<string, string> = {
  'جديد': 'bg-blue-100 text-blue-700',
  'مؤكد': 'bg-green-100 text-green-700',
  'ملغي': 'bg-red-100 text-red-700',
  'مكتمل': 'bg-gray-100 text-gray-700',
}

export default function AdminAppointments() {
  const [items, setItems] = useState<Appointment[]>([])
  const [loading, setLoading] = useState(true)

  async function load() {
    setLoading(true)
    try {
      const res = await fetch('/api/admin/appointments')
      if (!res.ok) return
      const data = await res.json()
      setItems(Array.isArray(data) ? data : [])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const ctrl = new AbortController()
    fetch('/api/admin/appointments', { signal: ctrl.signal })
      .then(res => res.ok ? res.json() : null)
      .then(data => { if (data) setItems(Array.isArray(data) ? data : []) })
      .catch(() => {})
      .finally(() => setLoading(false))
    return () => ctrl.abort()
  }, [])

  async function updateStatus(id: string, status: string) {
    const res = await fetch(`/api/admin/appointments/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    })
    if (!res.ok) { alert('فشل تحديث الحالة'); return }
    await load()
  }

  async function handleDelete(id: string) {
    if (!confirm('هل أنت متأكد من حذف هذا الحجز؟')) return
    const res = await fetch(`/api/admin/appointments/${id}`, { method: 'DELETE' })
    if (!res.ok) { alert('فشل الحذف'); return }
    await load()
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-gray-900">الحجوزات</h1>

      <div className="overflow-hidden rounded-xl bg-white shadow-sm">
        <table className="w-full text-right text-sm">
          <thead className="border-b bg-gray-50">
            <tr>
              <th className="px-4 py-3 font-medium text-gray-600">الاسم</th>
              <th className="px-4 py-3 font-medium text-gray-600">الهاتف</th>
              <th className="px-4 py-3 font-medium text-gray-600">الخدمة</th>
              <th className="px-4 py-3 font-medium text-gray-600">التاريخ</th>
              <th className="px-4 py-3 font-medium text-gray-600">الوقت</th>
              <th className="px-4 py-3 font-medium text-gray-600">الحالة</th>
              <th className="px-4 py-3 font-medium text-gray-600">خيارات</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {loading ? (
              <tr><td colSpan={7} className="px-4 py-8 text-center text-gray-400"><Loader2 className="mx-auto h-5 w-5 animate-spin" /></td></tr>
            ) : items.length === 0 ? (
              <tr><td colSpan={7} className="px-4 py-8 text-center text-gray-400">لا توجد حجوزات</td></tr>
            ) : items.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">{item.name}</td>
                <td className="px-4 py-3" dir="ltr">{item.phone}</td>
                <td className="px-4 py-3 text-gray-500">{item.service}</td>
                <td className="px-4 py-3 text-gray-500">{item.date}</td>
                <td className="px-4 py-3 text-gray-500">{item.time}</td>
                <td className="px-4 py-3">
                  <select
                    id={`status-${item.id}`}
                    name={`status-${item.id}`}
                    value={item.status}
                    onChange={(e) => updateStatus(item.id, e.target.value)}
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium outline-none ${statusColors[item.status] || 'bg-gray-100 text-gray-500'}`}
                  >
                    {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => handleDelete(item.id)} className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"><Trash2 className="h-4 w-4" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
