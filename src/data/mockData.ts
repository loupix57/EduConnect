import { User, Class, Student, Assignment, Resource, Message, CalendarEvent, DashboardStats } from '@/types'

export const mockUser: User = {
  id: '1',
  name: 'Marie Dubois',
  email: 'marie.dubois@educonnect.fr',
  role: 'teacher',
  avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'
}

export const mockClasses: Class[] = [
  {
    id: '1',
    name: '6ème A',
    subject: 'Mathématiques',
    students: [],
    teacherId: '1',
    createdAt: new Date('2024-01-15'),
    color: 'blue'
  },
  {
    id: '2',
    name: '4ème B',
    subject: 'Histoire-Géographie',
    students: [],
    teacherId: '1',
    createdAt: new Date('2024-01-15'),
    color: 'green'
  },
  {
    id: '3',
    name: '2nde 1',
    subject: 'SVT',
    students: [],
    teacherId: '1',
    createdAt: new Date('2024-01-15'),
    color: 'purple'
  }
]

export const mockStudents: Student[] = [
  {
    id: '1',
    name: 'Lucas Martin',
    email: 'lucas.martin@student.edu',
    classId: '1',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    grades: [],
    attendance: []
  },
  {
    id: '2',
    name: 'Emma Dubois',
    email: 'emma.dubois@student.edu',
    classId: '1',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    grades: [],
    attendance: []
  },
  {
    id: '3',
    name: 'Hugo Leroy',
    email: 'hugo.leroy@student.edu',
    classId: '1',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    grades: [],
    attendance: []
  },
  {
    id: '4',
    name: 'Chloé Moreau',
    email: 'chloe.moreau@student.edu',
    classId: '1',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
    grades: [],
    attendance: []
  },
  {
    id: '5',
    name: 'Thomas Bernard',
    email: 'thomas.bernard@student.edu',
    classId: '2',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    grades: [],
    attendance: []
  },
  {
    id: '6',
    name: 'Léa Petit',
    email: 'lea.petit@student.edu',
    classId: '2',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
    grades: [],
    attendance: []
  }
]

export const mockAssignments: Assignment[] = [
  {
    id: '1',
    title: 'Devoir sur les fractions',
    description: 'Exercices 1 à 10 page 45 du manuel',
    classId: '1',
    dueDate: new Date('2024-02-15'),
    maxScore: 20,
    type: 'homework',
    status: 'published',
    createdAt: new Date('2024-02-01')
  },
  {
    id: '2',
    title: 'Contrôle de connaissances',
    description: 'Révisez les chapitres 3 et 4',
    classId: '1',
    dueDate: new Date('2024-02-20'),
    maxScore: 20,
    type: 'exam',
    status: 'draft',
    createdAt: new Date('2024-02-05')
  },
  {
    id: '3',
    title: 'Projet sur la Révolution française',
    description: 'Présentation orale de 10 minutes',
    classId: '2',
    dueDate: new Date('2024-02-25'),
    maxScore: 30,
    type: 'project',
    status: 'published',
    createdAt: new Date('2024-02-01')
  }
]

export const mockResources: Resource[] = [
  {
    id: '1',
    title: 'Cours sur les fractions',
    description: 'Document PDF avec exercices corrigés',
    type: 'document',
    url: '/resources/fractions.pdf',
    classId: '1',
    uploadedBy: '1',
    createdAt: new Date('2024-01-20')
  },
  {
    id: '2',
    title: 'Vidéo explicative - Géométrie',
    description: 'Vidéo de 15 minutes sur les triangles',
    type: 'video',
    url: 'https://youtube.com/watch?v=example',
    classId: '1',
    uploadedBy: '1',
    createdAt: new Date('2024-01-25')
  },
  {
    id: '3',
    title: 'Carte interactive - Europe',
    description: 'Carte interactive pour la géographie',
    type: 'link',
    url: 'https://europe-map.com',
    classId: '2',
    uploadedBy: '1',
    createdAt: new Date('2024-01-30')
  }
]

export const mockMessages: Message[] = [
  {
    id: '1',
    senderId: '1',
    receiverId: '2',
    content: 'Bonjour, avez-vous des questions sur le devoir ?',
    type: 'text',
    read: false,
    createdAt: new Date('2024-02-10')
  },
  {
    id: '2',
    senderId: '2',
    receiverId: '1',
    content: 'Merci, tout est clair !',
    type: 'text',
    read: true,
    createdAt: new Date('2024-02-10')
  }
]

export const mockCalendarEvents: CalendarEvent[] = [
  {
    id: '1',
    title: 'Devoir sur les fractions',
    description: 'Rendu des exercices',
    date: new Date('2024-02-15'),
    type: 'assignment',
    classId: '1'
  },
  {
    id: '2',
    title: 'Vacances d\'hiver',
    description: 'Période de vacances',
    date: new Date('2024-02-17'),
    type: 'holiday'
  },
  {
    id: '3',
    title: 'Contrôle SVT',
    description: 'Examen sur la génétique',
    date: new Date('2024-02-22'),
    type: 'exam',
    classId: '3'
  }
]

export const mockDashboardStats: DashboardStats = {
  totalStudents: 6,
  totalClasses: 3,
  pendingAssignments: 2,
  averageGrade: 14.2,
  attendanceRate: 95.5
}

// Fonction pour obtenir les étudiants d'une classe
export const getStudentsByClass = (classId: string): Student[] => {
  return mockStudents.filter(student => student.classId === classId)
}

// Fonction pour obtenir les devoirs d'une classe
export const getAssignmentsByClass = (classId: string): Assignment[] => {
  return mockAssignments.filter(assignment => assignment.classId === classId)
}

// Fonction pour obtenir les ressources d'une classe
export const getResourcesByClass = (classId: string): Resource[] => {
  return mockResources.filter(resource => resource.classId === classId)
}