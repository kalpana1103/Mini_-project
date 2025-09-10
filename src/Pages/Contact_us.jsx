import React, { useRef, useState } from 'react'
import '../App.css'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'

const Contact_us = () => {
  const usernameinp = useRef()
  const emailinp = useRef()
  const messageinp = useRef()

  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState("")

  function Submit(e) {
    e.preventDefault()
    let username = usernameinp.current.value.trim()
    let email = emailinp.current.value.trim()
    let message = messageinp.current.value.trim()

    let newErrors = {}
    if (!username) newErrors.username = "Username is required"
    if (!email || !email.includes("@")) newErrors.email = "Valid email is required"
    if (!message) newErrors.message = "Message is required"

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    // Save to localStorage (demo only)
    localStorage.setItem(
      "contactMessage",
      JSON.stringify({ username, email, message })
    )

    // Reset
    usernameinp.current.value = ""
    emailinp.current.value = ""
    messageinp.current.value = ""
    setErrors({})
    setSuccess("✅ Your message has been sent successfully!")
  }

  return (
    <div>
      <Navbar />

      {/* Contact Info */}
      <div className="text-center mt-10 px-4">
        <p className="text-4xl font-bold mb-4">Help & Support</p>
        <p className="text-lg">Let's take a step ahead and help you better.</p>
        <p className="mt-2">📞 Phone: <span className="font-semibold">7659872819</span></p>
        <p>📧 Email: <span className="font-semibold">kalpanasalla99@gmail.com</span></p>
      </div>

      {/* Form */}
      <div className="mt-10 px-4">
        <h2 className="text-3xl font-bold text-center mb-6">Contact Us</h2>

        <form
          className="bg-orange-100 p-6 rounded-lg shadow-md w-full max-w-lg mx-auto flex flex-col"
          onSubmit={Submit}
        >
          {/* Username */}
          <label className="text-lg font-bold mb-1" htmlFor="username">Username</label>
          <input type="text" className="border px-3 py-2 rounded" id="username" ref={usernameinp} />
          {errors.username && <p className="text-red-500 text-sm mt-1">{errors.username}</p>}

          {/* Email */}
          <label className="text-lg font-bold mb-1 mt-4" htmlFor="email">Email</label>
          <input type="email" className="border px-3 py-2 rounded" id="email" ref={emailinp} />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}

          {/* Message */}
          <label className="text-lg font-bold mb-1 mt-4" htmlFor="message">Message</label>
          <textarea className="border px-3 py-2 rounded h-28" id="message" ref={messageinp}></textarea>
          {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}

          {/* Success */}
          {success && <p className="text-green-600 mt-3">{success}</p>}

          {/* Submit */}
          <button
            type="submit"
            className="bg-sky-500 text-white px-4 py-2 mt-6 rounded hover:bg-blue-600 transition"
          >
            Send Message
          </button>
        </form>
      </div>

      <Footer />
    </div>
  )
}

export default Contact_us
