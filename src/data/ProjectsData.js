import coverIPEYS from '../assets/images/projects/IPEYS/cover.webp';
import imagen1_IPEYS from '../assets/images/projects/IPEYS/imagen1.webp';
import imagen2_IPEYS from '../assets/images/projects/IPEYS/imagen2.webp';
import coverChoquehuanca from '../assets/images/projects/CHOQUEHUANCA/cover.webp';
import imagen1_choquehuanca from '../assets/images/projects/CHOQUEHUANCA/imagen1.webp';
import imagen2_choquehuanca from '../assets/images/projects/CHOQUEHUANCA/imagen2.webp';
import imagen3_choquehuanca from '../assets/images/projects/CHOQUEHUANCA/imagen3.webp';
import imagen4_choquehuanca from '../assets/images/projects/CHOQUEHUANCA/imagen4.webp';
import imagen5_choquehuanca from '../assets/images/projects/CHOQUEHUANCA/imagen5.webp';

const ProjectsData = [
  // {
  //   id: 'grupoipeys',
  //   name: 'IPEYS',
  //   description:
  //     'Directorio comercial que facilita la búsqueda de empresas,profesionales y servicios mediante categorías,perfiles detallados y herramientas de búsqueda.',
  //   cover: coverIPEYS,
  //   github: '',
  //   demo: '',
  //   site: 'https://grupoipeys.com/',
  //   technologies: ['react', 'laravel', 'javascript', 'biome', 'reactrouter'],
  //   role: 'Desarrollador FullStack',
  //   gallery: [
  //     { image: coverIPEYS, title: 'IPEYS' },
  //     { image: imagen1_IPEYS, title: 'IPEYS' },
  //     { image: imagen2_IPEYS, title: 'IPEYS' },
  //   ],
  //   descriptionComplete:
  //     'IPEYS es un directorio comercial diseñado para facilitar la búsqueda de empresas,profesionales y servicios de diferentes sectores. La plataforma organiza la información mediante categorías como Tecnología,Diseño y Medios,Gastronomía y Alimentos,permitiendo a los usuarios explorar distintas opciones y consultar información detallada de cada perfil. \n\nParticipé en el desarrollo de la interfaz y funcionalidades del sistema utilizando React y Vite,integrando el frontend con una API desarrollada en Laravel. Implementé la navegación entre categorías y perfiles,búsqueda y paginación,consulta de información mediante Axios y visualización de documentos PDF asociados a los perfiles.',
  // },
  {
    id: 'lavanderiachoquehuanca',
    name: 'Lavandería Choquehuanca',
    description:
      'Sitio web de Lavandería Choquehuanca,donde los clientes pueden conocer sus servicios,informarse sobre la empresa y encontrar fácilmente sus medios de contacto.',
    cover: coverChoquehuanca,
    github: 'https://github.com/JeremyVillodas/LavanderiaChoquehuanca',
    demo: 'https://lavanderia-choquehuanca.vercel.app/',
    site: '',
    technologies: ['react', 'javascript', 'biome', 'reactrouter'],
    role: 'Desarrollador FrontEnd',
    gallery: [
      { image: coverChoquehuanca, title: 'Lavandería Choquehuanca' },
      { image: imagen1_choquehuanca, title: 'Lavandería Choquehuanca' },
      { image: imagen2_choquehuanca, title: 'Lavandería Choquehuanca' },
      { image: imagen3_choquehuanca, title: 'Lavandería Choquehuanca' },
      { image: imagen4_choquehuanca, title: 'Lavandería Choquehuanca' },
      { image: imagen5_choquehuanca, title: 'Lavandería Choquehuanca' },
    ],
    descriptionComplete:
      'Lavandería Choquehuanca es un sitio web informativo desarrollado para presentar los servicios y la información de la empresa de forma clara y accesible. El sitio cuenta con diferentes secciones como Inicio,Servicios,Quiénes Somos y Contacto,permitiendo a los visitantes conocer los servicios ofrecidos y encontrar fácilmente los medios de contacto.\n\nEl proyecto fue desarrollado con React y Vite,implementando una interfaz responsive adaptada a dispositivos móviles,tablets y computadoras. También se integró un catálogo de servicios y accesos directos a los canales de contacto de la lavandería para facilitar la comunicación con potenciales clientes.',
  },
];

export default ProjectsData;
