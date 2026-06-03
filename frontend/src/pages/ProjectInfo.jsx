import React from 'react';
import { Info, Code, Database, Server, Box, CheckCircle, Smartphone, Globe, ShieldCheck } from 'lucide-react';
import '../index.css';

const ProjectInfo = () => {
  const StackCard = ({ icon: Icon, title, description, color, details }) => (
    <div className="card animate-fade-in" style={{ padding: '25px', display: 'flex', flexDirection: 'column', gap: '15px', borderTop: `5px solid ${color}`, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '-10px', right: '-10px', opacity: 0.1 }}>
        <Icon size={80} color={color} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ padding: '10px', borderRadius: '12px', backgroundColor: `${color}15` }}>
          <Icon size={26} color={color} />
        </div>
        <h3 style={{ margin: 0, fontSize: '1.4rem' }}>{title}</h3>
      </div>
      <p style={{ margin: 0, color: 'var(--text-color)', opacity: 0.8, lineHeight: '1.6', fontSize: '0.95rem' }}>
        {description}
      </p>
      {details && (
        <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          {details.map((d, i) => <li key={i} style={{ marginBottom: '5px' }}>{d}</li>)}
        </ul>
      )}
    </div>
  );

  return (
    <div className="page-container animate-fade-in" style={{ paddingBottom: '60px' }}>
      <div style={{ textAlign: 'center', marginBottom: '50px' }}>
        <h2 style={{ fontSize: '3rem', marginBottom: '15px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '20px' }} className="gradient-text">
          <Info color="var(--primary-gold)" size={48} /> Acerca del Proyecto
        </h2>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-color)', opacity: 0.9, maxWidth: '800px', margin: '0 auto', lineHeight: '1.6' }}>
          <strong>FUT Manager</strong> es una plataforma vanguardista para la gestión de activos deportivos, combinando una arquitectura backend robusta con una interfaz de usuario inmersiva inspirada en la élite del fútbol mundial.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '30px' }}>
        <StackCard 
          icon={Code} 
          title="React & Frontend Moderno" 
          description="Interfaz reactiva de alto rendimiento optimizada para una experiencia de usuario fluida y visualmente atractiva." 
          color="#61dafb" 
          details={[
            "Navegación fluida con React Router 6",
            "Gestión de estado eficiente con Hooks",
            "Gráficas dinámicas mediante Recharts",
            "Sistema de notificaciones Toast personalizado"
          ]}
        />
        <StackCard 
          icon={Server} 
          title="Spring Boot Ecosystem" 
          description="Core empresarial desarrollado en Java, garantizando escalabilidad, seguridad y una gestión impecable de la lógica de negocio." 
          color="#6db33f" 
          details={[
            "API RESTful estandarizada",
            "Arquitectura desacoplada con DTOs",
            "Mapeo de alto rendimiento con MapStruct",
            "Inyección de dependencias avanzada"
          ]}
        />
        <StackCard 
          icon={Database} 
          title="Persistencia & MySQL" 
          description="Estructura de datos relacional modelada para maximizar la integridad y rapidez en las consultas de plantilla y mercado." 
          color="#f29111" 
          details={[
            "ORM mediante Hibernate y JPA",
            "Relaciones optimizadas @ManyToOne",
            "Validaciones de integridad en base de datos",
            "DataLoader automático para despliegue rápido"
          ]}
        />
        <StackCard 
          icon={Box} 
          title="Docker & Orquestación" 
          description="Infraestructura como código mediante contenedores, permitiendo un despliegue consistente en cualquier entorno." 
          color="#2496ed" 
          details={[
            "Contenedores aislados para cada servicio",
            "Redes internas seguras en Docker Network",
            "Configuración optimizada mediante Compose",
            "Persistencia de volúmenes para MySQL"
          ]}
        />
        <StackCard 
          icon={ShieldCheck} 
          title="JUnit & Mockito Testing" 
          description="Filosofía de desarrollo orientada a la calidad, garantizando que cada componente cumpla con su propósito." 
          color="#e74c3c" 
          details={[
            "Pruebas unitarias de servicios críticos",
            "Simulación de repositorios con Mockito",
            "Dashboard de diagnóstico integrado en UI",
            "Verificación de integridad en DTO Mappings"
          ]}
        />
        <StackCard 
          icon={Globe} 
          title="Estándares de Diseño" 
          description="Estética premium orientada al gaming profesional, con un enfoque en la legibilidad y la interacción intuitiva." 
          color="#9b59b6" 
          details={[
            "Diseño adaptativo (Responsive Design)",
            "Modo oscuro inmersivo (Dark UI)",
            "Micro-animaciones CSS3",
            "Tipografía moderna y legible"
          ]}
        />
      </div>

      <div className="card" style={{ marginTop: '50px', padding: '30px', textAlign: 'center', background: 'rgba(255,255,255,0.02)' }}>
        <h3 style={{ marginBottom: '15px' }}>Propósito Académico</h3>
        <p style={{ margin: 0, opacity: 0.8, lineHeight: '1.7' }}>
          Este proyecto ha sido desarrollado como parte del módulo de <strong>Entornos de Desarrollo</strong>, demostrando la aplicación práctica de patrones de diseño, metodologías ágiles de testing y el despliegue moderno de aplicaciones empresariales.
        </p>
      </div>
    </div>
  );
};

export default ProjectInfo;
