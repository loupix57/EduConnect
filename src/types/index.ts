export interface User {
  id: string
  name: string
  email: string
  role: 'teacher' | 'student' | 'parent'
  avatar?: string
}

export interface Class {
  id: string
  name: string
  subject: string
  students: Student[]
  teacherId: string
  createdAt: Date
  color: string
}

export interface Student {
  id: string
  name: string
  email: string
  classId: string
  avatar?: string
  grades: Grade[]
  attendance: AttendanceRecord[]
}

export interface Grade {
  id: string
  studentId: string
  assignmentId: string
  score: number
  maxScore: number
  comment?: string
  createdAt: Date
}

export interface Assignment {
  id: string
  title: string
  description: string
  classId: string
  dueDate: Date
  maxScore: number
  type: 'homework' | 'quiz' | 'exam' | 'project'
  status: 'draft' | 'published' | 'graded'
  createdAt: Date
}

export interface Resource {
  id: string
  title: string
  description: string
  type: 'document' | 'video' | 'link' | 'image'
  url: string
  classId: string
  uploadedBy: string
  createdAt: Date
}

export interface Message {
  id: string
  senderId: string
  receiverId: string
  content: string
  type: 'text' | 'file' | 'assignment'
  read: boolean
  createdAt: Date
}

export interface AttendanceRecord {
  id: string
  studentId: string
  classId: string
  date: Date
  status: 'present' | 'absent' | 'late' | 'excused'
  note?: string
}

export interface CalendarEvent {
  id: string
  title: string
  description: string
  date: Date
  type: 'assignment' | 'exam' | 'holiday' | 'meeting'
  classId?: string
}

export interface DashboardStats {
  totalStudents: number
  totalClasses: number
  pendingAssignments: number
  averageGrade: number
  attendanceRate: number
}