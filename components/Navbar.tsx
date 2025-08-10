import Link from 'next/link'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { LogOut, Moon, Settings, Sun, User } from 'lucide-react'
import { Button } from './ui/button'
import { ModeToggle } from './ModeToggle'
import { SidebarTrigger } from './ui/sidebar'
import Image from 'next/image'

export const Navbar = () => {
  return (
    <nav className='flex items-center justify-between p-4 bg-gray-800 text-white'>
      {/* left  */}
      <div className='flex items-center space-x-4'>
        <SidebarTrigger />
        <Image src='/logo.png' alt='logo' width={50} height={50} className='dark:invert' />
        <span className='text-xl font-bold'>Soft Lib - </span>
        {/* <span className='text-lg font-light'>Library Management System</span> */}
        
      </div>

      {/* right  */}
      <div className=''>
      <Link href='/'>Dashboard</Link>
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Avatar>
            <AvatarImage src='https://github.com/shadcn.png' />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <User className='mr-2 h-[1.2rem] w-[1.2rem]' /> Profile
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Settings className='mr-2 h-[1.2rem] w-[1.2rem]' /> Settings
          </DropdownMenuItem>
          <DropdownMenuItem variant='destructive'>
            <LogOut className='mr-2 h-[1.2rem] w-[1.2rem]' />
            Logout
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      {/* dark mode  */}
      <ModeToggle />
      </div>
    </nav>
  )
}
