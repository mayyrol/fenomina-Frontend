import { useNavigate } from 'react-router-dom';
import heroIllustration from '../../../assets/oficina3.png';
import { reiniciarVista } from '../../auth/hooks/useVistaPersistente';

const FORMA_FOTO = `M415 340 C412 270 455 170 520 125 C560 100 620 96 675 108
  C760 130 845 215 857 300 C862 345 852 385 825 405 C800 422 765 418 730 402
  C685 380 640 375 590 385 C540 398 505 425 465 424 C430 422 416 385 415 340 Z`;

export default function HeroSection({ puedeVer }) {
  const navigate = useNavigate();

  return (
    <div style={styles.hero}>
      <div style={styles.texto}>
        <h1 style={styles.titulo}>
          <strong style={styles.negrita}>Tu nómina</strong>, bajo<br />
          control, siempre<br />
          <span style={styles.resaltado}>
            a tiempo
            <span style={styles.barraResaltado} />
          </span>
        </h1>
        <p style={styles.descripcion}>
          La solución integral para la gestión de nómina, prestaciones sociales y seguridad social de tus
          empresas. Administra la nómina de todos tus clientes con precisión, trazabilidad y en tiempo real.
        </p>
        {puedeVer && (
          <button style={styles.boton} onClick={() => { reiniciarVista('/empresas'); navigate('/empresas'); }}>
            IR A EMPRESAS
          </button>
        )}
      </div>

      <svg
        viewBox="400 0 468 525"
        preserveAspectRatio="xMaxYMin meet"
        style={styles.arte}
        role="img"
        aria-label="Equipo de Función Empresarial trabajando"
      >
        <defs>
          <clipPath id="hero-forma-foto">
            <path d={FORMA_FOTO} />
          </clipPath>
        </defs>

        <path
          fill="#E2F2E9"
          d="M655 0 H868 V432 C830 442 760 445 720 415 C650 360 560 190 575 105 C590 60 625 30 655 0 Z"
        />

        {/* Manchas amarillas */}
        <path fill="#FFF9AA" d="M551 112 C565 85 610 68 650 70 C690 73 712 95 712 125 V170 H551 Z" />
        <path fill="#FFF9AA" d="M553 385 C600 350 700 355 768 400 C750 440 700 460 660 457 C610 454 565 420 553 385 Z" />

        {/* Línea punteada */}
        <ellipse cx="590" cy="265" rx="180" ry="167" fill="none" stroke="#17200F" strokeWidth="1" strokeDasharray="3 3" />

        {/* Foto recortada */}
        <image
          href={heroIllustration}
          x="335" y="96" width="530" height="353"
          preserveAspectRatio="xMidYMid slice"
          clipPath="url(#hero-forma-foto)"
        />
      </svg>
    </div>
  );
}

const styles = {
  hero: {
    containerType: 'inline-size',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F8F9FD',
    overflow: 'hidden',
    fontFamily: "'Hind', sans-serif",
  },
  texto: { paddingLeft: 'clamp(20px, 3cqw, 38px)' },
  titulo: {
    fontSize: 'clamp(60px, 4.2cqw, 52px)',
    fontWeight: 300,
    color: '#17200F',
    lineHeight: 1,
    margin: '0 0 0.7em',
  },
  negrita: { fontWeight: 700 },
  resaltado: { position: 'relative', display: 'inline-block', zIndex: 0 },
  barraResaltado: {
    position: 'absolute', left: 0, right: '-0.1em', bottom: '-0.08em', height: '0.27em',
    backgroundColor: '#FFF9AA', zIndex: -1,
  },
  descripcion: {
    fontSize: 'clamp(16px, 1.1cqw, 14px)',
    color: '#6B6B75',
    lineHeight: 1.45,
    maxWidth: '28.5em',
    margin: '0 0 22px',
  },
  boton: {
    backgroundColor: '#FFF9AA', color: '#17200F', border: 'none', borderRadius: '8px',
    padding: '14px 28px', fontSize: '13px', fontWeight: 700, fontFamily: "'Hind', sans-serif",
    cursor: 'pointer',
  },
  arte: { width: 'min(46%, 520px)', aspectRatio: '468 / 525', flexShrink: 0, display: 'block' },
};