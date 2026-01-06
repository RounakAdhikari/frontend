import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Signup from './pages/signup/Signup.jsx'
import Login from './pages/login/Login.jsx'
import Navbar from "./components/Navbar.jsx"
import ProtectedRoute from './routes/ProtectedRoutes.jsx'
import DashBoard from './pages/Dashboard.jsx'
import Stocks from './pages/Stocks.jsx'

function App() {

  return (
   <>
   <Navbar/>
    <Routes>
     {/*PUBLIC*/}
     <Route path='/' element={<Home/>}/>
     <Route path='/about' element={<About/>}/>
     <Route path='/signup' element={<Signup/>}/>
     <Route path='/login' element={<Login/>}/>
     
     {/*PRIVATE */}
     <Route element ={<ProtectedRoute/>}>
        <Route path='/dashboard'element={<DashBoard/>}/>
        <Route path='/stocks'element={<Stocks/>}/>
     </Route>
    </Routes>
   </>
  )
}

export default App
