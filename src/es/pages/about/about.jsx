import Navbar from '../../navbar/navbarEs'
import Footer from '../../footer/footerEs'

import OurPurpose from '../../componentes/our-purpose/our-purpose'

export default function About() {
  return (
    <>
      <Navbar />
      <section className='pb-20 pt-56 bg-center bg-fondo bg-cover'>
        <div className='items-start justify-start grid'>
          <div className='z-10 xl:pl-72 sm:pl-24 pl-6'>
            <p className='text-6xl text-white font-bold pb-2'>Nosotros</p>
            <div className='w-auto focus:outline-none border-b-8 border-customRed' />
          </div>
        </div>
      </section>
      <section className='py-20 md:px-16 px-2'>
        <div className='xl:px-56 sm:px-24 px-6'>
          <h2 className='text-customRed font-extrabold text-4xl pb-8'>Sobre <span className='text-customBlue'>Nosotros</span></h2>
          <div className='text-justify text-xs font-normal tracking-widest'>
            <p className='pb-8 sm:pb-2'>JB OCESE fue fundada en el año 2023 por iniciativa de un grupo de visionarios especializados en el servicio del servicio maritimo, ofreciendo al mercado ecuatoriano un socio confiable para el desarrollo del comercio exterior.</p>
            <p className='pb-2 sm:pb-2'>A través de los años JB OCESE ha logrado exitosamente diversificar su catálogo de servicios, incursionando en otras actividades relacionadas al negocio naviero.</p>
          </div>
        </div>
        <div className='py-0 lg:py-10 xl:px-56 sm:px-24 px-8 gird items-center justify-center'>
          <div className='xl:flex md:flex sm:gird items-center justify-center xl:columns-2 columns-1'>
            <div className='md:pr-4 md:pb-0 pb-5'>
              <div className='border-2 border-black rounded-2xl'>
                <div className='xl:my-12 xl:mx-12 md:m-8 sm:m-4 m-8'>
                  <div className='pb-8'>
                    <span className='text-customBlue font-bold text-2xl flex justify-center text-center'>Misión</span>
                  </div>
                  <p className='font-normal text-xs text-justify tracking-widest'>Brindar soluciones seguras, efectivas y personalizadas en agenciamiento marítimo y logística de abastecimiento, integrando servicios especializados a través de un equipo de expertos.</p>
                </div>
              </div>
            </div>
            <div>
              <div className='border-2 border-black rounded-2xl'>
                <div className='xl:my-12 xl:mx-12 md:m-8 sm:m-4 m-8'>
                  <div className='pb-8'>
                    <span className='text-customBlue font-bold text-2xl flex justify-center text-center'>Visión</span>
                  </div>
                  <p className='font-normal text-xs text-justify tracking-widest'>Ser reconocidos en Ecuador como una plataforma logística de vanguardia, que ofrece soluciones efectivas a sus clientes, integrando servicios especializados, con altos estándares de calidad y seguridad.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <OurPurpose />
      <section className='py-20 md:px-16 px-2'>
        <div className='lg:px-32 xl:px-56 sm:px-24 px-6 flex justify-center'>
          <h2 className='text-customBlue font-extrabold text-4xl pb-8'>
            Nosotros <span className='text-customRed'>Valores</span>
          </h2>
        </div>
        <div className='py-0 lg:py-10 lg:px-32 xl:px-56 sm:px-24 px-8 grid items-center justify-center'>
          <div className='xl:flex lg:flex md:flex sm:grid items-center justify-center xl:columns-2 columns-1'>
            <div className='md:pb-0 bg-fondo bg-cover rounded-2xl flex items-center justify-center h-auto bg-fixed bg-center border-2 border-black'>
              <div className='xl:m-28 lg:m-24 md:m-20 my-28'>
                <span className='text-white font-bold text-2xl flex justify-center text-center'>
                  SEGURIDAD
                </span>
              </div>
            </div>
            <div className='md:pb-0 bg-fondo bg-cover rounded-2xl flex items-center justify-center h-auto bg-fixed bg-center border-2 border-black md:ml-5 ml-0 md:mt-0 mt-5'>
              <div className='xl:m-28 lg:m-24 md:m-20 my-28'>
                <span className='text-white font-bold text-2xl flex justify-center text-center'>
                  PASIÓN
                </span>
              </div>
            </div>
            <div className='md:pb-0 bg-fondo bg-cover rounded-2xl flex items-center justify-center h-auto bg-fixed bg-center border-2 border-black md:ml-5 ml-0 md:mt-0 mt-5'>
              <div className='xl:m-28 lg:m-24 md:m-20 my-28'>
                <span className='text-white font-bold text-2xl flex justify-center text-center'>
                  EXCELENCIA
                </span>
              </div>
            </div>
            <div className='md:pb-0 bg-fondo bg-cover rounded-2xl flex items-center justify-center h-auto bg-fixed bg-center border-2 border-black md:ml-5 ml-0 md:mt-0 mt-5'>
              <div className='xl:m-28 lg:m-24 md:m-20 my-28'>
                <span className='text-white font-bold text-2xl flex justify-center text-center'>
                  INTEGRIDAD
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}