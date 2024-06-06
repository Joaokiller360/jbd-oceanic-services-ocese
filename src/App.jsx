//React Dom
import { BrowserRouter, Routes, Route } from 'react-router-dom';

//Paginas Inicios'
import Index from '.'

//Pagina en Español
import HomeEs from './es/home/home-es'
import About from './es/pages/about/about'

//Pagina en Ingles
import HomeEn from './en/home/home-en'
//import About from './en/about/about'

export default function App() {
  return (
    <>
      <header>
        <BrowserRouter>
          <div>
            <Routes>
              <Route path='/' element={<Index />} />
              {/*Rutas en español*/}
              <Route path='/home-es' element={<HomeEs />} />
              <Route path='/home-es/about' element={<About />} />
              {/*Rutas en ingles*/}
              <Route path='/home-en' element={<HomeEn />} />
            </Routes>
          </div>
        </BrowserRouter>
      </header>
    </>
  )
}