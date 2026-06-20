import type { ReactNode } from 'react';

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar - placeholder */}
      <aside className="hidden md:block w-64 border-r border-gray-200">
        <div className="flex flex-col h-full p-4 space-y-6">
          <div className="space-y-3">
            <nav className="space-y-2">
              <a href="#" className="flex items-center px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100">
                Dashboard
              </a>
              {/* More navigation items */}
            </nav>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 flex flex-col overflow-hidden p-6">
        <header className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-gray-900">
            Dashboard
          </h1>
          {/* User profile placeholder */}
          <div className="flex items-center space-x-3">
            <span className="text-sm text-gray-600">Welcome, User</span>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
}
