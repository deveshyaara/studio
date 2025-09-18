import type { User } from '@/contexts/auth-context';

export const mockUsers: User[] = [
  { id: '1', name: 'Alia Khan', email: 'teacher@demo.com', role: 'teacher', avatar: 'https://picsum.photos/seed/avatar1/100/100' },
  { id: '2', name: 'Ben Carter', email: 'ben@example.com', role: 'student', avatar: 'https://picsum.photos/seed/avatar2/100/100' },
  { id: '3', name: 'Chloe Davis', email: 'chloe@example.com', role: 'student', avatar: 'https://picsum.photos/seed/avatar3/100/100' },
  { id: '4', name: 'David Evans', email: 'david@example.com', role: 'student', avatar: 'https://picsum.photos/seed/avatar4/100/100' },
  { id: '5', name: 'teacher@demo.com', email: 'alia@example.com', role: 'teacher', avatar: 'https://picsum.photos/seed/avatar5/100/100' },
  { id: '6', name: 'student@demo.com', email: 'student@demo.com', role: 'student', avatar: 'https://picsum.photos/seed/avatar6/100/100' },
];

export const mockLessons = [
  { id: '1', title: 'Introduction to Bluetooth Mesh', content: 'This is a detailed lesson about the fundamentals of Bluetooth Mesh networking...', status: 'synced' },
  { id: '2', title: 'History of Ancient Civilizations', content: 'Explore the rise and fall of ancient empires, from Rome to the Indus Valley.', status: 'synced' },
  { id: '3', title: 'Fundamentals of Algebra', content: 'A comprehensive guide to algebraic equations, functions, and graphs.', status: 'pending' },
  { id: '4', title: 'The Art of the Renaissance', content: 'Discover the masterpieces of Leonardo, Michelangelo, and Raphael.', status: 'synced' },
];

export const mockQuizzes = [
  { id: '1', title: 'Bluetooth Mesh Basics', lessonId: '1', questions: 2 },
  { id: '2', title: 'Ancient Rome Quiz', lessonId: '2', questions: 3 },
];

export const mockQuizDetails = {
  '1': {
    title: 'Bluetooth Mesh Basics',
    questions: [
      {
        id: 'q1',
        text: 'What is a key feature of Bluetooth Mesh?',
        options: ['High bandwidth video streaming', 'Decentralized network structure', 'Long-range communication over 50km', 'Requires constant internet'],
        correctAnswer: 'Decentralized network structure',
      },
      {
        id: 'q2',
        text: 'What is the primary use case for Bluetooth Mesh?',
        options: ['Personal audio streaming', 'Large-scale device networks (e.g., smart lighting)', 'High-speed file transfers', 'Connecting to a single powerful device'],
        correctAnswer: 'Large-scale device networks (e.g., smart lighting)',
      },
    ],
  },
  '2': {
    title: 'Ancient Rome Quiz',
    questions: [
      { id: 'q1', text: 'Who was the first Emperor of Rome?', options: ['Julius Caesar', 'Augustus', 'Nero', 'Constantine'], correctAnswer: 'Augustus' },
      { id: 'q2', text: 'The Colosseum was primarily used for...', options: ['Political debates', 'Gladiatorial contests', 'Chariot races', 'Religious ceremonies'], correctAnswer: 'Gladiatorial contests' },
      { id: 'q3', text: 'What was the Pax Romana?', options: ['A peace treaty', 'A period of relative peace and stability', 'A Roman law code', 'A famous battle'], correctAnswer: 'A period of relative peace and stability' },
    ],
  },
};

export const mockStudentProgress = [
  { studentId: '2', studentName: 'Ben Carter', quizId: '1', quizTitle: 'Bluetooth Mesh Basics', score: '1/2', status: 'Submitted' },
  { studentId: '3', studentName: 'Chloe Davis', quizId: '1', quizTitle: 'Bluetooth Mesh Basics', score: '2/2', status: 'Graded' },
  { studentId: '4', studentName: 'David Evans', quizId: '1', quizTitle: 'Bluetooth Mesh Basics', score: '0/2', status: 'Graded' },
  { studentId: '2', studentName: 'Ben Carter', quizId: '2', quizTitle: 'Ancient Rome Quiz', score: '3/3', status: 'Graded' },
  { studentId: '3', studentName: 'Chloe Davis', quizId: '2', quizTitle: 'Ancient Rome Quiz', score: '2/3', status: 'Submitted' },
];

export const mockLeaderboard = [
  { studentId: '3', studentName: 'Chloe Davis', totalScore: 1250, streak: 5 },
  { studentId: '2', studentName: 'Ben Carter', totalScore: 1100, streak: 3 },
  { studentId: '4', studentName: 'David Evans', totalScore: 950, streak: 0 },
];
