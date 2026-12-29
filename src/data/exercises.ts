
export interface Exercise {
  id: string;
  name: string;
  category: string;
  difficulty: string;
  duration: string;
  muscles: string[];
  equipment: string;
  instructions: string[];
  commonMistakes: string[];
}

export const exercises: Exercise[] = [
  {
    id: 'squats',
    name: 'Squats',
    category: 'Strength',
    difficulty: 'Beginner',
    duration: '12 reps',
    muscles: ['Quadriceps', 'Glutes', 'Hamstrings'],
    equipment: 'No equipment',
    instructions: [
      'Stand with your feet about shoulder-width apart.',
      'Bend your knees and push your hips backwards.',
      'Lower your body while keeping your chest upright.',
      'Push through your feet to return to standing.'
    ],
    commonMistakes: [
      'Allowing the knees to collapse inward.',
      'Lifting the heels off the floor.',
      'Rounding the back.'
    ]
  },
  {
    id: 'push-ups',
    name: 'Push-ups',
    category: 'Strength',
    difficulty: 'Intermediate',
    duration: '10 reps',
    muscles: ['Chest', 'Shoulders', 'Triceps'],
    equipment: 'No equipment',
    instructions: [
      'Place your hands on the floor slightly wider than your shoulders.',
      'Keep your body straight from head to heels.',
      'Bend your elbows to lower your chest.',
      'Push back up while keeping your body aligned.'
    ],
    commonMistakes: [
      'Dropping the hips.',
      'Flaring the elbows excessively.',
      'Moving only the head.'
    ]
  },
  {
    id: 'jumping-jacks',
    name: 'Jumping Jacks',
    category: 'Cardio',
    difficulty: 'Beginner',
    duration: '30 seconds',
    muscles: ['Legs', 'Shoulders', 'Core'],
    equipment: 'No equipment',
    instructions: [
      'Stand upright with your feet together.',
      'Jump and move your feet apart.',
      'Raise both arms above your head.',
      'Jump back to the starting position.'
    ],
    commonMistakes: [
      'Landing with stiff knees.',
      'Moving arms and legs out of sync.'
    ]
  },
  {
    id: 'plank',
    name: 'Plank',
    category: 'Core',
    difficulty: 'Beginner',
    duration: '30 seconds',
    muscles: ['Abdominals', 'Core', 'Shoulders'],
    equipment: 'No equipment',
    instructions: [
      'Place your forearms on the floor.',
      'Extend your legs behind you.',
      'Keep your body in a straight line.',
      'Hold the position while breathing normally.'
    ],
    commonMistakes: [
      'Allowing the hips to drop.',
      'Raising the hips too high.',
      'Holding your breath.'
    ]
  },
  {
    id: 'lunges',
    name: 'Lunges',
    category: 'Strength',
    difficulty: 'Beginner',
    duration: '10 reps per leg',
    muscles: ['Quadriceps', 'Glutes', 'Hamstrings'],
    equipment: 'No equipment',
    instructions: [
      'Stand upright with your feet hip-width apart.',
      'Take a controlled step forward.',
      'Bend both knees while lowering your body.',
      'Push through the front foot to return.'
    ],
    commonMistakes: [
      'Taking steps that are too short.',
      'Allowing the front knee to collapse inward.',
      'Leaning too far forward.'
    ]
  },
  {
    id: 'mountain-climbers',
    name: 'Mountain Climbers',
    category: 'Cardio',
    difficulty: 'Intermediate',
    duration: '30 seconds',
    muscles: ['Core', 'Shoulders', 'Legs'],
    equipment: 'No equipment',
    instructions: [
      'Start in a high plank position.',
      'Keep your hands under your shoulders.',
      'Bring one knee towards your chest.',
      'Alternate legs in a controlled rhythm.'
    ],
    commonMistakes: [
      'Raising the hips excessively.',
      'Moving the hands away from their support position.',
      'Losing control of the movement.'
    ]
  },
  {
    id: 'glute-bridge',
    name: 'Glute Bridge',
    category: 'Strength',
    difficulty: 'Beginner',
    duration: '12 reps',
    muscles: ['Glutes', 'Hamstrings', 'Core'],
    equipment: 'No equipment',
    instructions: [
      'Lie on your back with knees bent.',
      'Keep your feet flat on the floor.',
      'Lift your hips by squeezing your glutes.',
      'Lower your hips slowly.'
    ],
    commonMistakes: [
      'Arching the lower back excessively.',
      'Pushing through the toes instead of the feet.',
      'Rushing the movement.'
    ]
  },
  {
    id: 'high-knees',
    name: 'High Knees',
    category: 'Cardio',
    difficulty: 'Beginner',
    duration: '30 seconds',
    muscles: ['Legs', 'Core', 'Hip Flexors'],
    equipment: 'No equipment',
    instructions: [
      'Stand upright with your feet hip-width apart.',
      'Lift one knee towards your chest.',
      'Lower it and lift the opposite knee.',
      'Continue alternating at a controlled pace.'
    ],
    commonMistakes: [
      'Leaning backwards excessively.',
      'Landing heavily.',
      'Losing balance.'
    ]
  }
];
