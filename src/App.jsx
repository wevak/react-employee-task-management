import { Route, Routes } from 'react-router'
import LoginForm from './pages/LoginForm'
import RegisterForm from './pages/RegisterForm'

import AdminLayout from './layouts/AdminLayout'
import AdminDashboard from './pages/AdminDashboard'
import AdminEmployees from './pages/AdminEmployees'
import AdminTasks from './pages/AdminTasks'

import EmployeeLayout from './layouts/EmployeeLayout'
import MyTasks from './pages/MyTasks'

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

      <Route path="/employee" element={<EmployeeLayout />}>
        <Route path="my-tasks" element={<MyTasks />} />
      </Route>
    </Routes>
  )
}

export default App
