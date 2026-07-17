import { Route, Routes } from 'react-router'
import LoginForm from './pages/LoginForm'
import RegisterForm from './pages/RegisterForm'
import AdminLayout from './layouts/AdminLayout'
import AdminDashboard from './pages/AdminDashboard'

function App() {

  return (
    <Routes>
      <Route path='/login' element={<LoginForm />} />
      <Route path='/register' element={<RegisterForm />} />

      <Route path="/admin" element={<AdminLayout />}>
        <Route path="dashboard" element={<AdminDashboard />} />
      </Route>
    </Routes>
  )
}

export default App
