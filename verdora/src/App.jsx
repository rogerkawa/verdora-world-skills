
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import Home from './pages/Home/Home'
import Catalago from './pages/Catalogo/Catalogo'
import CatalogoProdutos from './components/CatalogoProdutos/CatalogoProdutos'
import Produto from './pages/Infos/Produto'
function App() {


  return (
    <>
      <BrowserRouter>
        <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/catalogo' element={<Catalago/>}/>
        <Route path='/catalogo/:categoria' element={<CatalogoProdutos/>}/>
        <Route path='/produto/:id' element={<Produto/>}/>
      </Routes>
      <Footer/>
      </BrowserRouter>
    </>
  )
}

export default App
