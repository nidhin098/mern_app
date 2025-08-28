import Login from "./components/Login"
import Navbar from "./components/Navbar"
import Add from "./components/Add"
import Home from "./components/Home"
import { Routes, Route } from "react-router-dom"
import PrivateRoutes from "./components/PrivateRoutes"

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />}></Route>
        <Route path='/home' element={<Home />}></Route>
        <Route element={<PrivateRoutes/>}>
          <Route path="/addpro" element={<Add />}></Route>
        </Route>
      </Routes>
    </div>
  )
}

export default App