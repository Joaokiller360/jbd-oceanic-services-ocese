import Logo from "../logo/logo"

export default function OurPurpose() {
  return (
    <>
      <section className="flex items-center justify-center h-auto bg-fixed bg-center xl:bg-fondo sm:bg-customBlue/85 bg-customBlue/85 bg-cover">
        <div className="py-8 md:py-16 flex flex-col justify-center items-center">
          <a className="focus:outline-none w-24 h-24 md:w-36 md:h-36 bg-white rounded-3xl flex justify-center items-center">
            <Logo />
          </a>
          <div className="text-white text-center mt-4 md:mt-8 px-4">
            <p className="mb-4 md:mb-5 text-3xl md:text-5xl font-extrabold leading-tight md:leading-none xl:text-6xl">
              Nuestro <span className="text-customRed">Propósito</span>
            </p>
            <p className="mb-4 md:mb-5 text-lg md:text-3xl">
              "Proporcionar soluciones logísticas efectivas e innovadoras"
            </p>
          </div>
        </div>
      </section>
    </>
  )
}