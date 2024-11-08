import { useRef, useState, useEffect } from 'react';

import AtrategicAllies from '../../componentes/strategic-allies/strategic-allies';

import Navbar from '../../navbar/navbarEs'
import Footer from '../../footer/footerEs'

import emailjs from '@emailjs/browser';

export default function Contact() {

  const [message, setMessage] = useState(''); // Estado para almacenar el mensaje de éxito o error
  const [showMessage, setShowMessage] = useState(false); // Estado para controlar la visibilidad del mensaje

  const form = useRef(null);

  const sendEmail = async (evento) => {
    evento.preventDefault();

    try {
      const serviceId = 'service_h9xc5fi'; // Reemplaza con tu ID de servicio correcto
      const templateId = 'template_1bmkoc5'; // Reemplaza con tu ID de plantilla

      await emailjs.sendForm(serviceId, templateId, form.current);

      //console.log('Correo enviado correctamente');
      setMessage('¡Formulario enviado con exito!'); // Establece el mensaje de éxito
      setShowMessage(true); // Muestra el mensaje
      form.current.reset(); // Resetea el formulario después de enviar el correo
    } catch (error) {
      //console.error('Error al enviar el correo:', error);
      setMessage('No se pudo enviar el formulario'); // Establece el mensaje de error
      setShowMessage(true); // Muestra el mensaje
    }
  };

  // Efecto para ocultar el mensaje después de 4 segundos
  useEffect(() => {
    if (showMessage) {
      const timer = setTimeout(() => {
        setShowMessage(false); // Oculta el mensaje
      }, 4000);

      // Limpiar el temporizador al desmontar el componente
      return () => clearTimeout(timer);
    }
  }, [showMessage]);

  emailjs.init('0biM3Cjhn5bwlSsZR');
  return (
    <>
      <Navbar />
      <section className='pb-20 pt-56 bg-center bg-fondo bg-cover'>
        <div className='items-start justify-start grid'>
          <div className='z-10 xl:pl-72 sm:pl-24 pl-6'>
            <p className='text-6xl text-white font-bold pb-2'>Contacto</p>
            <div className='w-auto focus:outline-none border-b-8 border-customRed' />
          </div>
        </div>
      </section>
      <AtrategicAllies />
      <form ref={form} onSubmit={sendEmail} id='contacto' className='text-gray-600 body-font relative'>
        <div className='container px-5 pb-20 mx-auto flex sm:flex-nowrap flex-wrap'>
          <div className='lg:w-2/3 md:w-1/2 bg-gray-300 rounded-lg overflow-hidden sm:mr-10 p-10 flex items-end justify-start relative'>
            <iframe
              width='100%'
              height='100%'
              className='absolute inset-0'
              frameBorder='0'
              title='map'
              allowFullScreen=''
              loading='lazy'
              referrerPolicy='no-referrer-when-downgrade'
              style={{ border: 0 }}
              src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31914.032699135856!2d-79.66145773082995!3d0.963596937473504!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8fd4beb08afdae79%3A0x58e2517154076f6!2sEsmeraldas!5e0!3m2!1ses-419!2sec!4v1720734804686!5m2!1ses-419!2sec'
            />
            <div className='bg-white relative flex flex-wrap py-6 rounded shadow-md'>
              <div className='lg:w-1/2 px-6'>
                <h2 className='title-font font-semibold text-gray-900 tracking-widest text-xs'>ADDRESS</h2>
                <p className='mt-1'>Esmeraldas</p>
                <p className='mt-1'>Calles 9 de octubre n°5 y Av. 2da Simón Bolívar. Mz. 16.</p>
              </div>
              <div className='lg:w-1/2 px-6 mt-4 lg:mt-0'>
                <h2 className='title-font font-semibold text-gray-900 tracking-widest text-xs'>EMAIL</h2>
                <a href='mailto:administracion@jbocese.com' className='text-customBlue hover:text-customBlue/80 leading-relaxed'>Administracion@jbocese.com</a>
                <h2 className='title-font font-semibold text-gray-900 tracking-widest text-xs mt-4'>Celular</h2>
                <a href='tel:098-666-0737' className='text-customBlue hover:text-customBlue/80 leading-relaxed'>098-666-0737</a>
              </div>
            </div>
          </div>
          <div className='lg:w-1/3 md:w-1/2 bg-white flex flex-col md:ml-auto w-full md:py-8 mt-8 md:mt-0'>
            <h2 className='text-gray-900 text-lg mb-1 title-font font-bold'>Area De Contacto</h2>
            <p className='leading-relaxed mb-5 text-gray-600 text-justify'>Ofrecemos soluciones integrales que garantizan un mantenimiento óptimo y seguro de embarcaciones, respaldadas por nuestro profundo conocimiento de la industria marítima y las necesidades del comercio exterior.</p>
            <div className='relative mb-4'>
              <fieldset>
                <label htmlFor='name' className='leading-7 text-sm text-gray-600 font-bold'>Nombres y Apellidos</label>
                <input required placeholder='Ej: Joao A********' type='text' id='name' name='name' className='w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out' />
              </fieldset>
            </div>
            <div className='relative mb-4'>
              <fieldset>
                <label htmlFor='number' className='leading-7 text-sm text-gray-600 font-bold'>Celular</label>
                <input
                  placeholder='Ej: 0987654321'
                  type='text'
                  id='number'
                  name='number'
                  inputMode='numeric'
                  pattern='[0-9]*'
                  maxLength='10'
                  required
                  className='w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out'
                  onInput={(e) => {
                    e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, 10);
                  }}
                />
              </fieldset>
            </div>
            <div className='relative mb-4'>
              <fieldset>
                <label htmlFor='email' className='leading-7 text-sm text-gray-600 font-bold'>Correo</label>
                <input required placeholder='Ej: email@email.com' type='email' id='email' name='email' className='w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out' />
              </fieldset>
            </div>
            <div className='relative mb-4'>
              <fieldset>
                <label htmlFor='message' className='leading-7 text-sm text-gray-600 font-bold'>Message</label>
                <textarea required placeholder='Ej: Mensaje' id='message' name='message' className='w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 h-32 text-base outline-none text-gray-700 py-1 px-3 resize-none leading-6 transition-colors duration-200 ease-in-out'></textarea>
              </fieldset>
            </div>
            <div>
              {showMessage && <div className='text-center text-customBlue pb-3 font-bold'>{message}</div>} {/* Muestra el mensaje de éxito o error */}
              <button className='text-white bg-customBlue border-0 py-2 px-6 focus:outline-none hover:bg-customBlue/90 rounded text-lg w-full font-bold'>
                Enviar
              </button>
            </div>
          </div>
        </div>
      </form>
      <Footer />
    </>
  )
}