export function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">TaskTracker</h1>
          <p className="text-gray-500 text-sm mt-1">Manage your work, clearly.</p>
        </div>
        {children}
      </div>
    </div>
  );
}
