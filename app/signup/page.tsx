"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Calendar, Eye, ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function SignUpPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: "",
    dateOfBirth: "",
    email: "",
    otp: "",
  })

  const [showOTPStep, setShowOTPStep] = useState(false)
  const [showCalendar, setShowCalendar] = useState(false)
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [showYearDropdown, setShowYearDropdown] = useState(false)
  const [showMonthDropdown, setShowMonthDropdown] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState("")
  const [messageType, setMessageType] = useState<"success" | "error" | "">("")
  const [otpError, setOtpError] = useState("")
  const [typedText, setTypedText] = useState("")
  const [showFullCredit, setShowFullCredit] = useState(false)

  const fullText = "developed with ❤️ by Swapnil"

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
    if (field === "otp") {
      setOtpError("")
    }
  }

  const isValidEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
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

  const handleGetOTP = async () => {
    if (!formData.name || !formData.dateOfBirth || !formData.email) {
      setMessage("Please fill in all fields")
      setMessageType("error")
      return
    }

    if (!isValidEmail(formData.email)) {
      setMessage("Please enter a valid email address")
      setMessageType("error")
      return
    }

    setIsLoading(true)
    setMessage("")

    try {
      const response = await fetch("https://note-app-backend-uzr0.onrender.com/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          dob: formData.dateOfBirth,
          email: formData.email,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setMessage("OTP sent successfully! Please check your email and spam folder.")
        setMessageType("success")
        setShowOTPStep(true)
      } else {
        const errorMessage = data.error || data.message || "Signup failed. Please try again."
        const responseId = data.responseId || data.id || data.requestId
        const fullErrorMessage = responseId ? `${errorMessage} (Response ID: ${responseId})` : errorMessage
        setMessage(fullErrorMessage)
        setMessageType("error")
      }
    } catch (error) {
      setMessage("Network error. Please check your connection and try again.")
      setMessageType("error")
    } finally {
      setIsLoading(false)
    }
  }

  const handleSignUp = async () => {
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

    setIsLoading(true)
    setMessage("")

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

        setMessage(data.message)
        setMessageType("success")

        setTimeout(() => {
          router.push("/dashboard")
        }, 1000)
      } else {
        const errorMessage = data.error || data.message || "OTP verification failed. Please try again."
        const responseId = data.responseId || data.id || data.requestId
        const fullErrorMessage = responseId ? `${errorMessage} (Response ID: ${responseId})` : errorMessage
        setMessage(fullErrorMessage)
        setMessageType("error")
      }
    } catch (error) {
      setMessage("Network error. Please check your connection and try again.")
      setMessageType("error")
    } finally {
      setIsLoading(false)
    }
  }

  const handleDateSelect = (date: Date) => {
    const today = new Date()
    today.setHours(23, 59, 59, 999)

    if (date > today) {
      return
    }

    setSelectedDate(date)
    const formattedDate = date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })
    handleInputChange("dateOfBirth", formattedDate)
    setShowCalendar(false)
  }

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentMonth((prev) => {
      const newMonth = new Date(prev)
      if (direction === "prev") {
        newMonth.setMonth(prev.getMonth() - 1)
      } else {
        newMonth.setMonth(prev.getMonth() + 1)
      }
      return newMonth
    })
  }

  const handleYearSelect = (year: number) => {
    setCurrentMonth(new Date(year, currentMonth.getMonth(), 1))
    setShowYearDropdown(false)
  }

  const handleMonthSelect = (monthIndex: number) => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), monthIndex, 1))
    setShowMonthDropdown(false)
  }

  const getYearRange = () => {
    const currentYear = new Date().getFullYear()
    const years = []
    for (let year = currentYear - 100; year <= currentYear + 10; year++) {
      years.push(year)
    }
    return years
  }

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ]

  const renderCalendar = () => {
    const daysInMonth = getDaysInMonth(currentMonth)
    const firstDay = getFirstDayOfMonth(currentMonth)
    const days = []
    const today = new Date()
    today.setHours(23, 59, 59, 999)

    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="w-8 h-8 sm:w-10 sm:h-10"></div>)
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
      const isSelected =
        selectedDate &&
        date.getDate() === selectedDate.getDate() &&
        date.getMonth() === selectedDate.getMonth() &&
        date.getFullYear() === selectedDate.getFullYear()

      const isToday =
        date.getDate() === new Date().getDate() &&
        date.getMonth() === new Date().getMonth() &&
        date.getFullYear() === new Date().getFullYear()

      const isFutureDate = date > today

      days.push(
        <button
          key={day}
          onClick={() => handleDateSelect(date)}
          disabled={isFutureDate}
          className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl text-sm font-semibold transition-all duration-200 transform hover:scale-105 active:scale-95 ${
            isFutureDate
              ? "text-gray-300 cursor-not-allowed opacity-50"
              : isSelected
                ? "bg-[#367aff] text-white shadow-lg shadow-[#367aff]/30"
                : isToday
                  ? "bg-gradient-to-br from-[#367aff]/20 to-[#367aff]/10 text-[#367aff] border-2 border-[#367aff] shadow-md"
                  : "hover:bg-gradient-to-br hover:from-[#f1f5f9] hover:to-[#e2e8f0] text-[#374151] hover:text-[#1f2937] hover:shadow-md"
          }`}
        >
          {day}
        </button>,
      )
    }

    return days
  }

  return (
    <div className="min-h-screen bg-[#f8f9fa] md:bg-transparent flex flex-col">
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-6xl mx-auto md:bg-white md:rounded-3xl md:overflow-hidden md:shadow-2xl md:min-h-[600px] md:flex">
          <div className="w-full md:w-1/2 md:p-12 md:flex md:flex-col md:justify-center">
            <div className="w-full max-w-sm mx-auto md:max-w-none">
              {showOTPStep && (
                <div className="flex justify-between items-center mb-8 text-sm font-medium md:hidden">
                  <span className="text-[#000000]">9:41</span>
                  <div className="flex items-center gap-1">
                    <div className="flex gap-1">
                      <div className="w-1 h-1 bg-[#000000] rounded-full"></div>
                      <div className="w-1 h-1 bg-[#000000] rounded-full"></div>
                      <div className="w-1 h-1 bg-[#000000] rounded-full"></div>
                      <div className="w-1 h-1 bg-[#000000] rounded-full"></div>
                    </div>
                    <div className="w-6 h-3 bg-[#000000] rounded-sm ml-1"></div>
                  </div>
                </div>
              )}

              <div className="text-center md:text-left mb-8">
                <div className="flex items-center justify-center md:justify-start gap-3 mb-6">
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-pcBQQjZ5emhBCTzG6wd9tx4KQN2BPT.png"
                    alt="HD Logo"
                    className="h-8 w-auto object-contain"
                  />
                </div>

                <h1 className="text-3xl font-bold text-[#000000] mb-3">Sign up</h1>
                <p className="text-[#979797] text-base">Sign up to enjoy the feature of HD</p>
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

              <div className="space-y-6 relative">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-[#979797] text-sm font-medium">
                    Your Name
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    disabled={showOTPStep}
                    className={`h-14 text-base rounded-xl px-4 ${
                      showOTPStep
                        ? "bg-[#f8f9fa] border-[#e6e8e7] text-[#6c6c6c]"
                        : "bg-white border-[#d9d9d9] focus:border-[#367aff] focus:ring-1 focus:ring-[#367aff]"
                    }`}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dob" className="text-[#979797] text-sm font-medium">
                    Date of Birth
                  </Label>
                  <div className="relative">
                    <Input
                      id="dob"
                      type="text"
                      placeholder="DD-MM-YYYY"
                      value={formData.dateOfBirth}
                      onClick={() => !showOTPStep && setShowCalendar(true)}
                      readOnly
                      disabled={showOTPStep}
                      className={`h-14 text-base rounded-xl px-4 pl-12 cursor-pointer ${
                        showOTPStep
                          ? "bg-[#f8f9fa] border-[#e6e8e7] text-[#6c6c6c]"
                          : "bg-white border-[#d9d9d9] focus:border-[#367aff] focus:ring-1 focus:ring-[#367aff]"
                      }`}
                    />
                    <Calendar
                      className={`absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 ${
                        showOTPStep ? "text-[#9a9a9a]" : "text-[#6c6c6c]"
                      }`}
                    />

                    {showCalendar && (
                      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm">
                        <div className="w-full max-w-sm bg-white/95 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-6 animate-in zoom-in-95 duration-200">
                          <div className="flex items-center justify-between mb-6">
                            <button
                              onClick={() => navigateMonth("prev")}
                              className="p-3 hover:bg-[#f1f5f9] rounded-xl transition-all duration-200 hover:shadow-md active:scale-95"
                            >
                              <ChevronLeft className="w-5 h-5 text-[#6b7280]" />
                            </button>

                            <div className="flex items-center gap-3">
                              <div className="relative">
                                <button
                                  onClick={() => {
                                    setShowMonthDropdown(!showMonthDropdown)
                                    setShowYearDropdown(false)
                                  }}
                                  className="px-4 py-2 text-base font-bold text-[#1f2937] hover:bg-[#f1f5f9] rounded-xl transition-all duration-200 hover:shadow-md"
                                >
                                  {monthNames[currentMonth.getMonth()]}
                                </button>
                                {showMonthDropdown && (
                                  <div className="absolute top-full left-0 mt-2 bg-white/95 backdrop-blur-xl border border-white/20 rounded-xl shadow-2xl z-70 max-h-64 overflow-y-auto animate-in slide-in-from-top-2 duration-200">
                                    {monthNames.map((month, index) => (
                                      <button
                                        key={month}
                                        onClick={() => handleMonthSelect(index)}
                                        className={`w-full px-4 py-3 text-left text-sm font-medium hover:bg-[#f1f5f9] transition-all duration-200 first:rounded-t-xl last:rounded-b-xl ${
                                          index === currentMonth.getMonth()
                                            ? "bg-[#367aff]/10 text-[#367aff] font-semibold"
                                            : "text-[#374151] hover:text-[#1f2937]"
                                        }`}
                                      >
                                        {month}
                                      </button>
                                    ))}
                                  </div>
                                )}
                              </div>

                              <div className="relative">
                                <button
                                  onClick={() => {
                                    setShowYearDropdown(!showYearDropdown)
                                    setShowMonthDropdown(false)
                                  }}
                                  className="px-4 py-2 text-base font-bold text-[#1f2937] hover:bg-[#f1f5f9] rounded-xl transition-all duration-200 hover:shadow-md"
                                >
                                  {currentMonth.getFullYear()}
                                </button>
                                {showYearDropdown && (
                                  <div className="absolute top-full right-0 mt-2 bg-white/95 backdrop-blur-xl border border-white/20 rounded-xl shadow-2xl z-70 max-h-64 overflow-y-auto animate-in slide-in-from-top-2 duration-200">
                                    {getYearRange().map((year) => (
                                      <button
                                        key={year}
                                        onClick={() => handleYearSelect(year)}
                                        className={`w-full px-4 py-3 text-left text-sm font-medium hover:bg-[#f1f5f9] transition-all duration-200 first:rounded-t-xl last:rounded-b-xl ${
                                          year === currentMonth.getFullYear()
                                            ? "bg-[#367aff]/10 text-[#367aff] font-semibold"
                                            : "text-[#374151] hover:text-[#1f2937]"
                                        }`}
                                      >
                                        {year}
                                      </button>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </div>

                            <button
                              onClick={() => navigateMonth("next")}
                              className="p-3 hover:bg-[#f1f5f9] rounded-xl transition-all duration-200 hover:shadow-md active:scale-95"
                            >
                              <ChevronRight className="w-5 h-5 text-[#6b7280]" />
                            </button>
                          </div>

                          <div className="grid grid-cols-7 gap-1 mb-4">
                            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                              <div
                                key={day}
                                className="text-center text-xs font-bold text-[#6b7280] py-2 uppercase tracking-wider"
                              >
                                {day}
                              </div>
                            ))}
                          </div>

                          <div className="grid grid-cols-7 gap-2 mb-6">{renderCalendar()}</div>

                          <div className="flex justify-between items-center pt-4 border-t border-gray-200/50">
                            <button
                              onClick={() => {
                                const today = new Date()
                                setCurrentMonth(today)
                                handleDateSelect(today)
                              }}
                              className="px-4 py-2 text-sm font-semibold text-[#367aff] hover:bg-[#367aff]/10 rounded-xl transition-all duration-200 hover:shadow-md"
                            >
                              Today
                            </button>
                            <button
                              onClick={() => setShowCalendar(false)}
                              className="px-6 py-2 text-sm font-semibold text-[#6b7280] hover:text-[#374151] hover:bg-[#f1f5f9] rounded-xl transition-all duration-200"
                            >
                              Close
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="email"
                    className={`text-sm font-medium ${showOTPStep ? "text-[#979797]" : "text-[#367aff]"}`}
                  >
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="username@gmail.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    disabled={showOTPStep}
                    className={`h-14 text-base rounded-xl px-4 ${
                      showOTPStep
                        ? "bg-[#f8f9fa] border-[#e6e8e7] text-[#6c6c6c]"
                        : "bg-white border-[#d9d9d9] focus:border-[#367aff] focus:ring-1 focus:ring-[#367aff]"
                    }`}
                  />
                </div>

                {showOTPStep && (
                  <div className="space-y-2">
                    <Label htmlFor="otp" className="text-[#367aff] text-sm font-medium">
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
                        className={`h-14 text-base bg-white rounded-xl px-4 pr-12 focus:ring-1 ${
                          otpError
                            ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                            : "border-[#367aff] focus:border-[#367aff] focus:ring-[#367aff]"
                        }`}
                      />
                      <Eye className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#9a9a9a]" />
                    </div>
                    {otpError && (
                      <p className="text-red-500 text-sm mt-1 animate-in slide-in-from-top-1 duration-200">
                        {otpError}
                      </p>
                    )}
                  </div>
                )}

                <Button
                  onClick={showOTPStep ? handleSignUp : handleGetOTP}
                  disabled={isLoading || (showOTPStep && (formData.otp.length !== 6 || otpError !== ""))}
                  className="w-full h-14 bg-[#367aff] hover:bg-[#2563eb] text-white text-base font-medium rounded-xl mt-8 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isLoading && (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  )}
                  {isLoading ? "Processing..." : showOTPStep ? "Sign up" : "Get OTP"}
                </Button>

                <div className="text-center md:text-left mt-8">
                  <span className="text-[#979797] text-base">
                    Already have an account?{" "}
                    <Link href="/signin" className="text-[#367aff] font-medium hover:underline">
                      Sign in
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

        {showCalendar && (
          <div
            className="fixed inset-0 z-40"
            onClick={() => {
              setShowCalendar(false)
              setShowYearDropdown(false)
              setShowMonthDropdown(false)
            }}
          />
        )}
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
