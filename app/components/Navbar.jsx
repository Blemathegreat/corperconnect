"use client"

import { photos } from "../Photo";
import Link from "next/link"

import { useState } from "react";


export default function Navbar() {
    const [visible, setVisible] = useState(false); 
    const links = [
        {href: "/", label: "Home"},
        {href:"about", label: "About"},
        {href:"contact", label: "Contact"},
        {href:"ppa", label: "PPA"},
    ]
  return (
    <div className="max-w-7xl mx-auto h-20 flex items-center justify-between px-5 sm:px-10  rounded-t-[5px]"> 
    <div className="flex items-center gap-2 font-[22px]">
        <img src ={photos.icon} alt="logo" className="w-8 h-10 object-contain"/>
        <p className="text-white font-bold font-[32px]  ">CorperConnect</p>
    </div>
    <div className="hidden md:flex justify-between items-center gap-10">
     {
        <div className='flex gap-2 items-center'>
          {
            links.map((item,index)=>(
                 <div key={index}>
                    <Link href={item.href} className="text-white font-medium text-lg">{item.label}</Link>
                </div> 
            ))
          }  
        </div>
       
     }
     <div>
       <div className="flex gap-2 items-center">
         <Link href="/signup" className="text-white font-medium text-lg">Signup</Link>
        <Link href="/login" className="text-white font-medium text-lg">Login</Link>
        
       </div>
       
     </div>
    </div>
     <img onClick={()=>setVisible(true)} src={photos.menu} alt="user" className="w-6 h-6 object-contain sm:hidden"/>
     {/* Mobile Menu * */}
 <div className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${visible? 'w-full':'w-0'}`}>
            <div className='flex flex-col align-center bg-[#1F7A4C] '>
             <div onClick={()=>setVisible(false)} className="flex gap-2 items-center p-4 cursor-pointer">
                <img src={photos.dropdown} className="h-4 rotate-180"/>
                <p className="text-white font-medium text-lg">Back</p>
             </div>
             <div className="flex flex-col gap-2 mb-2 items-center">
                {
                    links.map((item,index)=>(
                        <div key={index}>
                            <Link href={item.href} className="text-white font-medium text-lg" onClick={()=>setVisible(false)}>{item.label}</Link>
                        </div>
                    ))
                }
                
             </div>
             <div className="flex flex-col gap-2 items-center">
         <Link onClick={()=>setVisible(false)} href="/signup" className="text-white font-medium text-lg">Signup</Link>
        <Link onClick={()=>setVisible(false)} href="/login" className="text-white font-medium text-lg">Login</Link>
        
       </div>
             
            </div>
       
    </div>
  
    </div>
  )
}
