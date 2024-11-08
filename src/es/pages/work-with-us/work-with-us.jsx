import { useRef, useState, useEffect } from 'react';

import Navbar from '../../navbar/navbarEs'
import Footer from '../../footer/footerEs'

import emailjs from '@emailjs/browser';

export default function WorkWithUs() {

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
            <p className='text-6xl text-white font-bold pb-2'>Trabaja con Nosotros</p>
            <div className='w-auto focus:outline-none border-b-8 border-customRed' />
          </div>
        </div>
      </section>
      <form ref={form} onSubmit={sendEmail} id='contacto' className='text-gray-600 body-font relative'>
        <div className='container px-5 py-20 mx-auto flex sm:flex-nowrap flex-wrap'>
          <div className='bg-white flex flex-col md:ml-auto w-full md:py-8 mt-8 md:mt-0'>
            <h2 className='text-customBlue text-center text-4xl mb-10 title-font font-bold'>¡Sumate a <span className='text-customRed'>Nuestro Equipo!</span></h2>
            <p className='leading-relaxed mb-5 text-gray-600 text-justify xl:px-48 md:px-20 px-2'>En <span className='font-bold'>JB OCEANIC SERVICES OCESE S.A.</span> buscamos profesionales capacitados y apasionados por el desarrollo personal y profesional. Si eres un profesional en busca de una oportunidad de crecimiento, te invitamos a formar parte de nuestra empresa.</p>
            <div className='xl:px-48 md:px-20 px-2'>
              <div className='flex flex-wrap -m-2 pb-4'>
                <div className='p-2 w-1/2'>
                  <div className='relative'>
                    <fieldset>
                      <label htmlFor='name' className='leading-7 text-sm text-gray-600 font-bold'>Nombres y Apellidos</label>
                      <input required placeholder='Ej: Joao A********' type='text' id='name' name='name'
                        className='w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out' />
                    </fieldset>
                  </div>
                </div>
                <div className='p-2 w-1/2'>
                  <div className='relative'>
                    <fieldset>
                      <label htmlFor='email' className='leading-7 text-sm text-gray-600 font-bold'>Correo</label>
                      <input required placeholder='Ej: email@email.com' type='email' id='email' name='email'
                        className='w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out' />
                    </fieldset>
                  </div>
                </div>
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
        </div>
      </form>
      <Footer />
    </>
  )
}