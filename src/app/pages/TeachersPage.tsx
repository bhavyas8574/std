import { Plus, Mail, Phone } from 'lucide-react';

const teachers = [
  { id: 'TCH001', name: 'Dr. Robert Smith', department: 'Computer Science', email: 'r.smith@university.edu', phone: '+1 (555) 123-4567', courses: 3, students: 120 },
  { id: 'TCH002', name: 'Prof. Jennifer Williams', department: 'Business Admin', email: 'j.williams@university.edu', phone: '+1 (555) 234-5678', courses: 2, students: 95 },
  { id: 'TCH003', name: 'Dr. Michael Brown', department: 'Engineering', email: 'm.brown@university.edu', phone: '+1 (555) 345-6789', courses: 4, students: 150 },
  { id: 'TCH004', name: 'Prof. Sarah Davis', department: 'Medicine', email: 's.davis@university.edu', phone: '+1 (555) 456-7890', courses: 3, students: 85 },
  { id: 'TCH005', name: 'Dr. James Wilson', department: 'Arts & Design', email: 'j.wilson@university.edu', phone: '+1 (555) 567-8901', courses: 2, students: 70 },
];

export function TeachersPage() {
  return (
    <div>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Teachers Management</h1>
        <p className="text-gray-600">Manage faculty and teaching staff</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Total Teachers</p>
              <h3 className="text-3xl font-bold text-gray-900">{teachers.length}</h3>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <div className="w-8 h-8 bg-green-500 rounded-full"></div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Active Departments</p>
              <h3 className="text-3xl font-bold text-gray-900">5</h3>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="w-8 h-8 bg-blue-500 rounded-full"></div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Avg. Students/Teacher</p>
              <h3 className="text-3xl font-bold text-gray-900">104</h3>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg">
              <div className="w-8 h-8 bg-purple-500 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Teachers Grid */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-900">Faculty Members</h3>
            <p className="text-sm text-gray-500">{teachers.length} teaching staff</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm">
            <Plus className="w-4 h-4" />
            Add Teacher
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-2 gap-6">
            {teachers.map((teacher) => (
              <div key={teacher.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
                    {teacher.name.split(' ').slice(-1)[0][0]}{teacher.name.split(' ')[1]?.[0] || ''}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-900 mb-1">{teacher.name}</h4>
                    <p className="text-sm text-gray-600 mb-3">{teacher.department}</p>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Mail className="w-4 h-4 text-gray-400" />
                        <span className="truncate">{teacher.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Phone className="w-4 h-4 text-gray-400" />
                        <span>{teacher.phone}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex-1 bg-gray-50 rounded-lg p-3 text-center">
                        <p className="text-xs text-gray-500 mb-1">Courses</p>
                        <p className="text-lg font-bold text-gray-900">{teacher.courses}</p>
                      </div>
                      <div className="flex-1 bg-gray-50 rounded-lg p-3 text-center">
                        <p className="text-xs text-gray-500 mb-1">Students</p>
                        <p className="text-lg font-bold text-gray-900">{teacher.students}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
