'use client'

import { useEffect, useState } from 'react'
import { Loader2, Save } from 'lucide-react'

export default function AdminSettings() {
  const [settings, setSettings] = useState<Record<string, unknown>>({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  async function load() {
    setLoading(true)
    try {
      const res = await fetch('/api/admin/settings')
      const data = await res.json()
      setSettings(data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const ctrl = new AbortController()
    fetch('/api/admin/settings', { signal: ctrl.signal })
      .then(res => res.ok ? res.json() : null)
      .then(data => { if (data) setSettings(data) })
      .catch(() => {})
      .finally(() => setLoading(false))
    return () => ctrl.abort()
  }, [])

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setMessage('')
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      })
      if (res.ok) {
        setMessage('تم حفظ الإعدادات بنجاح')
      } else {
        setMessage('فشل حفظ الإعدادات')
      }
    } catch {
      setMessage('حدث خطأ')
    } finally {
      setSaving(false)
      setTimeout(() => setMessage(''), 3000)
    }
  }

  async function handleSeed() {
    if (!confirm('هل تريد تعبئة قاعدة البيانات بالبيانات الافتراضية؟ (لن يتم إضافة بيانات مكررة)')) return
    setSaving(true)
    try {
      const res = await fetch('/api/admin/seed', { method: 'POST' })
      const data = await res.json()
      if (data.success) {
        setMessage('تم تعبئة البيانات بنجاح')
        await load()
      } else {
        setMessage('فشل تعبئة البيانات')
      }
    } catch {
      setMessage('حدث خطأ')
    } finally {
      setSaving(false)
      setTimeout(() => setMessage(''), 3000)
    }
  }

  const excludeKeys = ['whyChooseUs']

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">إعدادات العيادة</h1>
        <button
          onClick={handleSeed}
          disabled={saving}
          className="rounded-lg border border-sky-600 px-4 py-2 text-sm font-medium text-sky-600 hover:bg-sky-50 disabled:opacity-50"
        >
          تعبئة البيانات الافتراضية
        </button>
      </div>

      {message && (
        <div className="mb-4 rounded-lg bg-green-50 px-4 py-2.5 text-sm text-green-700">
          {message}
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-gray-400" /></div>
      ) : (
        <form onSubmit={handleSave} className="space-y-4">
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <div className="grid gap-4 md:grid-cols-2">
              {Object.entries(settings).map(([key, value]) => {
                if (excludeKeys.includes(key)) return null
                const displayValue = typeof value === 'object' ? JSON.stringify(value, null, 2) : String(value ?? '')
                return (
                  <div key={key}>
                    <label htmlFor={`setting-${key}`} className="mb-1 block text-sm font-medium text-gray-700">{key}</label>
                        {typeof value === 'object' && value !== null ? (
                          <textarea
                            id={`setting-${key}`}
                            name={`setting-${key}`}
                            value={displayValue}
                            onChange={(e) => setSettings({ ...settings, [key]: e.target.value })}
                            rows={4}
                            className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-sky-500 font-mono"
                          />
                        ) : (
                          <input
                            id={`setting-${key}`}
                            name={`setting-${key}`}
                            value={displayValue}
                            onChange={(e) => setSettings({ ...settings, [key]: e.target.value })}
                            className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-sky-500"
                          />
                        )}
                  </div>
                )
              })}
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 rounded-lg bg-sky-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-sky-700 disabled:opacity-50"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              حفظ الإعدادات
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
