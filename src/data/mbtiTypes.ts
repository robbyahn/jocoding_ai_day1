export interface MBTIType {
  id: string;
  title: string;
  description: string;
  traits: string[];
  color: string;
}

export const mbtiTypes: Record<string, MBTIType> = {
  INTJ: {
    id: 'INTJ',
    title: 'The Architect',
    description: 'Imaginative and strategic thinkers, with a plan for everything.',
    traits: ['Strategic', 'Independent', 'Analytical'],
    color: '#6c5ce7'
  },
  INTP: {
    id: 'INTP',
    title: 'The Logician',
    description: 'Innovative inventors with an unquenchable thirst for knowledge.',
    traits: ['Philosophical', 'Objective', 'Abstract'],
    color: '#a29bfe'
  },
  ENTJ: {
    id: 'ENTJ',
    title: 'The Commander',
    description: 'Bold, imaginative and strong-willed leaders, always finding a way – or making one.',
    traits: ['Decisive', 'Strategic', 'Charismatic'],
    color: '#00cec9'
  },
  ENTP: {
    id: 'ENTP',
    title: 'The Debater',
    description: 'Smart and curious thinkers who cannot resist an intellectual challenge.',
    traits: ['Inventive', 'Enthusiastic', 'Quick-witted'],
    color: '#81ecec'
  },
  INFJ: {
    id: 'INFJ',
    title: 'The Advocate',
    description: 'Quiet and mystical, yet very inspiring and tireless idealists.',
    traits: ['Compassionate', 'Insightful', 'Idealistic'],
    color: '#00b894'
  },
  INFP: {
    id: 'INFP',
    title: 'The Mediator',
    description: 'Poetic, kind and altruistic people, always eager to help a good cause.',
    traits: ['Empathetic', 'Creative', 'Kind'],
    color: '#55efc4'
  },
  ENFJ: {
    id: 'ENFJ',
    title: 'The Protagonist',
    description: 'Charismatic and inspiring leaders, able to mesmerize their listeners.',
    traits: ['Social', 'Inspirational', 'Altruistic'],
    color: '#fab1a0'
  },
  ENFP: {
    id: 'ENFP',
    title: 'The Campaigner',
    description: 'Enthusiastic, creative and sociable free spirits, who can always find a reason to smile.',
    traits: ['Enthusiastic', 'Free-spirited', 'Creative'],
    color: '#ff7675'
  },
  ISTJ: {
    id: 'ISTJ',
    title: 'The Logistician',
    description: 'Practical and fact-minded individuals, whose reliability cannot be doubted.',
    traits: ['Responsible', 'Practical', 'Orderly'],
    color: '#fdcb6e'
  },
  ISFJ: {
    id: 'ISFJ',
    title: 'The Defender',
    description: 'Very dedicated and warm protectors, always ready to defend their loved ones.',
    traits: ['Loyal', 'Supportive', 'Methodical'],
    color: '#ffeaa7'
  },
  ESTJ: {
    id: 'ESTJ',
    title: 'The Executive',
    description: 'Excellent administrators, unsurpassed at managing things – or people.',
    traits: ['Organized', 'Direct', 'Efficient'],
    color: '#e17055'
  },
  ESFJ: {
    id: 'ESFJ',
    title: 'The Consul',
    description: 'Extraordinarily caring, social and popular people, always eager to help.',
    traits: ['Sociable', 'Warm', 'Harmonious'],
    color: '#d63031'
  },
  ISTP: {
    id: 'ISTP',
    title: 'The Virtuoso',
    description: 'Bold and practical experimenters, masters of all kinds of tools.',
    traits: ['Adventurous', 'Logical', 'Pragmatic'],
    color: '#0984e3'
  },
  ISFP: {
    id: 'ISFP',
    title: 'The Adventurer',
    description: 'Flexible and charming artists, always ready to explore and experience something new.',
    traits: ['Artistic', 'Sensitive', 'Spontaneous'],
    color: '#74b9ff'
  },
  ESTP: {
    id: 'ESTP',
    title: 'The Entrepreneur',
    description: 'Smart, energetic and very perceptive people, who truly enjoy living on the edge.',
    traits: ['Energetic', 'Action-oriented', 'Perceptive'],
    color: '#2d3436'
  },
  ESFP: {
    id: 'ESFP',
    title: 'The Entertainer',
    description: 'Spontaneous, energetic and enthusiastic people – life is never boring around them.',
    traits: ['Vivacious', 'Expressive', 'Sociable'],
    color: '#636e72'
  }
};
