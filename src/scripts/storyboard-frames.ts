export const storyboardFrames = [
  { file: '01-hebra', width: 475, height: 230, floor: 535 },
  { file: '02-anillo', width: 350, height: 220, floor: 545 },
  { file: '03-cuerpo', width: 385, height: 315, floor: 600 },
  { file: '04-piezas', width: 625, height: 470, floor: 665 },
  { file: '05-montado', width: 530, height: 530, floor: 660 },
  { file: '06-bufanda', width: 530, height: 530, floor: 660 },
  { file: '07-caja', width: 790, height: 545, floor: 665 },
  { file: '08-papel-y-tarjetas', width: 700, height: 580, floor: 675 },
  { file: '09-sello', width: 700, height: 580, floor: 675 },
  { file: '10-faja', width: 645, height: 560, floor: 675 },
] as const;

export const finishedRabbitIndex = storyboardFrames.findIndex(({ file }) => file === '06-bufanda');
