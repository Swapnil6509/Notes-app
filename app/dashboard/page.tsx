"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Trash2, Plus, X } from "lucide-react"

interface Note {
  id: number
  user_id: string
  heading: string
  content: string
  created_at: string
}

interface User {
  name: string
  email: string
}

export default function DashboardPage() {
  const [notes, setNotes] = useState<Note[]>([])
  const [user, setUser] = useState<User | null>(null)
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newNote, setNewNote] = useState({ heading: "", content: "" })
  const [loading, setLoading] = useState(false)
  const [fetchingNotes, setFetchingNotes] = useState(false)
  const [deletingNoteId, setDeletingNoteId] = useState<number | null>(null)
  const [message, setMessage] = useState("")
  const [messageType, setMessageType] = useState<"success" | "error">("success")
  const [typedText, setTypedText] = useState("")
  const [showFullCredit, setShowFullCredit] = useState(false)
  const fullText = "developed with ❤️ by Swapnil"

  const convertToIST = (utcDateString: string) => {
    const utcDate = new Date(utcDateString)
    const istDate = new Date(utcDate.getTime() + 5.5 * 60 * 60 * 1000) // Add 5.5 hours for IST
    return istDate.toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Kolkata",
    })
  }

  useEffect(() => {
    const token = localStorage.getItem("authToken")
    const userData = localStorage.getItem("userData")

    if (!token) {
      // Redirect to signup if no token
      window.location.href = "/"
      return
    }

    if (userData) {
      setUser(JSON.parse(userData))
    }

    fetchNotes()
  }, [])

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

  const fetchNotes = async () => {
    setFetchingNotes(true)
    try {
      const token = localStorage.getItem("authToken")
      const response = await fetch("https://note-app-backend-uzr0.onrender.com/notes", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      })

      const data = await response.json()

      if (response.ok) {
        setNotes(data.notes || [])
      } else {
        const errorMessage = data.error || data.message || "Failed to fetch notes"
        setMessage(errorMessage)
        setMessageType("error")
        setTimeout(() => setMessage(""), 3000)
      }
    } catch (error) {
      setMessage("Network error. Please check your connection.")
      setMessageType("error")
      setTimeout(() => setMessage(""), 3000)
    } finally {
      setFetchingNotes(false)
    }
  }

  const handleCreateNote = async () => {
    if (!newNote.heading.trim() || !newNote.content.trim()) {
      setMessage("Please fill in both heading and content")
      setMessageType("error")
      setTimeout(() => setMessage(""), 3000)
      return
    }

    if (newNote.content.length > 1000) {
      setMessage("Content must be 1000 characters or less")
      setMessageType("error")
      setTimeout(() => setMessage(""), 3000)
      return
    }

    setLoading(true)
    try {
      const token = localStorage.getItem("authToken")
      const response = await fetch("https://note-app-backend-uzr0.onrender.com/notes", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          heading: newNote.heading.trim(),
          content: newNote.content.trim(),
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setMessage(data.message || "Note created successfully!")
        setMessageType("success")
        setNewNote({ heading: "", content: "" })
        setShowCreateForm(false)
        fetchNotes() // Refresh notes list
      } else {
        const errorMessage = data.error || data.message || "Failed to create note"
        setMessage(errorMessage)
        setMessageType("error")
      }
    } catch (error) {
      setMessage("Network error. Please check your connection.")
      setMessageType("error")
    } finally {
      setLoading(false)
      setTimeout(() => setMessage(""), 3000)
    }
  }

  const handleDeleteNote = async (id: number) => {
    setDeletingNoteId(id)
    try {
      const token = localStorage.getItem("authToken")
      const response = await fetch(`https://note-app-backend-uzr0.onrender.com/notes/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      })

      const data = await response.json()

      if (response.ok) {
        setMessage(data.message || "Note deleted successfully!")
        setMessageType("success")
        fetchNotes() // Refresh notes list
      } else {
        const errorMessage = data.error || data.message || "Failed to delete note"
        setMessage(errorMessage)
        setMessageType("error")
      }
    } catch (error) {
      setMessage("Network error. Please check your connection.")
      setMessageType("error")
    } finally {
      setDeletingNoteId(null)
      setTimeout(() => setMessage(""), 3000)
    }
  }

  const handleSignOut = () => {
    localStorage.removeItem("authToken")
    localStorage.removeItem("userData")
    window.location.href = "/thank-you"
  }

  const LoadingSpinner = ({ size = "w-5 h-5" }: { size?: string }) => (
    <div className={`${size} animate-spin rounded-full border-2 border-transparent border-t-current`}></div>
  )

  if (!user) {
    return (
      <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-transparent border-t-[#367aff] mx-auto mb-4"></div>
          <p className="text-[#979797] text-lg">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col">
      <div className="flex-1 p-4">
        <div className="w-full max-w-sm mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-pcBQQjZ5emhBCTzG6wd9tx4KQN2BPT.png"
                alt="HD Logo"
                className="h-8 w-auto object-contain"
              />
            </div>
            <button onClick={handleSignOut} className="text-[#367aff] text-base font-medium hover:underline">
              Sign Out
            </button>
          </div>

          {message && (
            <div
              className={`mb-4 p-3 rounded-xl text-sm font-medium ${
                messageType === "success"
                  ? "bg-green-50 text-green-700 border border-green-200"
                  : "bg-red-50 text-red-700 border border-red-200"
              }`}
            >
              {message}
            </div>
          )}

          {/* Welcome Card */}
          <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-[#e6e8e7]">
            <h2 className="text-2xl font-bold text-[#000000] mb-2">Welcome, {user.name} !</h2>
            <p className="text-[#979797] text-base">Email: {user.email}</p>
          </div>

          {!showCreateForm ? (
            <Button
              onClick={() => setShowCreateForm(true)}
              className="w-full h-14 bg-[#367aff] hover:bg-[#2563eb] text-white text-base font-medium rounded-xl mb-8 flex items-center justify-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Create Note
            </Button>
          ) : (
            <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-[#e6e8e7]">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-[#000000]">Create New Note</h3>
                <button
                  onClick={() => {
                    setShowCreateForm(false)
                    setNewNote({ heading: "", content: "" })
                  }}
                  className="p-1 hover:bg-[#f8f9fa] rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-[#979797]" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#979797] mb-2">Heading</label>
                  <input
                    type="text"
                    value={newNote.heading}
                    onChange={(e) => setNewNote({ ...newNote, heading: e.target.value })}
                    placeholder="Enter note heading"
                    className="w-full px-4 py-3 border border-[#e6e8e7] rounded-xl focus:outline-none focus:border-[#367aff] text-base"
                    maxLength={100}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#979797] mb-2">
                    Content ({newNote.content.length}/1000)
                  </label>
                  <textarea
                    value={newNote.content}
                    onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
                    placeholder="Enter note content (max 1000 characters)"
                    className="w-full px-4 py-3 border border-[#e6e8e7] rounded-xl focus:outline-none focus:border-[#367aff] text-base resize-none"
                    rows={4}
                    maxLength={1000}
                  />
                </div>

                <Button
                  onClick={handleCreateNote}
                  disabled={loading || !newNote.heading.trim() || !newNote.content.trim()}
                  className="w-full h-12 bg-[#367aff] hover:bg-[#2563eb] disabled:bg-[#d9d9d9] text-white text-base font-medium rounded-xl flex items-center justify-center gap-2"
                >
                  {loading && <LoadingSpinner />}
                  {loading ? "Creating..." : "Create Note"}
                </Button>
              </div>
            </div>
          )}

          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-[#000000]">Notes</h3>
              {fetchingNotes && <LoadingSpinner />}
            </div>
            {notes.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-[#e6e8e7] text-center">
                {fetchingNotes ? (
                  <div className="flex flex-col items-center gap-3">
                    <div className="animate-spin rounded-full h-8 w-8 border-4 border-transparent border-t-[#367aff]"></div>
                    <p className="text-[#979797] text-base">Loading notes...</p>
                  </div>
                ) : (
                  <p className="text-[#979797] text-base">No notes yet. Create your first note!</p>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                {notes.map((note) => (
                  <div
                    key={note.id}
                    className="bg-white rounded-2xl p-5 shadow-sm border border-[#e6e8e7] hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="text-lg font-bold text-[#000000] uppercase leading-tight flex-1 mr-3">
                        {note.heading}
                      </h4>
                      <button
                        onClick={() => handleDeleteNote(note.id)}
                        disabled={deletingNoteId === note.id}
                        className="p-2 hover:bg-[#f8f9fa] rounded-lg transition-colors disabled:opacity-50 flex items-center justify-center"
                      >
                        {deletingNoteId === note.id ? (
                          <LoadingSpinner size="w-5 h-5" />
                        ) : (
                          <Trash2 className="w-5 h-5 text-[#979797] hover:text-red-500" />
                        )}
                      </button>
                    </div>
                    <p className="text-[#6c6c6c] text-sm leading-relaxed mb-3 line-clamp-3">{note.content}</p>
                    <p className="text-xs text-[#979797]">Created: {convertToIST(note.created_at)}</p>
                  </div>
                ))}
              </div>
            )}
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
