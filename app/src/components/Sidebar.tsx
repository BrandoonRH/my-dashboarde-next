import Image from 'next/image'
import React from 'react'
import { IoBrowsersOutline, IoCalculator, IoFootball, IoHeart, IoLogoReact } from 'react-icons/io5'
import { SidebarMenuItem } from './SidebarMenuItem'

const MenuItems = [
    {
        path: '/dashboard/main',
        icon: <IoBrowsersOutline size={40} />,
        title: 'Dashboard',
        subtitle: 'Panel de control'
    },
    {
        path: '/dashboard/counter',
        icon: <IoCalculator size={40} />,
        title: 'Couter',
        subtitle: 'Contador cliente'
    },
    {
        path: '/dashboard/pokemons',
        icon: <IoFootball size={40} />,
        title: 'Pokemons',
        subtitle: 'Generación Estática'
    },
    {
        path: '/dashboard/favorites',
        icon: <IoHeart size={40} />,
        title: 'Pokemons Favoritos',
        subtitle: 'Generación Estado Global'
    }
]

export default function Sidebar() {
    return (
        <div id="menu"
            style={{ width: '400px' }}
            className="bg-gray-900 min-h-screen z-10 text-slate-300 w-64  left-0 h-screen overflow-y-scroll"
        >
            <div id="logo" className="my-4 px-6">
                <h1 className="text-lg md:text-2xl font-bold text-white flex items-center mr-2">Dash <IoLogoReact /><span className="text-blue-500">8</span>.</h1>
                <p className="text-slate-500 text-sm">Manage your actions and activities</p>
            </div>
            <div id="profile" className="px-6 py-10">
                <p className="text-slate-500">Welcome back,</p>
                <a href="#" className="inline-flex space-x-2 items-center">
                    <span>
                        <Image width={50} height={50} className="rounded-full w-8 h-8" src="https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=128&q=80" alt="User avatar" />
                    </span>
                    <span className="text-sm md:text-base font-bold">
                        Brandon Ramírez
                    </span>
                </a>
            </div>
            <div id="nav" className="w-full px-6">



                {MenuItems.map((item, index) => (

                    <SidebarMenuItem
                        key={index}
                        path={item.path}
                        icon={item.icon}
                        title={item.title}
                        subtitle={item.subtitle}
                    />
                ))}



            </div>
        </div>
    )
}
