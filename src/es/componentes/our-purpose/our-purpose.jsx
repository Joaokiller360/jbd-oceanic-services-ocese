import Logo from "../logo/logo"

export default function OurPurpose() {
  return (
    <>
      <section className='flex items-center justify-center min-h-screen bg-fixed bg-center bg-parallax bg-cover'>
        <div className='py-16 flex flex-col justify-center items-center'>
          <a className='focus:outline-none w-36 h-36 bg-white rounded-3xl flex items-center justify-center'>
            <Logo />
          </a>
          <div className='text-white text-center px-4'>
            <p className='mb-5 text-4xl md:text-5xl pt-0 md:pt-10 font-extrabold leading-none xl:text-6xl'>
              Nuestro <span className='text-customRed'>Propósito</span>
            </p>
            <p className='mb-5 text-lg md:text-3xl'>
              "Proporcionar soluciones logísticas efectivas e innovadoras"
            </p>
          </div>
        </div>
      </section>
    </>
  )
}