import './App.css'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './components/Home'
import YourTasks from './components/YourTasks'

function App() {

  return (
    <>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/tasks" element={<YourTasks/>} />
        </Routes>
      </Router>
    </>
  )
}

export default App
