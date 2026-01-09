"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

interface Props {
    path: string
    icon: JSX.Element,
    title: string
    subtitle: string
}
export const SidebarMenuItem = ({ icon, path, subtitle, title }: Props) => {
    const pathname = usePathname();
    return (
        <Link href={path} className={`flex items-center space-x-4 mb-8 p-2 rounded-sm hover:text-white transition-colors ${pathname === path ? 'bg-blue-600' : 'text-slate-400'}`}>
            <div>
                {icon}
            </div>
            <div className="flex flex-col">
                <span className="text-lg font-bold leading-5 text-white">{title}</span>
                <span className="text-sm text-white/50 hidden md:block">{subtitle}</span>
            </div>
        </Link>
    )
}
