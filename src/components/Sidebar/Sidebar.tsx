import { LayoutDashboard, Sparkles, Settings } from 'lucide-react';

export type Page = 'board' | 'ai' | 'settings';

interface SidebarProps {
    activePage: Page;
    onPageChange: (page: Page) => void;
}

const menuItems = [
    { id: 'board', label: 'Board', icon: LayoutDashboard },
    { id: 'ai', label: 'AI Assistant', icon: Sparkles },
    { id: 'settings', label: 'Settings', icon: Settings },
] as const;

function Sidebar({ activePage, onPageChange }: SidebarProps) {
    return (
        <aside className="w-60 shrink-0 min-h-screen bg-white border-r border-slate-200 p-4">
            <div className="flex items-center gap-3 px-3 py-4 mb-8">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                    <Sparkles size={22} strokeWidth={1.8} />
                </div>

                <span className="text-xl font-bold text-slate-800">
                    TaskForge
                </span>
            </div>

            <nav className="flex flex-col gap-2">
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activePage === item.id;

                    return (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => onPageChange(item.id)}
                            className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                                isActive
                                    ? 'bg-blue-50 text-blue-600'
                                    : 'text-slate-600 hover:bg-slate-100'
                            }`}
                        >
                            <Icon size={19} />
                            {item.label}
                        </button>
                    );
                })}
            </nav>
        </aside>
    );
}

export default Sidebar;