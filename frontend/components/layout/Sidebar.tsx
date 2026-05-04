'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Briefcase, 
  BookOpen, 
  Building2, 
  Users, 
  FileText,
  LogOut 
} from 'lucide-react';

const menuItems = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Ofertas', href: '/practicas/ofertas', icon: Briefcase },
  { name: 'Mis Prácticas', href: '/practicas/mis-practicas', icon: Briefcase },
  { name: 'Tesis', href: '/tesis', icon: BookOpen },
  { name: 'Empresas', href: '/empresas', icon: Building2 },
  { name: 'Estudiantes', href: '/estudiantes', icon: Users },
  { name: 'Reportes', href: '/reportes', icon: FileText },
];

export function Sidebar() {
  const pathname = usePathname();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/';
  };

  return (
    <aside className="w-64 bg-gray-900 text-white fixed left-0 top-0 h-full shadow-xl z-10">
      <div className="p-6 border-b border-gray-800">
        <h1 className="text-xl font-bold">Sistema UNT</h1>
        <p className="text-sm text-gray-400 mt-1">Prácticas y Tesis</p>
      </div>
      
      <nav className="mt-6">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-6 py-3 transition-colors ${
                isActive 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.name}</span>
            </Link>
          );
        })}
        
        <div className="border-t border-gray-800 mt-4 pt-4">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-6 py-3 text-gray-300 hover:bg-gray-800 hover:text-white w-full"
          >
            <LogOut className="w-5 h-5" />
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </nav>
    </aside>
  );
}