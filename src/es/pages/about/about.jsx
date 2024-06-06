import Navbar from '../../navbar/navbarEs'
import Footer from '../../footer/footerEs'

export default function About() {
  return (
    <>
      <Navbar />
      <section className='relative grid text-center bg-black text-gray-100'>
        <div className='relative w-full h-auto overflow-hidden lg:gap-8 xl:gap-0 lg:py-60 pt-60 lg:px-0 px-10 text-center z-10'>
          <div>
            <h1>Hello World by About</h1>
            <a href="/home-es">Volver</a>
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}