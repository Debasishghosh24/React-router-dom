import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './components/Home'
import {Route, Routes} from 'react-router-dom'
import About from './components/About'
import Contact from './components/Contact'
import Help from './components/Help'



import './index.css'


function App() {
  

  return (
    <>
     
      <Navbar/>
     <div className='min-h-screen'>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/help' element={<Help/>}/>

      </Routes>
      </div>

      <Footer/>
      
      
      
    </>
  )
}

export default App
