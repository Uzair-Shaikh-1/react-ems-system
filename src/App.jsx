import React, { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { getLocalStorage, setLocalStorage } from './utils/LocalStorage'
import { AuthContext } from './context/Authprovider'



const App = () => {

  const [user, setUser] = useState(null)
  const [userData, SetUserData] = useContext(AuthContext)

  const [LoggedInUser, setLoggedInUser] = useState(null)

  useEffect(() => {
    const loggedInUser = localStorage.getItem("loggedInUser")
    if (loggedInUser) {
      const userData = JSON.parse(loggedInUser)
      setUser(userData.role)
      setLoggedInUser(userData.data)
    }
  }, [])

  const handleLogin = (email, password) => {
    if (email === 'uzair.shaikh@gmail.com' && password === '123') {
      setUser('admin')
      localStorage.setItem("loggedInUser", JSON.stringify({ role: "admin" }))

    }

    else if (userData) {

      const employee = userData.find((e) => email == e.email && e.password == password)
      if (employee) {
        setUser('employee')
        setLoggedInUser(employee)
        localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee', data: employee }))
      }
    }

    else {
      alert("Invalid Credentials")
    }
  }







  return (
    <>
      {!user ? (
        <Login handleLogin={handleLogin} />
      ) : user === "admin" ? (
        <AdminDashboard changeUser={setUser} />
      ) : user === "employee" ? (
        <EmployeeDashboard data={LoggedInUser} changeUser={setUser} />
      ) : null}
    </>
  )
}

export default App