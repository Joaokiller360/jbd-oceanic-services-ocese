export default function lineBusiness() {
  return (
    <>
      <section className='py-24 mx:24'>
        <div className='items-center justify-center grid' id='Line-Business'>
          <p className='text-3xl text-center text-customBlue font-semibold pb-4'>Líneas de Negocios</p>
          <div className='flex justify-center'>
            <div className='w-10 focus:outline-none border-b-4 border-customRed' />
          </div>
          <p className='text-center text-sm text-gray-700 mx-5 mt-4 mx-18 sm:mx-28'>
            Somos una nueva empresa en la actividad marítimo-portuaria, comprometida con ofrecer servicios de alta calidad. Nuestro equipo capacitado y entusiasta está listo para satisfacer las necesidades de nuestros clientes en los principales puertos del país.
          </p>
        </div>
        <div className='mx-4 md:mx-24'>
          <div className='flex flex-wrap pt-4 text-center'>
            <div className='p-4 md:w-1/3 sm:w-1/2 w-full'>
              <div className='border-2 border-customRed px-6 py-8 rounded-lg bg-gray-100'>
                <svg fill='none' stroke='currentColor' strokeLinecap='round' strokeLinejoin='round' strokeWidth='2'
                  className='text-customBlue w-12 h-12 mb-3 inline-block' viewBox='0 0 24 24'>
                  <path d='M8 17l4 4 4-4m-4-5v9'></path>
                  <path d='M20.88 18.09A5 5 0 0018 9h-1.26A8 8 0 103 16.29'></path>
                </svg>
                <p className='title-font font-medium text-xl text-customRed overflow-wrap break-words'>Agenciamento</p>
              </div>
            </div>
            <div className='p-4 md:w-1/3 sm:w-1/2 w-full'>
              <div className='border-2 border-customRed px-6 py-8 rounded-lg bg-gray-100'>
                <svg fill='none' stroke='currentColor' strokeLinecap='round' strokeLinejoin='round' strokeWidth='2'
                  className='text-customBlue w-12 h-12 mb-3 inline-block' viewBox='0 0 24 24'>
                  <path d='M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2'></path>
                  <circle cx='9' cy='7' r='4'></circle>
                  <path d='M23 21v-2a4 4 0 00-3-3.87m-4-12a4 4 0 010 7.75'></path>
                </svg>
                <p className='title-font font-medium text-xl text-customRed overflow-wrap break-words'>Representaciones</p>
              </div>
            </div>
            <div className='p-4 md:w-1/3 sm:w-1/2 w-full'>
              <div className='border-2 border-customRed px-6 py-8 rounded-lg bg-gray-100'>
                <svg fill='none' stroke='currentColor' strokeLinecap='round' strokeLinejoin='round' strokeWidth='2'
                  className='text-customBlue w-12 h-12 mb-3 inline-block' viewBox='0 0 24 24'>
                  <path d='M3 18v-6a9 9 0 0118 0v6'></path>
                  <path
                    d='M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3zM3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3z'>
                  </path>
                </svg>
                <p className='title-font font-medium text-xl text-customRed overflow-wrap break-words'>Soluciones Integrales</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}