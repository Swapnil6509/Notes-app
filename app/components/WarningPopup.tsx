"use client"

import { useState, useEffect } from "react"

export default function WarningPopup() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const hasShownPopup = sessionStorage.getItem("warningPopupShown")

    if (!hasShownPopup) {
      setIsVisible(true)
      sessionStorage.setItem("warningPopupShown", "true")

      // Auto-close after 30 seconds
      const timer = setTimeout(() => {
        setIsVisible(false)
      }, 30000)

      return () => clearTimeout(timer)
    }
  }, [])

  const handleClose = () => {
    setIsVisible(false)
  }

  if (!isVisible) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop with blur effect */}
      <div className="absolute inset-0 bg-black/20 backdrop-blur-md" onClick={handleClose} />

      {/* Popup content */}
      <div className="relative w-full max-w-md mx-auto">
        {/* Glass morphism container */}
        <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-2xl">
          {/* Gradient overlay for extra visual appeal */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-600/10 rounded-2xl" />

          {/* Content */}
          <div className="relative z-10">
            {/* Close button */}
            <button
              onClick={handleClose}
              className="absolute -top-2 -right-2 w-8 h-8 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white/80 hover:text-white transition-all duration-200"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Warning icon */}
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-2xl">⚠️</span>
              </div>
            </div>

            {/* Title */}
            <h3 className="text-xl font-bold text-white text-center mb-4">Notice</h3>

            {/* Message */}
            <div className="text-white/90 text-center space-y-3 leading-relaxed">
              <p>We're using free hosting on Render, so our API may take a minute to wake up after inactivity.</p>
              <div className="flex items-center justify-center gap-2 text-sm">
                <span>⏳</span>
                <span>If you experience any delay, please wait for 1 minute.</span>
              </div>
              <p className="text-sm">🙏 Thank you for your patience!</p>
            </div>

            {/* Progress bar for auto-close */}
            <div className="mt-6">
              <div className="w-full bg-white/20 rounded-full h-1 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-400 to-purple-500 rounded-full animate-[shrink_30s_linear_forwards]"
                  style={{
                    animation: "shrink 30s linear forwards",
                  }}
                />
              </div>
              <p className="text-xs text-white/60 text-center mt-2">Auto-closes in 30 seconds</p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes shrink {
          from {
            width: 100%;
          }
          to {
            width: 0%;
          }
        }
      `}</style>
    </div>
  )
}
