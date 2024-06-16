import Logo from "../componentes/logo/logo"

export default function Footer() {
  return (
    <>
      <section>
        <div className='relative z-50 bg-customBlue text-white'>
          <div aria-label='footer' className='focus:outline-none border-t-4 border-b-4 border-customRed py-16'>
            <div className='mx-auto container px-4 xl:px-12 2xl:px-4'>
              <div className='lg:flex'>
                <div className='w-full lg:w-1/2 mb-16 lg:mb-0 flex'>
                  <div className='w-full lg:w-1/2 px-6'>
                    <div className='items-center justify-center flex'>
                      <a className='font-medium text-sm lg:text-sm leading-none hover:text-brand cursor-default text-center'>Mapa del Sitio</a>
                    </div>
                    <ul>
                      <li className='mt-1'><a href='/' className='text-sm leading-none cursor-pointer hover:text-customRed hover:underline transition'>Inicio</a></li>
                      <li className='mt-1'><a href='/nosotros' className='text-sm leading-none cursor-pointer hover:text-customRed hover:underline transition'>Nosotros</a></li>
                      <li className='mt-1'><a href='/linea-de-negocios' className='text-sm leading-none cursor-pointer hover:text-customRed hover:underline transition'>Linea De Negocios</a></li>
                      <li className='mt-1'><a href='/trabaja-con-nosotros' className='text-sm leading-none cursor-pointer hover:text-customRed hover:underline transition'>Trabaja Con Nosotros</a></li>
                    </ul>
                  </div>
                  <div className='w-full lg:w-1/2 px-6'>
                    <div className='items-center justify-center flex'>
                      <a className='font-medium text-sm lg:text-sm leading-none hover:text-brand cursor-default text-center'>Indice</a>
                    </div>
                    <ul>
                      <li className='mt-1'><a className='text-sm leading-none cursor-pointer hover:text-customRed hover:underline transition' href='/terms-and-conditions'>Templates</a></li>
                      <li className='mt-1'><a className='text-sm leading-none cursor-pointer hover:text-customRed hover:underline transition'>Pricing</a></li>
                      <li className='mt-1'><a className='text-sm leading-none cursor-pointer hover:text-customRed hover:underline transition'>FAQ</a></li>
                      <li className='mt-1'><a className='text-sm leading-none cursor-pointer hover:text-customRed hover:underline transition'>Documentation</a></li>
                    </ul>
                  </div>
                </div>
                <div className='w-full lg:w-1/2 flex'>
                  <div className='w-full lg:w-1/2 px-6'>
                    <ul>
                      <li className='mt-1'><a className='text-sm lg:text-sm leading-none cursor-pointer hover:text-customRed hover:underline transition' href='/terms-and-conditions'>Terminos & condiciones</a></li>
                      <li className='mt-1'><a className='text-sm lg:text-sm leading-none cursor-pointer hover:text-customRed hover:underline transition' href='/terms-and-conditions'>Terminos & condiciones</a></li>
                    </ul>
                  </div>
                  <div className='w-full lg:w-1/2 px-6 flex flex-col justify-between'>
                    <div className='flex items-center mb-6'>
                      <a aria-label='Github'>
                        <div className=' cursor-pointer hover:text-brand'>
                          <svg className='footer-icon feather feather-github' xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'>
                            <path d='M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22'></path>
                          </svg>
                        </div> </a>
                      <a aria-label='Twitter' className='ml-4'>
                        <div className=''>
                          <svg className='footer-icon feather feather-twitter  cursor-pointer hover:text-brand' xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'>
                            <path d='M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z'></path>
                          </svg>
                        </div>
                      </a>
                    </div>
                    <div className='relative w-36'>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className='py-16 flex flex-col justify-center items-center'>
            <a className='focus:outline-none border-black border-4 bg-white rounded-3xl w-36 h-36'>
              <Logo />
            </a>
            <p tabIndex='0' className='focus:outline-none mt-6 text-xs lg:text-sm leading-none mx-5 text-center h-5'>Todos los derechos reservados por <span className='font-medium hover:text-customRed hover:underline cursor-pointer'>JB OCENIC SERVICES OCESE S.A.</span></p>
          </div>
        </div>
      </section>
    </>
  )
}