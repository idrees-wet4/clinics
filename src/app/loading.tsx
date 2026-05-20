export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white">
      <div className="text-center">
        <div className="mx-auto mb-4 h-16 w-16 animate-spin rounded-full border-4 border-primary-light border-t-primary" />
        <p className="text-sm font-medium text-gray-500">جاري التحميل...</p>
      </div>
    </div>
  );
}
