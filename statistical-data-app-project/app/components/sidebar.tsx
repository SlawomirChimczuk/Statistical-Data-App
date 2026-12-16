"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

type NavItem = {
    name: string,
    href: string
}

const navigation: NavItem[] = [
    {name: 'Analytics', href:'/analytics'},
    {name: 'Records', href:'/records'},
    {name: 'Add Record', href:'/add-record'},
    {name: 'Generate Report', href:'/generate-report'},
    {name: 'Reports', href:'/reports'},
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <div className='fixed left-0 top-0 min-h-screen w-70 bg-stone-800 p-8'>
            <div className=''>
                <h3 className='text-mauve-100 text-xl p-2 mb-10'>
                    Statistical Data App Options
                </h3>
            </div>

            <nav className='space-y-3'>
                {navigation.map((item) => {
                const currentPage = pathname.startsWith(item.href);
                    return(
                    <Link className={`flex items-center text-b duration-400 p-2 rounded hover:bg-mauve-100 hover:text-stone-800
                    ${currentPage ? "text-stone-800 bg-mauve-100" : "text-mauve-100"} 
                    `} 
                    key={item.href} 
                    href={item.href}>
                        <span>
                            {item.name}
                        </span>
                    </Link>

                )
            })}
            </nav>
        </div>
    )
}
