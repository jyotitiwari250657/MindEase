import type { CopingTool } from '../../types';

export const copingToolsList: CopingTool[] = [
  {
    id: 'tool_box_breathing',
    category: 'breathing',
    titleKey: 'Box Breathing (4-4-4-4)',
    descriptionKey: 'A powerful technique used to quickly steady your heart rate, dissolve panic, and regain mental clarity.',
    durationMinutes: 3,
    iconName: 'Wind',
    steps: [
      { titleKey: 'Inhale', instructionsKey: 'Breathe in slowly through your nose for 4 seconds.', durationSeconds: 4 },
      { titleKey: 'Hold', instructionsKey: 'Gently hold your breath with relaxed shoulders for 4 seconds.', durationSeconds: 4 },
      { titleKey: 'Exhale', instructionsKey: 'Release your breath smoothly through your mouth for 4 seconds.', durationSeconds: 4 },
      { titleKey: 'Rest', instructionsKey: 'Pause and remain calm with empty lungs for 4 seconds.', durationSeconds: 4 },
    ],
  },
  {
    id: 'tool_478_breathing',
    category: 'breathing',
    titleKey: '4-7-8 Calming Breath',
    descriptionKey: 'An evidence-backed rhythmic breathing practice that activates your parasympathetic nervous system to ease acute stress.',
    durationMinutes: 4,
    iconName: 'Activity',
    steps: [
      { titleKey: 'Inhale', instructionsKey: 'Inhale quietly through your nose for 4 seconds.', durationSeconds: 4 },
      { titleKey: 'Hold', instructionsKey: 'Hold your breath comfortably for 7 seconds.', durationSeconds: 7 },
      { titleKey: 'Exhale', instructionsKey: 'Make a gentle whoosh sound as you exhale completely for 8 seconds.', durationSeconds: 8 },
    ],
  },
  {
    id: 'tool_grounding_54321',
    category: 'grounding',
    titleKey: '5-4-3-2-1 Sensory Grounding',
    descriptionKey: 'Engage your five physical senses to anchor your attention firmly in the present moment.',
    durationMinutes: 5,
    iconName: 'Anchor',
    steps: [
      { titleKey: '5 Things You See', instructionsKey: 'Notice 5 distinct objects around you (a pen, light shadow, tree outside).' },
      { titleKey: '4 Things You Feel', instructionsKey: 'Feel 4 physical textures (your chair, cloth on skin, feet on floor).' },
      { titleKey: '3 Things You Hear', instructionsKey: 'Listen for 3 ambient sounds (distant traffic, fan hum, bird chirp).' },
      { titleKey: '2 Things You Smell', instructionsKey: 'Notice 2 scents in the air (paper, coffee, fresh air).' },
      { titleKey: '1 Thing You Taste', instructionsKey: 'Notice 1 taste in your mouth or take a slow sip of water.' },
    ],
  },
  {
    id: 'tool_study_stress',
    category: 'study',
    titleKey: 'Study Pressure Decompression',
    descriptionKey: 'Fast mental reset techniques designed for students between intense study blocks and exam preparations.',
    durationMinutes: 5,
    iconName: 'BookOpen',
    steps: [
      { titleKey: 'Screen Break', instructionsKey: 'Look at an object at least 20 feet away for 20 seconds to relieve eye fatigue.' },
      { titleKey: 'Shoulder Drop', instructionsKey: 'Inhale deeply, roll your shoulders up to your ears, and drop them as you exhale.' },
      { titleKey: 'Thought Dump', instructionsKey: 'Write down 3 immediate tasks on scrap paper so your working memory can relax.' },
    ],
  },
  {
    id: 'tool_sleep_hygiene',
    category: 'sleep',
    titleKey: 'Night Wind-Down Ritual',
    descriptionKey: 'A soothing pre-sleep routine to calm racing thoughts and prepare your mind for restorative sleep.',
    durationMinutes: 10,
    iconName: 'Moon',
    steps: [
      { titleKey: 'Dim Lights', instructionsKey: 'Lower brightness and set phone to night mode or warm tones.' },
      { titleKey: 'Gratitude Reflection', instructionsKey: 'Acknowledge one small, positive thing that happened today.' },
      { titleKey: 'Progressive Relaxation', instructionsKey: 'Consciously unclench your jaw, soften your eyes, and relax your hands.' },
    ],
  },
];
