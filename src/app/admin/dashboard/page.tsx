'use client'

import { useEffect, useState } from 'react'
import { Stethoscope, UserRound, FileText, CalendarCheck, MessageSquare, HelpCircle } from 'lucide-react'

interface Stat {
  label: string
  value: string
  icon: React.ElementType
  color: string
  href: string
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<{ label: string; count: number }[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadStats() {
      try {
        const endpoints = [
          { label: 'الخدمات', url: '/api/admin/services' },
          { label: 'الأطباء', url: '/api/admin/doctors' },
          { label: 'المقالات', url: '/api/admin/blog' },
          { label: 'الحجوزات', url: '/api/admin/appointments' },
          { label: 'آراء المرضى', url: '/api/admin/testimonials' },
          { label: 'الأسئلة', url: '/api/admin/faqs' },
        ]
        const results = await Promise.all(
          endpoints.map(async (ep) => {
            try {
              const res = await fetch(ep.url)
              const data = await res.json()
              return { label: ep.label, count: Array.isArray(data) ? data.length : 0 }
            } catch {
              return { label: ep.label, count: 0 }
            }
          })
        )
        setStats(results)
      } finally {
        setLoading(false)
      }
    }
    loadStats()
  }, [])

  const icons: React.ElementType[] = [Stethoscope, UserRound, FileText, CalendarCheck, MessageSquare, HelpCircle]
  const colors = ['#0ea5e9', '#8b5cf6', '#f59e0b', '#ef4444', '#10b981', '#f97316']

  const statCards: Stat[] = stats.map((s, i) => ({
    label: s.label,
    value: loading ? '...' : String(s.count),
    icon: icons[i],
    color: colors[i],
    href: `/admin/${['services', 'doctors', 'blog', 'appointments', 'testimonials', 'faqs'][i]}`,
  }))

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-gray-900">لوحة التحكم</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {statCards.map((stat) => (
          <a
            key={stat.label}
            href={stat.href}
            className="flex items-center gap-4 rounded-xl bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
          >
            <div
              className="flex h-12 w-12 items-center justify-center rounded-xl"
              style={{ backgroundColor: stat.color + '15' }}
            >
              <stat.icon className="h-6 w-6" style={{ color: stat.color }} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}
