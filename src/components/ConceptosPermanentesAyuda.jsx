import { useState } from 'react';
import { HelpCircle } from 'lucide-react';

const TEXTOS = [
  ['Otros pagos que constituyen salario',
    'Hacen parte de la base de prima, cesantías e intereses sobre cesantías, y del IBC de seguridad social.'],
  ['Otros pagos que no constituyen salario',
    'No hacen parte de prima, cesantías ni intereses. Deben estar pactados expresamente como no salariales (art. 128 CST). Si superan el 40% de la remuneración total, el exceso se suma al IBC (Ley 1393 de 2010, art. 30).'],
  ['Retención en la fuente',
    'Se descuenta del neto en cada nómina. No afecta el IBC ni las prestaciones.'],
];

// Solo usa <span> para poder ir dentro de un <p>
export default function ConceptosPermanentesAyuda() {
  const [visible, setVisible] = useState(false);

  return (
    <span
      style={estilos.contenedor}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      <button
        type="button"
        aria-label="Cómo afectan estos conceptos"
        aria-expanded={visible}
        style={estilos.boton}
        onClick={() => setVisible(true)}
        onBlur={() => setVisible(false)}
      >
        <HelpCircle size={16} color="#0B662A" />
      </button>
      {visible && (
        <span role="tooltip" style={estilos.caja}>
          {TEXTOS.map(([titulo, texto]) => (
            <span key={titulo} style={estilos.parrafo}>
              <strong>{titulo}:</strong> {texto}
            </span>
          ))}
        </span>
      )}
    </span>
  );
}

const estilos = {
  contenedor: { position: 'relative', display: 'inline-flex' },
  boton: { background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'inline-flex' },
  caja: {
    position: 'absolute', top: '22px', left: 0, zIndex: 200, width: '360px',
    backgroundColor: '#fff', border: '1px solid #D0D0D0', borderRadius: '8px',
    boxShadow: '0 8px 24px rgba(0,0,0,0.12)', padding: '12px 14px',
    fontSize: '12px', fontWeight: 400, lineHeight: 1.5, color: '#272525', textAlign: 'left',
  },
  parrafo: { display: 'block', marginBottom: '8px' },
};