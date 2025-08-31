"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

export default function ThankYouPage() {
  const [timeLeft, setTimeLeft] = useState(60) // 60 seconds = 1 minute
  const [typedText, setTypedText] = useState("")
  const [showFullCredit, setShowFullCredit] = useState(false)
  const fullText = "developed with ❤️ by Swapnil"

  useEffect(() => {
    // Clear any existing auth data
    localStorage.removeItem("authToken")
    localStorage.removeItem("userData")
  }, [])

  useEffect(() => {
    // Typing effect for developer credit
    let index = 0
    const typingInterval = setInterval(() => {
      if (index < fullText.length) {
        setTypedText(fullText.slice(0, index + 1))
        index++
      } else {
        clearInterval(typingInterval)
        setTimeout(() => {
          setShowFullCredit(true)
        }, 1000)
      }
    }, 100)

    return () => clearInterval(typingInterval)
  }, [])

  useEffect(() => {
    // Countdown timer
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          // Auto redirect to signin page
          window.location.href = "/signin"
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const handleManualRedirect = () => {
    window.location.href = "/signin"
  }

  const progressPercentage = ((60 - timeLeft) / 60) * 100

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md mx-auto text-center">
        {/* HD Logo */}
        <div className="mb-8">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-pcBQQjZ5emhBCTzG6wd9tx4KQN2BPT.png"
            alt="HD Logo"
            className="h-12 w-auto object-contain mx-auto"
          />
        </div>

        {/* Thank You Message */}
        <div className="bg-white rounded-3xl p-8 mb-8 shadow-lg border border-[#e6e8e7]">
          <div className="mb-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-[#000000] mb-3">Thank You!</h1>
            <p className="text-[#979797] text-base leading-relaxed">
              Thank you for using our note taking app. We hope you had a great experience managing your notes with us.
            </p>
          </div>

          {/* Timer Display */}
          <div className="mb-6">
            <div className="flex items-center justify-center gap-2 mb-3">
              <svg className="w-5 h-5 text-[#367aff]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12,6 12,12 16,14"></polyline>
              </svg>
              <span className="text-[#367aff] font-medium">Redirecting in {timeLeft} seconds</span>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-[#e6e8e7] rounded-full h-2 mb-4">
              <div
                className="bg-gradient-to-r from-[#367aff] to-[#60a5fa] h-2 rounded-full transition-all duration-1000 ease-linear"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>

          {/* Manual Redirect Button */}
          <Button
            onClick={handleManualRedirect}
            className="w-full h-12 bg-[#367aff] hover:bg-[#2563eb] text-white text-base font-medium rounded-xl transition-colors"
          >
            Go to Sign In Now
          </Button>
        </div>

        {/* Developer Credit */}
        <div className="text-center">
          {!showFullCredit ? (
            <p className="text-lg font-mono text-gray-700 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg border border-gray-200/50">
              {typedText}
              <span className="animate-pulse">|</span>
            </p>
          ) : (
            <p className="text-sm font-serif italic text-gray-600 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg border border-gray-200/50 transition-all duration-500 ease-in-out">
              developed with <span className="text-red-500 animate-pulse">❤️</span> by{" "}
              <span className="font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Swapnil
              </span>
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
