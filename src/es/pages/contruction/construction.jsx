import NavbarEs from '../../navbar/navbarEs'

export function Constructions() {
  return (
    <>
      <NavbarEs />
      <section className='relative grid text-center text-gray-100'>
        <div className='absolute inset-0 w-full h-full overflow-hidden z-0'>
          <video className='absolute top-1/2 left-1/2 w-auto min-w-full min-h-full max-w-none transform -translate-x-1/2 -translate-y-1/2' autoPlay loop muted>
            <source src='/video/fondo.mp4' type='video/mp4' />
            JB OCEANIC SERVICES S.A.
          </video>
          <div className='absolute inset-0 bg-gradient-to-t from-customBlue via-transparent to-customBlue' />
        </div>
        <div className='relative w-full h-screen overflow-hidden lg:gap-8 xl:gap-0 lg:py-60 pt-60 lg:px-0 px-10 text-center z-10'>
          <p className='mt-4 text-3xl font-bold sm:text-5xl text-customRed'>403</p>
          <h1 className='mt-4 text-3xl font-bold tracking-tight sm:text-5xl'>Página En Contrución</h1>
          <p className='mt-6 text-base leading-7'>Lo sentimos, pero estamos terminando de solucionarlo lo más rapido posible.</p>
          <div className='text-center pt-5'>
            <a href='/' className='group relative inline-flex items-center overflow-hidden px-8 py-3 mr-3 text-base font-medium text-center bg-customRed hover:bg-white hover:text-black rounded-2xl transition-all animate-delay-100'>
              <span className='absolute -end-full transition-all group-hover:end-4'>
                <svg className='size-5' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M7 16l-4-4m0 0l4-4m-4 4h18' />
                </svg>
              </span>
              <span className='transition-all group-hover:me-4'>Volver al Inicio</span>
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
      </section>
    </>
  )
}