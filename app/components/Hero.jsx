"use client"

import React from 'react'
import { photos } from "../Photo";
import Image from 'next/image';

export default function Hero() {
  return (
   <div className="max-w-7xl mx-auto space-y-4">
    <div className='flex flex-col sm:flex-row gap-4 justify-between items-end'>
        {/*left side */}
    <div>
        <div>
            <h1>Find the Perfect PPA <br/>for Your NYSC Journy</h1>
        </div>
        <p>Discover verified PPAs,track applications and secure placement faster</p>
        <button>Get started</button>
    </div>
    {/*right side */}
    <div>
       <div className="bg-[#1F7A4C]">
  <Image src={photos.chat2} alt="corper" width={500} height={200} 
    className="object-contain border-none" 
    
  />
</div>
    </div>
    </div>

   </div>
  )
}
