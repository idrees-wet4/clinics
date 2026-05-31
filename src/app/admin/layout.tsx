'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard, Stethoscope, UserRound, FileText,
  MessageSquare, HelpCircle, CalendarCheck, Settings,
  LogOut, Menu, X,
} from 'lucide-react'

const navItems = [
  { href: '/admin/dashboard', label: 'الإحصائيات', icon: LayoutDashboard },
  { href: '/admin/services', label: 'الخدمات', icon: Stethoscope },
  { href: '/admin/doctors', label: 'الأطباء', icon: UserRound },
  // Blog and Testimonials are hidden as optional modules for the initial release:
  // { href: '/admin/blog', label: 'المقالات', icon: FileText },
  // { href: '/admin/testimonials', label: 'آراء المرضى', icon: MessageSquare },
  { href: '/admin/faqs', label: 'الأسئلة الشائعة', icon: HelpCircle },
  { href: '/admin/appointments', label: 'الحجوزات', icon: CalendarCheck },
  { href: '/admin/settings', label: 'الإعدادات', icon: Settings },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  if (pathname === '/admin/login') return <>{children}</>

  return (
    <div dir="rtl" className="min-h-screen bg-gray-50">
      <aside className={`fixed top-0 right-0 z-40 h-screen w-64 transform bg-white shadow-lg transition-transform duration-200 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : 'translate-x-64'}`}>
        <div className="flex h-16 items-center justify-between border-b px-4">
          <Link href="/admin/dashboard" className="flex items-center gap-2">
            <span className="text-xl font-bold text-sky-600">🦷 سما</span>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden">
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="space-y-1 p-3">
          {navItems.map((item) => {
            const isActive = pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive ? 'bg-sky-50 text-sky-700' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </Link>
            )
          })}
        </nav>
      </aside>

      <div className="lg:mr-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-white px-4 shadow-sm">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden">
            <Menu className="h-6 w-6" />
          </button>
          <div className="flex items-center gap-3">
            <a
              href="/"
              target="_blank"
              className="rounded-lg bg-sky-600 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-sky-700"
            >
              عرض الموقع
            </a>
            <button
              onClick={async () => {
                await fetch('/api/auth/session', { method: 'DELETE' })
                window.location.href = '/admin/login'
              }}
              className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100"
            >
              <LogOut className="h-4 w-4" />
              خروج
            </button>
          </div>
        </header>
        <main className="p-4 md:p-6">{children}</main>
      </div>

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  )
}
