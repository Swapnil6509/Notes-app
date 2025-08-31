"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Eye } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function SignInPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    email: "",
    otp: "",
  })
  const [otpSent, setOtpSent] = useState(false)
  const [keepLoggedIn, setKeepLoggedIn] = useState(false)
  const [loading, setLoading] = useState(false)
  const [resendLoading, setResendLoading] = useState(false)
  const [message, setMessage] = useState("")
  const [messageType, setMessageType] = useState<"success" | "error" | "">("")
  const [resendTimer, setResendTimer] = useState(0)
  const [canResend, setCanResend] = useState(false)
  const [otpError, setOtpError] = useState("")

  const [typedText, setTypedText] = useState("")
  const [showFullCredit, setShowFullCredit] = useState(false)
  const fullText = "developed with ❤️ by Swapnil"

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => {
          if (prev <= 1) {
            setCanResend(true)
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [resendTimer])

  useEffect(() => {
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

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (message) {
      setMessage("")
      setMessageType("")
    }
    if (field === "otp") {
      setOtpError("")
    }
  }

  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  }

  const validateOTP = (otp: string) => {
    if (otp.length === 0) {
      setOtpError("")
      return false
    }
    if (otp.length < 6) {
      setOtpError("OTP must be exactly 6 digits")
      return false
    }
    if (!/^\d{6}$/.test(otp)) {
      setOtpError("OTP must contain only numbers")
      return false
    }
    setOtpError("")
    return true
  }

  const handleSendOTP = async () => {
    if (!isValidEmail(formData.email)) {
      setMessage("Please enter a valid email address")
      setMessageType("error")
      return
    }

    setLoading(true)
    setMessage("")
    setMessageType("")

    try {
      const response = await fetch("https://note-app-backend-uzr0.onrender.com/auth/signin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setMessage("OTP sent successfully. Please check your email and spam folder.")
        setMessageType("success")
        setOtpSent(true)
        setResendTimer(60)
        setCanResend(false)
      } else {
        const errorMessage = data.error || data.message || "Failed to send OTP. Please try again."
        const responseId = data.responseId || data.id || data.requestId
        const fullErrorMessage = responseId ? `${errorMessage} (Response ID: ${responseId})` : errorMessage
        setMessage(fullErrorMessage)
        setMessageType("error")
      }
    } catch (error) {
      setMessage("Network error. Please check your connection and try again.")
      setMessageType("error")
    } finally {
      setLoading(false)
    }
  }

  const handleSignIn = async () => {
    if (!formData.otp) {
      setMessage("Please enter the OTP")
      setMessageType("error")
      return
    }

    if (!validateOTP(formData.otp)) {
      setMessage("Please enter a valid 6-digit OTP")
      setMessageType("error")
      return
    }

    setLoading(true)
    setMessage("")
    setMessageType("")

    try {
      const response = await fetch("https://note-app-backend-uzr0.onrender.com/auth/verify-signin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email,
          otp: formData.otp,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        localStorage.setItem("authToken", data.token)
        localStorage.setItem("userData", JSON.stringify(data.user))

        setMessage("Sign-in successful! Redirecting to dashboard...")
        setMessageType("success")

        setTimeout(() => {
          router.push("/dashboard")
        }, 1500)
      } else {
        const errorMessage = data.error || data.message || "Invalid OTP. Please try again."
        const responseId = data.responseId || data.id || data.requestId
        const fullErrorMessage = responseId ? `${errorMessage} (Response ID: ${responseId})` : errorMessage
        setMessage(fullErrorMessage)
        setMessageType("error")
      }
    } catch (error) {
      setMessage("Network error. Please check your connection and try again.")
      setMessageType("error")
    } finally {
      setLoading(false)
    }
  }

  const handleResendOTP = async () => {
    if (!canResend) return

    setResendLoading(true)
    setMessage("")
    setMessageType("")

    try {
      const response = await fetch("https://note-app-backend-uzr0.onrender.com/auth/resend-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setMessage("A new OTP has been sent successfully. Please check your email.")
        setMessageType("success")
        setResendTimer(60)
        setCanResend(false)
      } else {
        const errorMessage = data.error || data.message || "Failed to resend OTP. Please try again."
        const responseId = data.responseId || data.id || data.requestId
        const fullErrorMessage = responseId ? `${errorMessage} (Response ID: ${responseId})` : errorMessage
        setMessage(fullErrorMessage)
        setMessageType("error")
      }
    } catch (error) {
      setMessage("Network error. Please check your connection and try again.")
      setMessageType("error")
    } finally {
      setResendLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#f8f9fa] md:bg-transparent flex flex-col">
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-6xl mx-auto md:bg-white md:rounded-3xl md:overflow-hidden md:shadow-2xl md:min-h-[600px] md:flex">
          <div className="w-full md:w-1/2 md:p-12 md:flex md:flex-col md:justify-center">
            <div className="w-full max-w-sm mx-auto md:max-w-none">
              <div className="text-center md:text-left mb-8">
                <div className="flex items-center justify-center md:justify-start gap-3 mb-6">
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-pcBQQjZ5emhBCTzG6wd9tx4KQN2BPT.png"
                    alt="HD Logo"
                    className="h-8 w-auto object-contain"
                  />
                </div>

                <h1 className="text-3xl font-bold text-[#000000] mb-3">Sign In</h1>
                <p className="text-[#979797] text-base">Please login to continue to your account.</p>
              </div>

              {message && (
                <div
                  className={`mb-4 p-3 rounded-lg text-sm ${
                    messageType === "success"
                      ? "bg-green-50 text-green-700 border border-green-200"
                      : "bg-red-50 text-red-700 border border-red-200"
                  }`}
                >
                  {message}
                </div>
              )}

              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-[#367aff] text-sm font-medium">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="username@gmail.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    disabled={loading}
                    className="h-14 text-base rounded-xl px-4 bg-white border-[#367aff] focus:border-[#367aff] focus:ring-1 focus:ring-[#367aff]"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="otp" className="text-[#979797] text-sm font-medium">
                    OTP
                  </Label>
                  <div className="relative">
                    <Input
                      id="otp"
                      type="text"
                      placeholder=""
                      value={formData.otp}
                      onChange={(e) => {
                        const value = e.target.value.replace(/\D/g, "").slice(0, 6)
                        handleInputChange("otp", value)
                        validateOTP(value)
                      }}
                      maxLength={6}
                      disabled={!otpSent || loading}
                      className={`h-14 text-base rounded-xl px-4 pr-12 focus:ring-1 ${
                        !otpSent
                          ? "bg-[#f8f9fa] border-[#e6e8e7] text-[#6c6c6c] cursor-not-allowed"
                          : otpError
                            ? "bg-white border-red-500 focus:border-red-500 focus:ring-red-500"
                            : "bg-white border-[#367aff] focus:border-[#367aff] focus:ring-[#367aff]"
                      }`}
                    />
                    <Eye className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#9a9a9a]" />
                  </div>
                  {otpError && (
                    <p className="text-red-500 text-sm mt-1 animate-in slide-in-from-top-1 duration-200">{otpError}</p>
                  )}
                </div>

                {otpSent && (
                  <div className="text-left">
                    <button
                      onClick={handleResendOTP}
                      disabled={!canResend || resendLoading}
                      className={`text-sm font-medium flex items-center gap-2 ${
                        canResend && !resendLoading
                          ? "text-[#367aff] hover:underline cursor-pointer"
                          : "text-[#9a9a9a] cursor-not-allowed"
                      }`}
                    >
                      {resendLoading && (
                        <div className="w-4 h-4 border-2 border-[#367aff]/30 border-t-[#367aff] rounded-full animate-spin"></div>
                      )}
                      {resendTimer > 0 ? `Resend OTP (${resendTimer}s)` : resendLoading ? "Sending..." : "Resend OTP"}
                    </button>
                  </div>
                )}

                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setKeepLoggedIn(!keepLoggedIn)}
                    className="flex items-center justify-center w-5 h-5 border-2 border-[#d9d9d9] rounded transition-colors"
                  >
                    {keepLoggedIn && (
                      <svg className="w-3 h-3 text-[#367aff]" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                      </svg>
                    )}
                  </button>
                  <label className="text-[#000000] text-base font-medium cursor-pointer">Keep me logged in</label>
                </div>

                <Button
                  onClick={otpSent ? handleSignIn : handleSendOTP}
                  disabled={
                    !isValidEmail(formData.email) ||
                    (otpSent && (formData.otp.length !== 6 || otpError !== "")) ||
                    loading
                  }
                  className="w-full h-14 bg-[#367aff] hover:bg-[#2563eb] disabled:bg-[#d9d9d9] disabled:text-[#9a9a9a] text-white text-base font-medium rounded-xl mt-8 flex items-center justify-center gap-2"
                >
                  {loading && (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  )}
                  {loading ? "Processing..." : otpSent ? "Sign In" : "Send OTP"}
                </Button>

                <div className="text-center md:text-left mt-8">
                  <span className="text-[#979797] text-base">
                    Need an account??{" "}
                    <Link href="/signup" className="text-[#367aff] font-medium hover:underline">
                      Create one
                    </Link>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="hidden md:block md:w-1/2 relative overflow-hidden">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image_swapnil.jpg-Zi2CQLQSmtIUZEfomGpWqciOYHcMoM.jpeg"
              alt="Abstract blue flowing pattern"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="py-4 flex justify-center">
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
