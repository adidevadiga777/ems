import React, { useState } from 'react'

const Login = ({ handleLogin }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const submithandler = (e) => {
    e.preventDefault()
    handleLogin(email, password)
    setEmail('')
    setPassword('')
  }

  return (
    <div className="flex h-screen w-screen items-center justify-center bg-black">
      <div className="p-4">
        <form
          onSubmit={submithandler}
          className="flex flex-col items-center justify-center gap-4 p-8"
        >
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="border-2 border-white rounded-full text-amber-50 py-3 px-10 text-xl"
            type="email"
            placeholder="Enter your email"
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="border-2 border-white rounded-full text-amber-50 py-3 px-10 text-xl"
            type="password"
            placeholder="Enter password"
          />
          <button type="submit" className="bg-blue-500 text-white py-3 px-10 rounded-full">
            Log in
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login
