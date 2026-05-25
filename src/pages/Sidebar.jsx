import React from 'react'
import { FaHome, FaSignOutAlt, FaUsers } from "react-icons/fa";
import { NavLink } from 'react-router-dom';

function Sidebar() {

    const menuItems = [
        {
            name: "Profile",
            path: "/profile",
            icon: <FaHome />
        },
        {
            name: "Employees",
            path: "/employees",
            icon: <FaUsers />
        },
        {
            name: "Logout",
            path: "/logout",
            icon: <FaSignOutAlt />
        }
    ]

    return (
        <div className='fixed top-0 left-0 bg-black text-white h-screen w-16 md:w-64 flex flex-col z-50'>

            {/* Logo */}
            <div className='h-16 flex justify-center items-center border-b border-gray-800'>
                <span className='hidden md:block text-xl font-bold'>
                    Employee MS
                </span>

                <span className='md:hidden text-lg font-bold'>
                    EMS
                </span>
            </div>

            {/* Menu */}
            <div className='flex-1 space-y-2 p-3 overflow-y-auto'>

                {menuItems.map((menu) => (

                    <NavLink
                        key={menu.path}
                        to={menu.path}
                        className={({ isActive }) =>
                            `flex items-center gap-4 py-3 px-4 rounded-xl
                            transition-all duration-200
                            hover:bg-white hover:text-black
                            ${isActive
                                ? 'bg-gray-700 text-white shadow-md'
                                : 'text-gray-300'
                            }`
                        }
                    >

                        <span className='text-lg'>
                            {menu.icon}
                        </span>

                        <span className='hidden md:block font-medium'>
                            {menu.name}
                        </span>

                    </NavLink>

                ))}

            </div>

        </div>
    )
}

export default Sidebar




















