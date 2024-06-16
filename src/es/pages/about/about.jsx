import Navbar from '../../navbar/navbarEs'
import Footer from '../../footer/footerEs'

export default function About() {
  return (
    <>
      <Navbar />
      <div className='bg-customBlue/70'>
        <section className='pb-20 pt-48 bg-center bg-parallax bg-cover'>
          <div className='items-start justify-start grid'>
            <div className='z-10 xl:pl-52 sm:pl-24 pl-6'>
              <p className='text-6xl text-white font-bold pb-2'>Nosotros</p>
              <div className='w-auto focus:outline-none border-b-8 border-customRed' />
            </div>
          </div>
        </section>
      </div>
      <section className='py-20'>
        <div className='xl:px-52 sm:px-24 px-6'>
          <h2 className='text-customRed font-bold text-4xl pb-8'>Sobre <span className='text-customBlue'>Nosotros</span></h2>
          <div className='text-justify'>
            <p className='pb-8 sm:pb-2'>Remar fue fundada en el año 1979 por iniciativa de un grupo de visionarios especializados en el servicio de transporte marítimo, ofreciendo al mercado ecuatoriano un socio confiable para el desarrollo del comercio exterior.</p>
            <p className='pb-2 sm:pb-2'>A través de los años Remar ha logrado exitosamente diversificar su catálogo de servicios, incursionando en otras actividades relacionadas al negocio naviero.</p>
            <p className='pb-2 sm:pb-2'>A partir del año 2010, Remar forma parte de Ultramar, el grupo naviero y logístico más importante del continente con presencia en más de 15 países en las Américas.</p>
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}