import { Route, Routes } from 'react-router'
import LoginForm from './pages/LoginForm'
import RegisterForm from './pages/RegisterForm'
import AdminLayout from './layouts/AdminLayout'
import AdminDashboard from './pages/AdminDashboard'
import AdminEmployees from './pages/AdminEmployees'
import AdminTasks from './pages/AdminTasks'

function App() {

  return (
    <Routes>
      <Route path='/login' element={<LoginForm />} />
      <Route path='/register' element={<RegisterForm />} />

      <Route path="/admin" element={<AdminLayout />}>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="employees" element={<AdminEmployees />} />
        <Route path="tasks" element={<AdminTasks />} />
      </Route>
    </Routes>
  )
}

export default App
