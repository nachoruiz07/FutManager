import React from 'react';
import { Info, Code, Database, Server, Box } from 'lucide-react';
import '../index.css';

const ProjectInfo = () => {
  const StackCard = ({ icon: Icon, title, description, color }) => (
    <div className="card animate-fade-in" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '15px', borderTop: `4px solid ${color}` }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{ padding: '10px', borderRadius: '10px', backgroundColor: `${color}20` }}>
          <Icon size={24} color={color} />
        </div>
        <h3 style={{ margin: 0 }}>{title}</h3>
      </div>
      <p style={{ margin: 0, color: 'var(--text-color)', opacity: 0.8, lineHeight: '1.5' }}>
        {description}
      </p>
    </div>
  );

  return (
    <div className="page-container animate-fade-in">
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '10px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '15px' }}>
          <Info color="#6366f1" size={40} /> Acerca del Proyecto
        </h2>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-color)', opacity: 0.8, maxWidth: '600px', margin: '0 auto' }}>
          FUT Manager es una aplicación Full-Stack creada para la gestión de equipos y jugadores, utilizando tecnologías líder en la industria.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        <StackCard 
          icon={Code} 
          title="React & Frontend" 
          description="Interfaz moderna, reactiva y fluida utilizando React, React Router y Lucide UI. Soporte para modo oscuro e interacciones suaves (animaciones CSS)." 
          color="#61dafb" 
        />
        <StackCard 
          icon={Server} 
          title="Spring Boot & API" 
          description="Backend robusto en Java con Spring Boot. Incluye validaciones, DTOs con MapStruct para abstracción limpia entre controlador y base de datos." 
          color="#6db33f" 
        />
        <StackCard 
          icon={Database} 
          title="MySQL & Datos" 
          description="Persistencia de datos relacional modelada con JPA y Hibernate. Gestión eficiente de relaciones cruzadas entre Jugadores y Equipos." 
          color="#f29111" 
        />
        <StackCard 
          icon={Box} 
          title="Docker & DevOps" 
          description="Contenedorización completa. Base de datos e inicialización integradas en un archivo docker-compose para rápido despliegue y desarrollo (Entornos de Desarrollo)." 
          color="#2496ed" 
        />
        <StackCard 
          icon={CheckCircleIcon} 
          title="JUnit & Testing" 
          description="Diseño guiado con pruebas unitarias para garantizar integridad de Spring Services e inyección de dependencias con Mockito." 
          color="#e74c3c" 
        />
      </div>
    </div>
  );
};

// Pequeño workaround para icono CheckCircle
const CheckCircleIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={props.size} height={props.size} viewBox="0 0 24 24" fill="none" stroke={props.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

export default ProjectInfo;
