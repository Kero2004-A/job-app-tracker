'use client'

import React, { useState } from 'react'
import Image from "next/image";
import { Button } from './ui/button';
const imagetabs = () => {
    const [ActiveTab, setActiveTab] = useState("organize");
  return (
     <section className="border-t border-gray-200 bg-white py-16">
          <div className="mx-auto max-w-6xl text-center">
           <div className="flex justify-center gap-4 mb-8">
           <Button variant={ActiveTab === "organize" ? "default" : "outline"} onClick={() => setActiveTab("organize")}>
              Organize Applications
            </Button>
            <Button variant={ActiveTab === "get-hire" ? "default" : "outline"} onClick={() => setActiveTab("get-hire")}>
              Get Hire
            </Button>
            <Button variant={ActiveTab === "analyze" ? "default" : "outline"} onClick={() => setActiveTab("analyze")}>
              Manage & Analyze
            </Button>
           </div>
           <div className="relative mx-auto w-full max-w-6xl overflow-hidden rounded-lg shadow-xl">
            <Image hidden={ActiveTab !== "organize"} src={"/hero-images/hero1.png"} 
            alt="Hero Image" width={1200} height={800}
             className="mx-auto rounded-lg shadow-lg" />
                <Image hidden={ActiveTab !== "get-hire"} src={"/hero-images/hero2.png"} 
            alt="Hero Image" width={1200} height={800 }
             className="mx-auto rounded-lg shadow-lg" />
                <Image hidden={ActiveTab !== "analyze"} src={"/hero-images/hero3.png"} 
            alt="Hero Image" width={1200} height={800}
             className="mx-auto rounded-lg shadow-lg" />
           </div>
          </div>

          </section>
       
  )
}

export default imagetabs
