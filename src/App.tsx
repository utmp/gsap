import { useGSAP } from "@gsap/react"
import gsap from "gsap"
gsap.registerPlugin(useGSAP)
function App() {
useGSAP(()=>{
  gsap.to("#blue-box",{
    x: 250,
    repeat: -1,
    yoyo: true
  })
},[])
useGSAP(()=>{
  gsap.fromTo("#red-box",{
    x: 0,
    rotation: 0,
    borderRadius: '0%'
  },
  {
    x: 250,
    repeat: -1,
    yoyo: true,
    borderRadius: '100%',
    rotation: 360,
    duration: 2,
    ease: 'bounce.out'
  })
},[])
  return (
    <>
     <div id="blue-box" className="w-20 h-20 bg-blue-500 rounded-lg"></div>
     <div id="red-box" className="w-20 h-20 bg-red-500 rounded-lg"></div>
    </>
  )
}

export default App
