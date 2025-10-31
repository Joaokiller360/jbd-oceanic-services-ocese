//React Dom
import { BrowserRouter, Routes, Route } from 'react-router-dom';

//Pagina en Español
import HomeEs from './es/home/home-es'
import About from './es/pages/about/about'
import Contact from './es/pages/contact/contact';
import WorkWithUs from './es/pages/work-with-us/work-with-us';

import { Error404 } from './es/pages/error404/error404'

//Pagina en construcion 
import { Constructions } from './es/pages/contruction/construction';
import Exampol from './es/pages/exampol/page';

export default function App() {
  return (
    <>
      <header>
        <BrowserRouter>
          <div>
            <Routes>
              <Route path='/' element={<HomeEs />} />
              {/*Rutas*/}
              <Route path='/nosotros' element={<About />} />
              <Route path='/contacto' element={<Contact />} />
              <Route path='/linea-de-negocios' element={<Constructions />} />
              <Route path='/trabaja-con-nosotros' element={<WorkWithUs />} />
              <Route path='/exampol' element={<Exampol />} />
              
              {/*Error 404*/}
              <Route path='*' element={<Error404 />} />
            </Routes>
          </div>
        </BrowserRouter>
      </header>
    </>
  )
}