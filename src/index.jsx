export default function Index() {
  return(
    <>
      <section className='grid text-center pt-0 md:pt-14 bg-black text-white'>
        <div className='py-48 mx-auto lg:gap-8 xl:gap-0 lg:py-60 text-center'>
            <div className='mr-auto place-self-center lg:col-span-7 animate-fade-right'>
                <h1 className='mb-4 md:text-5xl pt-0 md:pt-10 text-4xl font-extrabold leading-none xl:text-6x'>Bienvenido selecciona tu idioma</h1>
                <a href='/home-es' className='group relative inline-flex items-center overflow-hidden px-8 py-3 mr-3 text-base font-medium text-center hover:text-black hover:bg-white rounded-2xl transition-all animate-delay-100'>
                  <span className='absolute -end-full transition-all group-hover:end-4'>
                    <svg className='size-5' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                      <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M7 16l-4-4m0 0l4-4m-4 4h18' />
                    </svg>
                  </span>
                  <span className='transition-all group-hover:me-4'>Español</span>
                </a>
                <a href='/home-en' className='group relative inline-flex items-center overflow-hidden px-8 py-3 mr-3 text-base font-medium text-center hover:text-black hover:bg-white rounded-2xl transition-all animate-delay-100'>
                  <span className='absolute -end-full transition-all group-hover:end-4'>
                    <svg className='size-5' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                      <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M7 16l-4-4m0 0l4-4m-4 4h18' />
                    </svg>
                  </span>
                  <span className='transition-all group-hover:me-4'>Ingles</span>
                </a>
            </div>     
        </div>
      </section>
    </>
  )
}