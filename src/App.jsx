import React, { useContext, useEffect,useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { getLocalStorage, setLocalStorage } from './Utils/localStorage'
import { AuthContext } from './context/AuthProvider'

const App = () => {
  const [user, setUser] = useState(null)
  const authData = useContext(AuthContext)
  const handleLogin = (email,password)=>{
    if(email == 'admin@example.com' && password == '123'){
        setUser('admin')
    }else if(authData && authData.employees.find((e)=>email == e.email && e.password == password)){
        setUser('user')
    }
    else{
      alert("invalid Credentials")
    }
  }
  return (
    <>
      {!user ? <Login handleLogin={handleLogin}/>: ''}
      {user == 'admin' ? <AdminDashboard/> : <EmployeeDashboard/>}
    </>
  )
}

export default App

