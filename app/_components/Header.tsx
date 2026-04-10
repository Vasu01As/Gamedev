import React from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import Link from 'next/link'

function Header() {
  return (
    <div className='p-4 max-w-7xl flex justify-between items-center w-full'>
      <div className='flex gap-2 items-center'>
        <Image src={'/crown.png'} alt='crown' width={50} height={50} />
        <h2 className='font-bold text-3xl font-game'> CodeBox</h2>
                </div>
             {/* Navbar */}
             <NavigationMenu>
  <NavigationMenuList className='gap-8'>
    <NavigationMenuItem>
      <NavigationMenuTrigger className='text-xl'>Item One</NavigationMenuTrigger>
      <NavigationMenuContent>
        <NavigationMenuLink>Link</NavigationMenuLink>
      </NavigationMenuContent>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuLink >
       <Link href={'/project'}className='text-xl'> Project </Link>
      </NavigationMenuLink>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuLink >
       <Link  href={'/contact-us'} className='text-xl'>contact </Link>
      </NavigationMenuLink>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuLink >
       <Link href={'/New-us'} className='text-xl' >change </Link>
      </NavigationMenuLink>
    </NavigationMenuItem>

  </NavigationMenuList>
</NavigationMenu>

             {/* Signup Button */}
            <Button className='font-game text-2xl'variant={'pixel'} > Signup  </Button>'
    </div>
  )
}

export default Header 