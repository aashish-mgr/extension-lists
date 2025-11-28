
import ToggleSwitch from "./ToggleSwitch"
import { useState,useEffect } from "react"

export default function Navbar({darkmode,setDarkmode}) {
   
   useEffect(() => {
       if(darkmode){
         document.body.classList.add('bg-[linear-gradient(180deg,#040918_0%,#091540_100%)]');
         document.body.classList.remove('bg-[linear-gradient(180deg,#EBF2FC_0%,#EEF8F9_100%)]');
       } else {
         document.body.classList.remove('bg-[linear-gradient(180deg,#040918_0%,#091540_100%)]');
         document.body.classList.add('bg-[linear-gradient(180deg,#EBF2FC_0%,#EEF8F9_100%)]');
       }
     
       
     }, [darkmode]);
  return (
    <>
      <nav
  className={`container flex rounded-2xl w-[90%] h-16 items-center justify-between 
    px-4 mt-4 shadow-md mx-auto
    ${darkmode ? "bg-[#404363] text-white" : "bg-white text-black"}
  `}
>
        <p className="font-bold text-2xl">Extensions</p>
        <div className="flex items-center gap-2">
        <ToggleSwitch enabled={darkmode} setEnabled={setDarkmode}/> 
        <p>Dark Mode</p>
        </div>
        
      </nav>
    </>
  )
}
