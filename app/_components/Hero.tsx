import { Button } from '@/components/ui/button'
import Image from 'next/image'
import React from 'react'


function Hero() {
  return (
    <div className='w-full relative h-screen overflow-hidden'>
      <Image src={'/landing.gif'} alt='hero' width={1000} height={1000}
      className='w-full h-full object-cover absolute inset-0 '
      />
  <div className='absolute w-full flex flex-col items-center'>
    <h2 className='font-bold text-7xl font-game'> start Your</h2>
    <h2 className='font-bold text-7xl font-game text-yellow-400' style={{ textShadow: '2px 2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, -2px -2px 0 #000' }}> Study Adventure </h2>
  <Button className='font-game text-3xl p-5
   mt-7 ' variant={'pixel'}>Let's Start </Button>
</div>

    </div>
  )
}

export default Hero