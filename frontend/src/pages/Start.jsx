import React, { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

const Start = () => {
  const containerRef = useRef(null)
  const bottomPanelRef = useRef(null)
  const logoRef = useRef(null)

  useGSAP(() => {
    gsap.from(logoRef.current, {
      y: -50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      delay: 0.2
    })
    
    gsap.from(bottomPanelRef.current, {
      y: 100,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      delay: 0.5
    })
  }, { scope: containerRef })

  return (
    <div ref={containerRef} className="relative h-screen w-full overflow-hidden bg-black text-white">
      {/* Background with overlay for better contrast */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1619059558110-c45be64b73ae?q=80&w=2574&auto=format&fit=crop" 
          className="w-full h-full object-cover"
          alt="Uber Background"
        />
      </div>

      <div className="relative z-20 h-full flex flex-col justify-between pt-12 pb-8 px-6">
        <img 
          ref={logoRef}
          className="w-20 invert" 
          src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png" 
          alt="Uber Logo" 
        />
        
        <div ref={bottomPanelRef} className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl shadow-2xl">
          <h2 className="text-3xl font-bold tracking-tight mb-2">Get Started with Uber</h2>
          <p className="text-gray-300 mb-6 font-medium">Ready to ride? Let's go.</p>
          <Link 
            to="/login" 
            className="flex items-center justify-center w-full bg-white text-black font-semibold text-lg py-4 rounded-xl hover:scale-[1.02] transition-transform duration-300 shadow-lg"
          >
            Continue
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Start