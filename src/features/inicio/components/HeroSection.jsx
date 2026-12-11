import { useNavigate } from 'react-router-dom';
import heroIllustration from '../../../assets/oficina3.png';

export default function HeroSection({ puedeVer }) {
  const navigate = useNavigate();

  return (
    <div style={styles.hero}>
      <div style={styles.formasDecorativas}>
        <div style={styles.circuloAmarillo} />
        <div style={styles.circuloPunteado} />
      </div>

      <div style={styles.heroTexto}>
        <h1 style={styles.heroTitulo}>
          Tu nómina, <span style={styles.resaltado}>bajo control</span>, siempre a tiempo
        </h1>
        <p style={styles.heroDesc}>
          La solución integral para la gestión de nómina, prestaciones sociales y seguridad social de tus
          empresas. Administra la nómina de todos tus clientes con precisión, trazabilidad y en tiempo real.
        </p>
        {puedeVer && (
          <button style={styles.btnCta} onClick={() => navigate('/empresas')}>
            IR A EMPRESAS
          </button>
        )}
      </div>

      <div style={styles.heroImagen}>
        <img src={heroIllustration} alt="Equipo FENomina trabajando" style={styles.heroImg} />
      </div>
    </div>
  );
}

const styles = {
  hero: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '32px',
    padding: '40px 48px',
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.6)',
    borderRadius: '20px',
  },
  formasDecorativas: { position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 },
  circuloAmarillo: {
    position: 'absolute', top: '-30px', right: '220px', width: '140px', height: '140px',
    borderRadius: '50%', backgroundColor: '#fef3c7', opacity: 0.8,
  },
  circuloPunteado: {
    position: 'absolute', top: '20px', right: '40px', width: '320px', height: '320px',
    borderRadius: '50%', border: '2px dashed #0B662A', opacity: 0.35,
  },
  heroTexto: { flex: 1, maxWidth: '50%', zIndex: 1 },
  heroTitulo: { fontSize: '34px', fontWeight: '800', color: '#1a3a28', lineHeight: 1.3, marginBottom: '18px' },
  resaltado: { borderBottom: '4px solid #fbbf24' },
  heroDesc: { fontSize: '14px', color: '#4a6a58', lineHeight: 1.75, marginBottom: '24px' },
  btnCta: {
    backgroundColor: '#fbbf24', color: '#1a3a28', border: 'none', borderRadius: '8px',
    padding: '14px 28px', fontSize: '14px', fontWeight: '800', fontFamily: 'Nunito, sans-serif',
    cursor: 'pointer', letterSpacing: '0.5px',
  },
  heroImagen: { flex: '0 0 auto', zIndex: 1 },
  heroImg: {
    width: '320px', height: 'auto', borderRadius: '20px', objectFit: 'cover',
    boxShadow: '0 20px 40px rgba(3,65,35,0.25)',
  },
};