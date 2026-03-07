import { Link, usePage } from '@inertiajs/react';
import { useState, useEffect } from 'react';

export default function Sidebar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const { url } = usePage();

    // Cek apakah sedang di halaman settings
    const isSettingsActive =
        url.startsWith('/roles') ||
        url.startsWith('/permissions');

    // Buka settings dropdown jika di halaman settings
    useEffect(() => {
        if (isSettingsActive) {
            setIsSettingsOpen(true);
        }
    }, [isSettingsActive]);

    useEffect(() => {
        const checkMobile = () => {
            const mobile = window.innerWidth < 1024;
            setIsMobile(mobile);
            setIsOpen(!mobile); // Auto open di desktop, close di mobile
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const toggleSidebar = () => setIsOpen(!isOpen);
    const closeSidebar = () => { if (isMobile) setIsOpen(false); };
    const toggleSettings = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsSettingsOpen(!isSettingsOpen);
    };

    // Menu utama
    const mainMenuItems = [
        { name: 'Dashboard', href: route('dashboard'), path: '/dashboard' },
        { name: 'Students', href: route('students.index'), path: '/students' },
        { name: 'Teachers', href: route('teachers.index'), path: '/teachers' },
        { name: 'Classes', href: route('classes.index'), path: '/classes' },
        { name: 'Schedule', href: route('schedule.index'), path: '/schedule' },
    ];

    // Menu settings (dropdown)
    const settingsMenuItems = [
        { name: 'Roles', href: route('roles.index'), path: '/roles' },
        { name: 'Permissions', href: route('permissions.index'), path: '/permissions' },
    ];

    return (
        <>
            {/* Mobile Menu Button */}
            {isMobile && (
                <button
                    onClick={toggleSidebar}
                    className="fixed top-4 left-4 z-[60] p-2 bg-blue-600 text-white rounded-lg shadow-lg hover:bg-blue-700 transition"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
            )}

            {/* Overlay for mobile */}
            {isMobile && isOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-[55] transition-opacity"
                    onClick={closeSidebar}
                />
            )}

            {/* Sidebar */}
            <div className={`
                fixed top-0 left-0 h-full bg-gradient-to-b from-blue-800 to-blue-900 text-white z-[60]
                transition-all duration-300 ease-in-out shadow-xl
                ${isOpen ? 'translate-x-0' : '-translate-x-full'}
                w-64
            `}>

                {/* Header */}
                <div className="p-6 border-b border-blue-700">
                    <h2 className="text-2xl font-bold">School MS</h2>
                    <p className="text-sm text-blue-200 mt-1">Management System</p>
                </div>

                {/* Navigation */}
                <nav className="mt-6 space-y-1 overflow-y-auto max-h-[calc(100vh-180px)]">
                    {/* Main Menu Items */}
                    {mainMenuItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            onClick={closeSidebar}
                            className={`block px-6 py-3 transition duration-200 ${
                                url.startsWith(item.path)
                                    ? 'bg-blue-700 border-l-4 border-white'
                                    : 'hover:bg-blue-700 hover:border-l-4 hover:border-blue-300'
                            }`}
                        >
                            {item.name}
                        </Link>
                    ))}

                    {/* Settings Dropdown */}
                    <div>
                        <button
                            onClick={toggleSettings}
                            type="button"
                            className={`w-full text-left px-6 py-3 flex justify-between items-center transition duration-200 ${
                                isSettingsActive
                                    ? 'bg-blue-700 border-l-4 border-white'
                                    : 'hover:bg-blue-700 hover:border-l-4 hover:border-blue-300'
                            }`}
                        >
                            <span>Settings</span>
                            <svg
                                className={`w-4 h-4 transition-transform duration-200 ${isSettingsOpen ? 'rotate-180' : ''}`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </button>

                        {/* Dropdown Menu */}
                        {isSettingsOpen && (
                            <div className="bg-blue-900 py-1">
                                {settingsMenuItems.map((item) => (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        onClick={closeSidebar}
                                        className={`block px-10 py-2 text-sm transition duration-200 ${
                                            url.startsWith(item.path)
                                                ? 'bg-blue-700 border-l-4 border-white'
                                                : 'hover:bg-blue-700 hover:border-l-4 hover:border-blue-300'
                                        }`}
                                    >
                                        {item.name}
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>
                </nav>

                {/* Footer with Logout */}
                <div className="absolute bottom-0 w-full p-6 border-t border-blue-700">
                    <Link
                        href={route('logout')}
                        method="post"
                        as="button"
                        className="flex items-center space-x-2 text-gray-100 hover:text-white transition duration-200 w-full"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        <span>Logout</span>
                    </Link>
                </div>

            </div>
        </>
    );
}
