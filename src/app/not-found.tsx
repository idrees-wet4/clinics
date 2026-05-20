import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4 text-center">
      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-primary-light to-sky-100">
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 4C8 4 6 2 4 2c0 4 1 8 2 10l.5 2c.5 1.5 2 2 3 2 1 0 2-1 2.5-2s.5-2 1-3c.5 1 1.5 2 2.5 2s2.5-.5 3-2l.5-2c1-2 2-6 2-10-2 0-4 2-8 2z" />
          <path d="M9 14c.5 1 1.5 2 2.5 2" />
        </svg>
      </div>
      <h1 className="mb-4 text-4xl font-bold text-gray-900">الصفحة غير موجودة</h1>
      <p className="mb-8 max-w-md text-gray-600">
        عذراً، الصفحة التي تبحث عنها غير موجودة. يمكنك العودة للصفحة الرئيسية.
      </p>
      <Link
        href="/"
        className="rounded-full bg-primary px-8 py-3 text-lg font-semibold text-white shadow-lg transition hover:bg-primary-dark"
      >
        العودة للرئيسية
      </Link>
    </div>
  );
}

