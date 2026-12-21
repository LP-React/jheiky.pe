import type { ImageMetadata } from 'astro';
import rabbit from '../assets/landing/storyboard/06-bufanda.png';

const sources = import.meta.glob<{ default: ImageMetadata }>('../assets/landing/clasicos/*.png', { eager: true });

export const classicPieces = [
  { name: 'Conejo', file: 'conejo', detail: 'Orejas largas y bufanda borgoña.', caption: 'Su conejo, con su bufanda favorita.' },
  { name: 'Oso', file: 'oso', detail: 'Tejido color caramelo.', caption: 'Un osito como el que abrazaba de niña.' },
  { name: 'Zorro', file: 'zorro', detail: 'Terracota y crema, con cola esponjada.', caption: 'El zorro de su cuento favorito.' },
  { name: 'Oveja', file: 'oveja', detail: 'Textura rizada color crema.', caption: 'Una ovejita para sus noches de cuentos.' },
  { name: 'Rana', file: 'rana', detail: 'Verde salvia con vientre crema.', caption: 'La ranita que siempre dibuja.' },
  { name: 'Gato', file: 'gato', detail: 'Gris con bigotes bordados.', caption: 'Su gato, hasta con los mismos bigotes.' },
  { name: 'Perro', file: 'perro', detail: 'Color crema y orejas cacao.', caption: 'Su perrito, con esas orejas que adora.' },
  { name: 'Ballena', file: 'ballena', detail: 'Azul suave con un pequeño chorro tejido.', caption: 'Una ballena para recordar su primer viaje al mar.' },
  { name: 'Pulpo', file: 'pulpo', detail: 'Rosa apagado con tentáculos en dos tonos.', caption: 'Un pulpo rosa para quien nunca suelta un abrazo.' },
  { name: 'Pato', file: 'pato', detail: 'Hilo crema con pico dorado.', caption: 'Un patito como los que mira en el parque.' },
].map((piece) => ({
  ...piece,
  source: piece.file === 'conejo' ? rabbit : sources[`../assets/landing/clasicos/${piece.file}.png`].default,
}));
