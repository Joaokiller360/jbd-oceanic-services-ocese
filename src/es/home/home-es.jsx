import Footer from '../footer/footerEs'
import NavbarEs from '../navbar/navbarEs'

//Components
import LineBusiness from '../componentes/line-from-business/line-from-business'
import MaritimeAgency from '../componentes/maritime-agency/maritime-agency'
import AtrategicAllies from '../componentes/strategic-allies/strategic-allies'
import OurPurpose from '../componentes/our-purpose/our-purpose'

export default function HomeEs() {
  return (
    <>
      <NavbarEs />
      <section className='relative grid text-center bg-black text-gray-100'>
        <div className='absolute inset-0 w-full h-full overflow-hidden z-0'>
          <video className='absolute top-1/2 left-1/2 w-auto min-w-full min-h-full max-w-none transform -translate-x-1/2 -translate-y-1/2' autoPlay loop muted>
            <source src='/video/fondo.mp4' type='video/mp4' />
            JB OCEANIC SERVICES S.A.
          </video>
          <div className='absolute inset-0 bg-gradient-to-t from-customBlue via-transparent to-customBlue' />
        </div>
        <div className='relative w-full h-screen overflow-hidden lg:gap-8 xl:gap-0 lg:py-60 pt-60 lg:px-0 px-10 text-center z-10'>
          <div className='items-center justify-center grid mr-auto place-self-center lg:col-span-7 animate-fade-right'>
            <h1 className='text-center max-w-2xl mb-5 md:text-5xl pt-0 md:pt-10 text-4xl font-extrabold leading-none xl:text-6xl'>
              Agenciamiento <span className='text-customRed'>Marítimo</span> y Servicios Logísticos
            </h1>
            <p className='max-w-2xl text-center mb-5 text-sm'>
              Ofrecemos soluciones integrales que garantizan un mantenimiento óptimo y seguro de embarcaciones, respaldadas por nuestro profundo conocimiento de la industria marítima y las necesidades del comercio exterior.
            </p>
            <div className='text-center'>
              <a href='' className='group relative inline-flex items-center overflow-hidden px-8 py-3 mr-3 text-base font-medium text-center hover:bg-customRed rounded-2xl transition-all animate-delay-100'>
                <span className='absolute -end-full transition-all group-hover:end-4'>
                  <svg className='size-5' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M7 16l-4-4m0 0l4-4m-4 4h18' />
                  </svg>
                </span>
                <span className='transition-all group-hover:me-4'>Nuestros Servicios</span>
              </a>
              <a href='contacto' className='group relative inline-flex items-center overflow-hidden px-8 py-3 mr-3 text-base font-medium text-center hover:text-black hover:bg-white rounded-2xl transition-all animate-delay-100'>
                <span className='absolute -end-full transition-all group-hover:end-4'>
                  <svg className='size-5' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M7 16l-4-4m0 0l4-4m-4 4h18' />
                  </svg>
                </span>
                <span className='transition-all group-hover:me-4'>Contactenos</span>
              </a>
            </div>
          </div>
        </div>
      </section>
      <LineBusiness />
      <MaritimeAgency />
      <AtrategicAllies />
      <OurPurpose />

      <Footer />
    </>
  )
}