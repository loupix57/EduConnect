import { useState } from 'react'
import Header from '@/components/Layout/Header'
import Sidebar from '@/components/Layout/Sidebar'
import Dashboard from '@/components/Dashboard/Dashboard'
import ClassCard from '@/components/Classes/ClassCard'
import StudentCard from '@/components/Classes/StudentCard'
import AssignmentCard from '@/components/Assignments/AssignmentCard'
import ResourceCard from '@/components/Resources/ResourceCard'
import { mockClasses, mockStudents, mockAssignments, mockResources, getStudentsByClass, getAssignmentsByClass, getResourcesByClass } from '@/data/mockData'
import { Class, Student, Assignment, Resource } from '@/types'

export default function EduConnect() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [selectedClass, setSelectedClass] = useState<Class | null>(mockClasses[0])
  const [students, setStudents] = useState<Student[]>(getStudentsByClass(mockClasses[0].id))
  const [assignments, setAssignments] = useState<Assignment[]>(getAssignmentsByClass(mockClasses[0].id))
  const [resources, setResources] = useState<Resource[]>(getResourcesByClass(mockClasses[0].id))

  const handleClassSelect = (classData: Class) => {
    setSelectedClass(classData)
    setStudents(getStudentsByClass(classData.id))
    setAssignments(getAssignmentsByClass(classData.id))
    setResources(getResourcesByClass(classData.id))
  }

  const handleGradeUpdate = (studentId: string, grade: number) => {
    setStudents(students.map(student => 
      student.id === studentId 
        ? { ...student, grades: [...student.grades, { id: Date.now().toString(), studentId, assignmentId: '1', score: grade, maxScore: 20, createdAt: new Date() }] }
        : student
    ))
  }

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />
      
      case 'classes':
  return (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Mes Classes</h1>
              <p className="mt-1 text-sm text-gray-600">
                Gérez vos classes et vos élèves
              </p>
        </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Liste des classes */}
              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-gray-900">Classes disponibles</h2>
                {mockClasses.map(cls => (
                  <ClassCard
                    key={cls.id}
                    classData={cls}
                    isSelected={selectedClass?.id === cls.id}
                    onClick={() => handleClassSelect(cls)}
                    studentCount={getStudentsByClass(cls.id).length}
                  />
                ))}
            </div>

              {/* Détails de la classe sélectionnée */}
              {selectedClass && (
                <div className="space-y-4">
                  <h2 className="text-lg font-semibold text-gray-900">
                {selectedClass.name} - {selectedClass.subject}
              </h2>
              
                  <div className="bg-white rounded-lg p-4">
                    <h3 className="font-medium text-gray-900 mb-3">Élèves ({students.length})</h3>
                    <div className="space-y-2">
                      {students.map(student => (
                        <StudentCard
                          key={student.id}
                          student={student}
                          onGradeUpdate={handleGradeUpdate}
                        />
                      ))}
                    </div>
                </div>
                </div>
              )}
                </div>
              </div>
        )

      case 'assignments':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Devoirs</h1>
                <p className="mt-1 text-sm text-gray-600">
                  Gérez les devoirs et évaluations
                </p>
                      </div>
              <button className="btn-primary">
                + Nouveau devoir
                          </button>
                        </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {assignments.map(assignment => (
                <AssignmentCard
                  key={assignment.id}
                  assignment={assignment}
                />
              ))}
                      </div>
                    </div>
        )

      case 'resources':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Ressources</h1>
                <p className="mt-1 text-sm text-gray-600">
                  Partagez des documents et ressources avec vos élèves
                </p>
              </div>
              <button className="btn-primary">
                + Nouvelle ressource
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {resources.map(resource => (
                <ResourceCard
                  key={resource.id}
                  resource={resource}
                />
                  ))}
                </div>
          </div>
        )

      case 'calendar':
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Calendrier</h1>
              <p className="mt-1 text-sm text-gray-600">
                Planifiez vos cours et événements
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 text-center">
              <p className="text-gray-500">Calendrier en cours de développement...</p>
              </div>
            </div>
        )

      case 'messages':
        return (
          <div className="space-y-6">
                  <div>
              <h1 className="text-2xl font-bold text-gray-900">Messages</h1>
              <p className="mt-1 text-sm text-gray-600">
                Communiquez avec vos élèves et leurs parents
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 text-center">
              <p className="text-gray-500">Système de messagerie en cours de développement...</p>
                  </div>
                </div>
        )

      case 'attendance':
        return (
          <div className="space-y-6">
                  <div>
              <h1 className="text-2xl font-bold text-gray-900">Présences</h1>
              <p className="mt-1 text-sm text-gray-600">
                Gérez les présences de vos élèves
              </p>
                  </div>
            <div className="bg-white rounded-lg p-6 text-center">
              <p className="text-gray-500">Système de présences en cours de développement...</p>
                </div>
              </div>
        )

      case 'reports':
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Rapports</h1>
              <p className="mt-1 text-sm text-gray-600">
                Consultez les statistiques et rapports
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 text-center">
              <p className="text-gray-500">Système de rapports en cours de développement...</p>
            </div>
          </div>
        )

      default:
        return <Dashboard />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="flex">
        <Sidebar currentView={currentView} onViewChange={setCurrentView} />
        
        <main className="flex-1 p-6">
          {renderContent()}
      </main>
      </div>
    </div>
  )
}
