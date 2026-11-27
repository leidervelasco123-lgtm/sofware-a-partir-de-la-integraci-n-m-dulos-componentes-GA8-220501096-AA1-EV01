export const PRODUCTS = [
  { id: 'anillo-1', name: 'Anillo dorado', price: 120000, image: 'anillo.jpg', alt: 'Anillo dorado de diseño delicado' },
  { id: 'anillo-2', name: 'Anillo elegante', price: 135000, image: 'anillo 2.jpg', alt: 'Anillo elegante' },
  { id: 'cadena-1', name: 'Cadena fina', price: 40000, image: 'cadena 2.jpg', alt: 'Cadena fina' },
  { id: 'cadena-2', name: 'Cadena dorada', price: 110000, image: 'cadena.jpg', alt: 'Cadena dorada' },
  { id: 'camandula-1', name: 'Camándula clásica', price: 150000, image: 'camandulas 2.jpg', alt: 'Camándula religiosa' },
  { id: 'camandula-2', name: 'Camándula dorada', price: 110000, image: 'camandulas.jpg', alt: 'Camándula dorada' },
  { id: 'dije-1', name: 'Dije elegante', price: 160000, image: 'dije 2.png', alt: 'Dije elegante' },
  { id: 'dije-2', name: 'Dije clásico', price: 100000, image: 'dije.jpg', alt: 'Dije clásico' },
  { id: 'pulsera-1', name: 'Pulsera moderna', price: 80000, image: 'pulseras 2.jpg', alt: 'Pulsera moderna' },
  { id: 'pulsera-2', name: 'Pulsera elegante', price: 70000, image: 'pulseras.jpg', alt: 'Pulsera elegante' }
];
export const formatPrice = value => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(value);
