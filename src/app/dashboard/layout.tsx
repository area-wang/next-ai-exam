'use client';

import { ReactNode } from 'react';
import Link from 'next/link';
import { 
  LayoutDashboard, 
  FileText, 
  Target, 
  TrendingUp, 
  BookOpen, 
  Star, 
  History,
  Settings,
  LogOut,
  Menu,
  Camera
} from 'lucide-react';
import { PWAInstaller } from '@/components/PWAInstaller';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 border-r" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--card-bg)' }}>
        <div className="p-6">
          <Link href="/dashboard" className="text-2xl font-bold" style={{ color: 'var(--primary)' }}>
            智能试题
          </Link>
        </div>
        
        <nav className="flex-1 px-4 space-y-1">
          <NavLink href="/dashboard" icon={<LayoutDashboard className="h-5 w-5" />}>
            仪表板
          </NavLink>
          <NavLink href="/dashboard/exams" icon={<FileText className="h-5 w-5" />}>
            试卷管理
          </NavLink>
          <NavLink href="/dashboard/wrong-questions" icon={<Target className="h-5 w-5" />}>
            错题本
          </NavLink>
          <NavLink href="/dashboard/analytics" icon={<TrendingUp className="h-5 w-5" />}>
            学习分析
          </NavLink>
          <NavLink href="/dashboard/scan" icon={<Camera className="h-5 w-5" />}>
            拍照阅卷
          </NavLink>
          <NavLink href="/dashboard/knowledge-graph" icon={<BookOpen className="h-5 w-5" />}>
            知识图谱
          </NavLink>
          <NavLink href="/dashboard/favorites" icon={<Star className="h-5 w-5" />}>
            收藏题目
          </NavLink>
          <NavLink href="/dashboard/history" icon={<History className="h-5 w-5" />}>
            历史记录
          </NavLink>
        </nav>

        <div className="p-4 space-y-1 border-t" style={{ borderColor: 'var(--border)' }}>
          <NavLink href="/dashboard/settings" icon={<Settings className="h-5 w-5" />}>
            设置
          </NavLink>
          <NavLink href="/api/auth/logout" icon={<LogOut className="h-5 w-5" />}>
            退出登录
          </NavLink>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Mobile Header */}
        <header className="lg:hidden border-b p-4 flex items-center justify-between" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--card-bg)' }}>
          <Link href="/dashboard" className="text-xl font-bold" style={{ color: 'var(--primary)' }}>
            智能试题
          </Link>
          <button className="p-2">
            <Menu className="h-6 w-6" />
          </button>
        </header>

        {/* Page Content */}
        <main className="flex-1">
          {children}
        </main>

        {/* PWA Installer */}
        <PWAInstaller />
      </div>
    </div>
  );
}

function NavLink({ href, icon, children }: { href: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 px-4 py-3 rounded-lg transition-colors hover:bg-[var(--primary)] hover:bg-opacity-10 cursor-pointer"
    >
      <span style={{ color: 'var(--primary)' }}>{icon}</span>
      <span className="font-medium">{children}</span>
    </Link>
  );
}
