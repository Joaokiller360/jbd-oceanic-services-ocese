export default function maritimeAgency() {
  return (
    <>
      <section className='relative grid text-center text-white'>
        <div className='absolute inset-0 w-full h-full overflow-hidden z-0'>
          <img className='absolute top-1/2 left-1/2 w-auto min-w-full min-h-full max-w-none transform -translate-x-1/2 -translate-y-1/2' src='/media/fondo.jpg' alt='JB OCEANIC SERVICES S.A.' />
        </div>
        <div className='relative w-full h-auto overflow-hidden lg:gap-8 xl:gap-0 py-5 lg:px-0 px-10 text-center z-10 animate-fade-right'>
          <div className='items-center justify-center grid mr-auto place-self-center lg:col-span-7 animate-fade-right'>
            <span className='text-center text-3xl max-w-2xl mb-5 md:pt-10 font-extrabold leading-none'>
              Agenciamiento Marítimo
            </span>
            <div className='flex justify-center'>
              <div className='w-20 focus:outline-none border-b-4 border-customRed' />
            </div>
          </div>
        </div>
        <div className='px-14 lg:px-24 md:px-16 z-10 animate-fade-right'>
          <div className='container py-2 mx-auto'>
            <div className='flex flex-wrap -m-4'>
              <div className='p-4 md:w-1/3'>
                <div className='h-full rounded-lg overflow-hidden'>
                  <img className='lg:h-48 md:h-36 w-full object-cover object-center' src='/media/trafico-internacional-y-cabotaje.jpg'
                    alt='Tráfico Internacional y Cabotaje' />
                  <div className='p-6 bg-customBlue'>
                    <p className='title-font text-lg font-medium text-white mb-3'>Tráfico Internacional y Cabotaje</p>
                  </div>
                </div>
              </div>
              <div className='p-4 md:w-1/3'>
                <div className='h-full rounded-lg overflow-hidden'>
                  <img className='lg:h-48 md:h-36 w-full object-cover object-center' src='/media/agenciamiento-documental-small-e1684788601270.jpg'
                    alt='Documental' />
                  <div className='p-6 bg-customBlue'>
                    <p className='title-font text-lg font-medium text-white mb-3'>Documental</p>
                  </div>
                </div>
              </div>
              <div className='p-4 md:w-1/3'>
                <div className='h-full rounded-lg overflow-hidden'>
                  <img className='lg:h-48 md:h-36 w-full object-cover object-center' src='/media/protective-agency.jpg'
                    alt='Protector' />
                  <div className='p-6 bg-customBlue'>
                    <p className='title-font text-lg font-medium text-white mb-3'>Protector</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className='container py-2 mx-auto'>
            <div className='flex flex-wrap -m-4'>
              <div className='p-4 md:w-1/3'>
                <div className='h-full rounded-lg overflow-hidden'>
                  <img className='lg:h-48 md:h-36 w-full object-cover object-center' src='/media/proyectos-off-shore.jpg'
                    alt='Proyectos Off-Shore' />
                  <div className='p-6 bg-customBlue'>
                    <p className='title-font text-lg font-medium text-white mb-3'>Proyectos Off-Shore</p>
                  </div>
                </div>
              </div>
              <div className='p-4 md:w-1/3'>
                <div className='h-full rounded-lg overflow-hidden'>
                  <img className='lg:h-48 md:h-36 w-full object-cover object-center' src='/media/inspecciones-especializadas.jpg'
                    alt='Inspecciones Especializadas' />
                  <div className='p-6 bg-customBlue'>
                    <p className='title-font text-lg font-medium text-white mb-3'>Inspecciones Especializadas</p>
                  </div>
                </div>
              </div>
              <div className='p-4 md:w-1/3'>
                <div className='h-full rounded-lg overflow-hidden'>
                  <img className='lg:h-48 md:h-36 w-full object-cover object-center' src='/media/practicaje.jpg'
                    alt='Practicaje' />
                  <div className='p-6 bg-customBlue'>
                    <p className='title-font text-lg font-medium text-white mb-3'>Practicaje</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className='relative w-full h-auto overflow-hidden lg:gap-8 xl:gap-0 pt-8 pb-16 lg:px-0 px-10 text-center z-10 animate-fade-right'>
          <div className='items-center justify-center grid mr-auto place-self-center lg:col-span-7'>
            <div className='text-center'>
              <a href='' className='group relative inline-flex items-center overflow-hidden px-8 py-3 mr-3 text-base font-medium text-center bg-white text-customBlue hover:text-white hover:bg-customRed rounded-2xl transition-all'>
                <span className='absolute -end-full transition-all group-hover:end-4'>
                  <svg className='size-5' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M7 16l-4-4m0 0l4-4m-4 4b8' />
                  </svg>
                </span>
                <span className='transition-all group-hover:me-4'>Nuestros Servicios</span>
              </a>
            </div>
          </div>
        </div>
      </section>

    </>
  )
}