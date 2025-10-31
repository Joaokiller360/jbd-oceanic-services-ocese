export default function maritimeAgency() {
  return (
    <>
      <section className='relative grid text-center text-white'>
        <div className='absolute inset-0 z-0 w-full h-full overflow-hidden'>
          <img className='absolute w-auto min-w-full min-h-full transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2 max-w-none' src='/media/fondo.jpg' alt='JB OCEANIC SERVICES S.A.' />
        </div>
        <div className='relative z-10 w-full h-auto px-10 py-5 overflow-hidden text-center lg:gap-8 xl:gap-0 lg:px-0 animate-fade-right'>
          <div className='grid items-center justify-center place-self-center lg:col-span-7 animate-fade-right'>
            <span className='max-w-2xl mb-5 text-3xl font-extrabold leading-none text-center md:pt-10'>
              Agenciamiento Marítimo
            </span>
            <div className='flex justify-center'>
              <div className='w-20 border-b-4 focus:outline-none border-customRed' />
            </div>
          </div>
        </div>
        <div className='z-10 px-14 lg:px-24 md:px-16 animate-fade-right'>
          <div className='container py-2 mx-auto'>
            <div className='flex flex-wrap -m-4'>
              <div className='p-4 md:w-1/3'>
                <div className='h-full overflow-hidden rounded-lg'>
                  <img className='object-cover object-center w-full lg:h-48 md:h-36' src='/media/trafico-internacional-y-cabotaje.jpg'
                    alt='Tráfico Internacional y Cabotaje' />
                  <div className='p-6 bg-customBlue'>
                    <p className='mb-3 text-lg font-medium text-white title-font'>Tráfico Internacional y Cabotaje</p>
                  </div>
                </div>
              </div>
              <div className='p-4 md:w-1/3'>
                <div className='h-full overflow-hidden rounded-lg'>
                  <img className='object-cover object-center w-full lg:h-48 md:h-36' src='/media/agenciamiento-documental-small-e1684788601270.jpg'
                    alt='Documental' />
                  <div className='p-6 bg-customBlue'>
                    <p className='mb-3 text-lg font-medium text-white title-font'>Documental</p>
                  </div>
                </div>
              </div>
              <div className='p-4 md:w-1/3'>
                <div className='h-full overflow-hidden rounded-lg'>
                  <img className='object-cover object-center w-full lg:h-48 md:h-36' src='/media/protective-agency.jpg'
                    alt='Protector' />
                  <div className='p-6 bg-customBlue'>
                    <p className='mb-3 text-lg font-medium text-white title-font'>Protector</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className='container py-2 mx-auto'>
            <div className='flex flex-wrap -m-4'>
              <div className='p-4 md:w-1/3'>
                <div className='h-full overflow-hidden rounded-lg'>
                  <img className='object-cover object-center w-full lg:h-48 md:h-36' src='/media/proyectos-off-shore.jpg'
                    alt='Proyectos Off-Shore' />
                  <div className='p-6 bg-customBlue'>
                    <p className='mb-3 text-lg font-medium text-white title-font'>Proyectos Off-Shore</p>
                  </div>
                </div>
              </div>
              <div className='p-4 md:w-1/3'>
                <div className='h-full overflow-hidden rounded-lg'>
                  <img className='object-cover object-center w-full lg:h-48 md:h-36' src='/media/inspecciones-especializadas.jpg'
                    alt='Inspecciones Especializadas' />
                  <div className='p-6 bg-customBlue'>
                    <p className='mb-3 text-lg font-medium text-white title-font'>Inspecciones Especializadas</p>
                  </div>
                </div>
              </div>
              <div className='p-4 md:w-1/3'>
                <div className='h-full overflow-hidden rounded-lg'>
                  <img className='object-cover object-center w-full lg:h-48 md:h-36' src='/media/practicaje.jpg'
                    alt='Practicaje' />
                  <div className='p-6 bg-customBlue'>
                    <p className='mb-3 text-lg font-medium text-white title-font'>Practicaje</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className='relative z-10 w-full h-auto px-10 pt-8 pb-16 overflow-hidden text-center lg:gap-8 xl:gap-0 lg:px-0 animate-fade-right'>
          <div className='grid items-center justify-center place-self-center lg:col-span-7'>
            <div className='text-center'>
              <a href='' className='relative inline-flex items-center px-8 py-3 mr-3 overflow-hidden text-base font-medium text-center transition-all bg-white group text-customBlue hover:text-white hover:bg-customRed rounded-2xl'>
                <span className='absolute transition-all -end-full group-hover:end-4'>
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