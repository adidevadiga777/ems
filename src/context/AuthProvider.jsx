import React, { createContext, useEffect, useState } from 'react'
import { getLocalStorage } from '../Utils/localStorage'

export const AuthContext = createContext()

const AuthProvider = ({ children }) => {
  const [userData, setUserData] = useState(null)

  useEffect(() => {
    const savedData = getLocalStorage() || {}
    const { employees = [], admin = null } = savedData
    setUserData({ employees, admin })
  }, [])

  return (
    <AuthContext.Provider value={userData}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
