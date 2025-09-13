import {BrowserRouter, Routes, Route} from "react-router-dom"
import Home from "./pages/Home"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
function App(){

  return (
    <div className="w-full h-screen ">
      <BrowserRouter>
          <Routes>
              <Route path="/" element={<Home/>} />
              <Route path="/login" element={<Login/>} />
              <Route path="/signup" element={<Signup/>} />
              {/* <Route path="/blog/:id" element={<SingleBlog/>} /> */}
              {/* <Route path="/profile" element={<Profile/>} /> */}
          </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App