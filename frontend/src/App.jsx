import './App.css'
import { Routes, Route } from 'react-router-dom'
import Home from "./pages/Home"
import AdminLogin from "./pages/AdminLogin"
import AdminPost from "./pages/AdminPost"
import Notfound from "./pages/Notfound"
import AuthRedirectRoute from './routes/AuthRedirectRoute'
import RequireAuth from './routes/RequireAuth'
import "./styles/_themes.scss"
import "./styles/common.scss"
import "./styles/main.scss"
import { useTheme } from './context/themeContext'

function App() {
  const { theme, toggleTheme } = useTheme() // 이제 정상 동작
  return (
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/admin/login' element={<AuthRedirectRoute Component={AdminLogin}/>}/>
      <Route path='/admin/post' element={<RequireAuth Component={AdminPost}/>}/>
      <Route path='*' element={<Notfound/>}/>
    </Routes>
  )
}
export default App