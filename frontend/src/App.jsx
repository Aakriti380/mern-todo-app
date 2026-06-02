import './style/App.css'
import Navbar from './components/Navbar'
import { Routes, Route } from 'react-router-dom'
import AddTask from './components/AddTask'
import List from './components/List'
import UpdateTask from './components/UpdateTask'
import Login from "./components/Login";
import Signup from "./components/Signup";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
 

  return (
    <>
    <Navbar />
    <Routes>
      <Route path="/" element={
        <ProtectedRoute>
          <List />
        </ProtectedRoute>
      } />
      <Route path="/add" element={
        <ProtectedRoute>
          <AddTask />
        </ProtectedRoute>
      } />
      <Route path='/update/:id' element={
        <ProtectedRoute>
          <UpdateTask />
        </ProtectedRoute>
      } />
      <Route path="/login" element={<Login />} />
<Route path="/signup" element={<Signup />} />
    </Routes>
    </>
  )
}

export default App
