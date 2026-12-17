import type { ImageMetadata } from 'astro';
import trafico from '@/assets/fotos/trafico.jpg';
import documental from '@/assets/fotos/documental.jpg';
import protector from '@/assets/fotos/protector.jpg';
import offshore from '@/assets/fotos/offshore.jpg';
import inspecciones from '@/assets/fotos/inspecciones.jpg';
import practicaje from '@/assets/fotos/practicaje.jpg';

export const empresa = {
  nombre: 'JB Oceanic Services OCESE S.A.',
  corto: 'JB OCESE',
  correo: 'administracion@jbocese.com',
  telefono: '098-666-0737',
  telefonoHref: 'tel:+593986660737',
  ciudad: 'Esmeraldas',
  direccion: 'Calles 9 de octubre n.º 5 y Av. 2da Simón Bolívar, Mz. 16',
};

export const menu = [
  { href: '/', texto: 'Inicio' },
  { href: '/nosotros', texto: 'Nosotros' },
  { href: '/linea-de-negocios', texto: 'Líneas de negocio' },
  { href: '/trabaja-con-nosotros', texto: 'Trabaja con nosotros' },
];

export const legales = [
  { href: '/preguntas-frecuentes', texto: 'Preguntas frecuentes' },
  { href: '/terminos-y-condiciones', texto: 'Términos y condiciones' },
  { href: '/politica-de-privacidad', texto: 'Política de privacidad' },
];

export interface Servicio {
  id: string;
  /** Dirección de su página: /linea-de-negocios/<ruta> */
  ruta: string;
  nombre: string;
  resumen: string;
  detalle: string;
  /** Etapas de la escala (índices de `etapas`) en las que interviene */
  etapas: number[];
  hacemos: string[];
  necesitamos: string[];
  foto: ImageMetadata;
  alt: string;
  foco: string;
}

export const servicios: Servicio[] = [
  {
    id: 'trafico',
    ruta: 'trafico-internacional-y-cabotaje',
    nombre: 'Tráfico internacional y cabotaje',
    resumen: 'Agencia para buques que llegan del exterior o navegan entre puertos del país.',
    detalle:
      'Representamos al buque ante el puerto tanto si llega del exterior como si navega entre puertos ecuatorianos. Seguimos la escala desde el aviso de arribo hasta el zarpe.',
    etapas: [0, 1, 2, 3, 4],
    hacemos: [
      'Avisamos el arribo y coordinamos la entrada con el puerto y las autoridades.',
      'Pedimos práctico, remolcadores y muelle según el plan de la escala.',
      'Atendemos a la tripulación y el abastecimiento mientras el buque está en puerto.',
      'Gestionamos el despacho de salida hacia el siguiente puerto, nacional o extranjero.',
    ],
    necesitamos: [
      'Nombre, bandera y tipo de buque',
      'Puerto y fecha estimada de arribo',
      'Último puerto y próximo destino',
      'Carga y operación prevista',
    ],
    foto: trafico,
    alt: 'Buque tanque azul navegando frente a la costa',
    foco: '70% 50%',
  },
  {
    id: 'documental',
    ruta: 'agenciamiento-documental',
    nombre: 'Agenciamiento documental',
    resumen: 'Los papeles de entrada, estadía y salida del buque.',
    detalle:
      'Preparamos y presentamos los documentos de entrada, estadía y salida que piden las autoridades portuarias.',
    etapas: [0, 1, 4],
    hacemos: [
      'Reunimos y revisamos la documentación del buque antes del arribo.',
      'Presentamos los documentos de entrada a las autoridades portuarias.',
      'Seguimos los trámites abiertos durante la estadía.',
      'Preparamos los documentos de salida para el zarpe.',
    ],
    necesitamos: [
      'Certificados vigentes del buque',
      'Listas de tripulación y pasajeros',
      'Documentos de la carga',
      'Fecha estimada de arribo y de zarpe',
    ],
    foto: documental,
    alt: 'Dos personas revisan un documento sobre una carpeta',
    foco: '45% 50%',
  },
  {
    id: 'protector',
    ruta: 'agente-protector',
    nombre: 'Agente protector',
    resumen: 'Cuidamos los intereses del armador mientras el buque está en puerto.',
    detalle:
      'Cuando el fletador nombra al agente, el armador necesita a alguien de su lado. Vigilamos la operación en su nombre, revisamos tiempos y gastos y le informamos directamente.',
    etapas: [3],
    hacemos: [
      'Representamos los intereses del armador frente al agente nombrado por el fletador.',
      'Seguimos la operación y registramos los tiempos de la estadía.',
      'Revisamos los gastos de puerto.',
      'Informamos directamente al armador.',
    ],
    necesitamos: [
      'Nombre del buque y puerto de escala',
      'Agente nombrado por el fletador',
      'Puntos del contrato de fletamento que debemos vigilar',
      'Contacto del armador para los informes',
    ],
    foto: protector,
    alt: 'Tripulante con overol naranja y casco blanco en la cubierta de un buque',
    foco: '74% 50%',
  },
  {
    id: 'offshore',
    ruta: 'proyectos-offshore',
    nombre: 'Proyectos offshore',
    resumen: 'Apoyo logístico a las operaciones costa afuera.',
    detalle:
      'Damos apoyo en tierra a los trabajos costa afuera: agencia de las embarcaciones, trámites y abastecimiento desde el puerto.',
    etapas: [0, 3, 4],
    hacemos: [
      'Agenciamos las embarcaciones que participan en el proyecto.',
      'Gestionamos en tierra los trámites portuarios.',
      'Coordinamos el abastecimiento desde el puerto.',
    ],
    necesitamos: [
      'Ubicación y duración del proyecto',
      'Embarcaciones que participan',
      'Materiales y suministros previstos',
      'Contacto del responsable en tierra',
    ],
    foto: offshore,
    alt: 'Plataforma petrolera iluminada al anochecer',
    foco: '42% 50%',
  },
  {
    id: 'inspecciones',
    ruta: 'inspecciones-especializadas',
    nombre: 'Inspecciones especializadas',
    resumen: 'Coordinamos a los inspectores que el buque necesita durante su escala.',
    detalle:
      'Coordinamos las inspecciones que pide el buque, el armador o la autoridad, y las encajamos en el tiempo de la escala.',
    etapas: [1, 3],
    hacemos: [
      'Coordinamos al inspector que pide el buque, el armador o la autoridad.',
      'Acordamos con la terminal el acceso y la hora de la visita.',
      'Acompañamos la inspección a bordo.',
    ],
    necesitamos: [
      'Tipo de inspección y quién la solicita',
      'Nombre del buque y puerto de escala',
      'Fecha estimada de arribo y tiempo en puerto',
    ],
    foto: inspecciones,
    alt: 'Inspector con casco amarillo y chaqueta naranja junto a una barcaza y grúas de puerto',
    foco: '17% 50%',
  },
  {
    id: 'practicaje',
    ruta: 'practicaje',
    nombre: 'Practicaje',
    resumen: 'Pedimos el práctico y seguimos la maniobra de entrada y salida.',
    detalle:
      'Pedimos el práctico para la hora prevista y seguimos la maniobra de entrada, atraque y salida junto al capitán y la terminal.',
    etapas: [2, 4],
    hacemos: [
      'Pedimos el práctico para la hora prevista de entrada y de salida.',
      'Comunicamos los cambios de horario al práctico, al buque y a la terminal.',
      'Seguimos la maniobra hasta que el buque queda atracado o fuera del canal.',
    ],
    necesitamos: [
      'Eslora, manga y calado del buque',
      'Fecha y hora estimadas de arribo',
      'Muelle o fondeadero previsto',
    ],
    foto: practicaje,
    alt: 'Lancha de prácticos roja y blanca navegando a toda velocidad',
    foco: '44% 50%',
  },
];

export const etapas = [
  {
    titulo: 'Aviso de arribo',
    texto: 'Antes de que el buque llegue, reunimos su documentación y avisamos a las autoridades del puerto.',
  },
  {
    titulo: 'Fondeo',
    texto: 'Con el buque al ancla, coordinamos las visitas e inspecciones que necesita para ser recibido.',
  },
  {
    titulo: 'Practicaje',
    texto: 'El práctico sube a bordo y guía la entrada por el canal. Nosotros lo pedimos y seguimos la maniobra.',
  },
  {
    titulo: 'Operación en muelle',
    texto: 'Mientras se trabaja la carga, atendemos a la tripulación, el abastecimiento y los intereses del armador.',
  },
  {
    titulo: 'Zarpe',
    texto: 'Cerramos los documentos de salida y el buque sigue hacia su próximo puerto.',
  },
];
