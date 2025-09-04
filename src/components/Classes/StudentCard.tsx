import { Student } from '@/types'

interface StudentCardProps {
  student: Student
  onGradeUpdate?: (studentId: string, grade: number) => void
}

export default function StudentCard({ student, onGradeUpdate }: StudentCardProps) {
  const averageGrade = student.grades.length > 0 
    ? (student.grades.reduce((sum, grade) => sum + grade.score, 0) / student.grades.length).toFixed(1)
    : 'N/A'

  const getGradeColor = (grade: number) => {
    if (grade >= 16) return 'text-green-600 bg-green-100'
    if (grade >= 10) return 'text-yellow-600 bg-yellow-100'
    return 'text-red-600 bg-red-100'
  }

  return (
    <div className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:shadow-sm transition-shadow">
      <div className="flex items-center space-x-3">
        <img
          className="h-10 w-10 rounded-full"
          src={student.avatar}
          alt={student.name}
        />
        <div>
          <h4 className="font-medium text-gray-900">{student.name}</h4>
          <p className="text-sm text-gray-600">{student.email}</p>
        </div>
      </div>
      
      <div className="flex items-center space-x-3">
        <div className="text-right">
          <p className="text-sm text-gray-600">Moyenne</p>
          <p className={`font-semibold ${getGradeColor(parseFloat(averageGrade))} px-2 py-1 rounded-full text-sm`}>
            {averageGrade}/20
          </p>
        </div>
        
        {onGradeUpdate && (
          <div className="flex items-center space-x-2">
            <input
              type="number"
              min="0"
              max="20"
              step="0.5"
              placeholder="Note"
              className="w-16 border border-gray-300 rounded px-2 py-1 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  const target = e.target as HTMLInputElement
                  const grade = parseFloat(target.value)
                  if (!isNaN(grade) && grade >= 0 && grade <= 20) {
                    onGradeUpdate(student.id, grade)
                    target.value = ''
                  }
                }
              }}
            />
            <button
              onClick={() => {
                const input = document.querySelector(`input[placeholder="Note"]`) as HTMLInputElement
                const grade = parseFloat(input?.value || '0')
                if (!isNaN(grade) && grade >= 0 && grade <= 20) {
                  onGradeUpdate(student.id, grade)
                  input.value = ''
                }
              }}
              className="bg-primary-100 text-primary-700 px-3 py-1 rounded text-sm hover:bg-primary-200 transition-colors"
            >
              ✓
            </button>
          </div>
        )}
      </div>
    </div>
  )
}