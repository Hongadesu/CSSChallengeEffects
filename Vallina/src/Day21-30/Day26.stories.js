import { createDay26, onMounted } from './Day26.js';

export default {
  title: 'Day21-30/Day26',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
};

export const Basic = {
  args: {
    cards: [
      {
        title: 'The couch',
        description: 'If you want to grow, get outside your comfort zone.',
      },
      {
        title: 'Failing is learning',
        description: 'Pick yourself up, dust yourself off, and start again.',
      },
      {
        title: 'Flowers and rainbows',
        description: 'Always be yourself, unless you can be a unicorn.',
      },
    ],
  },
  render: (args) => onMounted(createDay26(args)),
};
