export type Dimension = 'EI' | 'SN' | 'TF' | 'JP';

export interface Question {
  id: number;
  text: string;
  dimension: Dimension;
  options: {
    text: string;
    value: 1 | -1; // 1 for the first trait (E, S, T, J), -1 for the second (I, N, F, P)
  }[];
}

export const questions: Question[] = [
  // E vs I
  {
    id: 1,
    text: "After a long week, how do you prefer to recharge?",
    dimension: 'EI',
    options: [
      { text: "Going out with friends and being social", value: 1 },
      { text: "Staying in for some quiet time alone", value: -1 }
    ]
  },
  {
    id: 2,
    text: "In a social gathering, you usually:",
    dimension: 'EI',
    options: [
      { text: "Interact with many people, including strangers", value: 1 },
      { text: "Interact with a few people you know well", value: -1 }
    ]
  },
  {
    id: 3,
    text: "New environments and people:",
    dimension: 'EI',
    options: [
      { text: "Energize me and make me feel alive", value: 1 },
      { text: "Drain me; I need time to process alone", value: -1 }
    ]
  },
  // S vs N
  {
    id: 4,
    text: "When learning something new, you prefer:",
    dimension: 'SN',
    options: [
      { text: "Practical applications and clear facts", value: 1 },
      { text: "Theoretical concepts and abstract ideas", value: -1 }
    ]
  },
  {
    id: 5,
    text: "You tend to focus more on:",
    dimension: 'SN',
    options: [
      { text: "What is happening right now in reality", value: 1 },
      { text: "What could happen in the future", value: -1 }
    ]
  },
  {
    id: 6,
    text: "When solving a problem, you rely on:",
    dimension: 'SN',
    options: [
      { text: "Past experiences and proven methods", value: 1 },
      { text: "Your intuition and creative possibilities", value: -1 }
    ]
  },
  // T vs F
  {
    id: 7,
    text: "When making a decision, you prioritize:",
    dimension: 'TF',
    options: [
      { text: "Logic, consistency, and objective truth", value: 1 },
      { text: "Personal values and the impact on others", value: -1 }
    ]
  },
  {
    id: 8,
    text: "In an argument, your goal is usually to:",
    dimension: 'TF',
    options: [
      { text: "Prove who is right based on facts", value: 1 },
      { text: "Find a harmonious solution for everyone", value: -1 }
    ]
  },
  {
    id: 9,
    text: "Others would describe you as:",
    dimension: 'TF',
    options: [
      { text: "Level-headed and analytical", value: 1 },
      { text: "Empathetic and warm-hearted", value: -1 }
    ]
  },
  // J vs P
  {
    id: 10,
    text: "How do you feel about schedules?",
    dimension: 'JP',
    options: [
      { text: "I love them; they help me stay organized", value: 1 },
      { text: "I find them restrictive; I prefer flexibility", value: -1 }
    ]
  },
  {
    id: 11,
    text: "Your workspace is usually:",
    dimension: 'JP',
    options: [
      { text: "Tidy and well-organized", value: 1 },
      { text: "A bit messy, but I know where everything is", value: -1 }
    ]
  },
  {
    id: 12,
    text: "When starting a project, you prefer to:",
    dimension: 'JP',
    options: [
      { text: "Plan everything out before beginning", value: 1 },
      { text: "Dive in and figure things out as you go", value: -1 }
    ]
  }
];
