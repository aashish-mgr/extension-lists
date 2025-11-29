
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
><div className="flex">
    <img src={new URL("./logoexten-removebg-preview.png", import.meta.url).href} alt="" />
        <h1 className={`font-bold text-2xl mt-1.5 ${darkmode ? "text-white" : "text-black"}`}>Extensions</h1></div>
        <div className="flex items-center gap-2">
        <ToggleSwitch enabled={darkmode} setEnabled={setDarkmode}/> 
        <img src={new URL(darkmode ? "./icon-sun.svg" : "./icon-moon.svg", import.meta.url).href} alt="" />
        </div>
        
      </nav>
    </>
  )
}