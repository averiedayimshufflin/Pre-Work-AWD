import {Route, Routes} from 'react-router-dom'
import './App.css'
import Homepage from './pages/Homepage.js'
import Layout from './pages/Layout.tsx'
import AddCreator from './pages/AddCreator.tsx'
import EditCreator from './pages/EditCreator.tsx'
import ViewCreator from './pages/ViewCreator.tsx'


function App() {
  return(
  <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Homepage />} />
        <Route path="add" element={<AddCreator />} />
        <Route path="/edit/:name" element={<EditCreator />} />
        <Route path="/creator/:name" element={<ViewCreator/>} />
      </Route>
    </Routes>
  )
}

export default App
