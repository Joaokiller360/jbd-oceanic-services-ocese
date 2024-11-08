

export default function AtrategicAllies() {
  return (
    <>
      <section className='py-24 mx:24' id='line-business'>
        <div className='grid items-center justify-center'>
          <p className='pb-4 text-3xl font-bold text-center text-customBlue'>Aliados <span className='text-customRed'>Estratégicos</span></p>
          <div className='flex justify-center'>
            <div className='border-b-4 w-28 focus:outline-none border-customRed' />
          </div>
        </div>
        <div className="px-6 mx-auto max-w-7xl lg:px-8">
          <ul className="grid items-center mx-auto mt-10 gap-x-8 gap-y-10 sm:gap-x-10 lg:mx-0 lg:max-w-none grid-cols-[repeat(auto-fit,_minmax(150px,_1fr))]">
            <li>
              <img
                className="object-contain w-full col-span-2 max-h-12 lg:col-span-1"
                src="/img-aliaded/logo-remar.svg"
                alt="Remar"
                width={158}
                height={48}
              />
            </li>
            <li>
              <img
                className="object-contain w-full col-span-2 scale-125 max-h-12 lg:col-span-1"
                src="/img-aliaded/logo-flopec.svg"
                alt="Flopec"
                width={158}
                height={48}
              />
            </li>
          </ul>
        </div>
      </section>
    </>
  )
}