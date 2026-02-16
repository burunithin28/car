export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* SIDEBAR */}
      <aside className="w-64 bg-white border-r">
        <div className="px-6 py-4 text-xl font-bold text-blue-600">
          CareSaathi
        </div>

        <nav className="px-4 space-y-2 text-sm">
          <NavItem label="Dashboard" href="/admin/dashboard" />
          <NavItem label="Bookings" href="/admin/bookings" />
          <NavItem label="Users" href="/admin/users" />
          <NavItem label="Mentors" href="/admin/mentors" />
          <NavItem label="Doctors" href="/admin/doctors" />
          <NavItem label="Notifications" href="/admin/notifications" />
          <NavItem label="Settings" href="/admin/settings" />
        </nav>
      </aside>

      {/* MAIN AREA */}
      <div className="flex-1 flex flex-col">
        {/* HEADER */}
        <header className="h-16 bg-white border-b flex items-center justify-between px-6">
          <h1 className="text-lg font-semibold">
            Care Saathi Admin Dashboard
          </h1>

          <button className="border rounded-full p-2">
            ⚙️
          </button>
        </header>

        {/* CONTENT */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

function NavItem({ label, href }: { label: string; href: string }) {
  return (
    <a
      href={href}
      className="block px-3 py-2 rounded hover:bg-gray-100"
    >
      {label}
    </a>
  );
}
