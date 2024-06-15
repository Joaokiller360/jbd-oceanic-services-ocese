//React Dom
import { BrowserRouter, Routes, Route } from 'react-router-dom';

//Pagina en Español
import HomeEs from './es/home/home-es'
import About from './es/pages/about/about'

//Pagina en Ingles
import HomeEn from './en/home/home-en'
//import About from './en/about/about'

import { Error404 } from './es/pages/error404/error404'

export default function App() {
  return (
    <>
      <header>
        <BrowserRouter>
          <div>
            <Routes>
              <Route path='/' element={<HomeEs />} />
              {/*Rutas en español*/}
              <Route path='/nosotros' element={<About />} />
              {/*Rutas en ingles*/}
              <Route path='/home-en' element={<HomeEn />} />

              <Route path='*' element={<Error404 />} />
            </Routes>
          </div>
        </BrowserRouter>
      </header>
    </>
  )
}