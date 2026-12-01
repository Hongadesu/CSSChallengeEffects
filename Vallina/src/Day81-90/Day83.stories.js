import { createDay83 } from './Day83.js';

export default {
  title: 'Day81-90/Day83',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
};

export const Basic = {
  args: {
    numberOfRings: 30,
    numberOfStripes: 24,
    animationDuration: 4,
  },
  render: (args) => createDay83(args),
};
