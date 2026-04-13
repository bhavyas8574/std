import { Plus, BookOpen, Users, Clock } from 'lucide-react';

const courses = [
  { id: 'CS101', name: 'Introduction to Computer Science', department: 'Computer Science', teacher: 'Dr. Robert Smith', students: 45, duration: '12 weeks', status: 'Active' },
  { id: 'BA201', name: 'Business Analytics', department: 'Business Admin', teacher: 'Prof. Jennifer Williams', students: 38, duration: '10 weeks', status: 'Active' },
  { id: 'ENG301', name: 'Advanced Engineering Mechanics', department: 'Engineering', teacher: 'Dr. Michael Brown', students: 52, duration: '14 weeks', status: 'Active' },
  { id: 'MED101', name: 'Human Anatomy', department: 'Medicine', teacher: 'Prof. Sarah Davis', students: 30, duration: '16 weeks', status: 'Active' },
  { id: 'ART202', name: 'Digital Design Fundamentals', department: 'Arts & Design', teacher: 'Dr. James Wilson', students: 28, duration: '8 weeks', status: 'Upcoming' },
  { id: 'CS202', name: 'Data Structures & Algorithms', department: 'Computer Science', teacher: 'Dr. Robert Smith', students: 40, duration: '12 weeks', status: 'Active' },
];

export function CoursesPage() {
  return (
    <div>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Course Management</h1>
        <p className="text-gray-600">Manage academic courses and programs</p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-blue-50 rounded-lg">
              <BookOpen className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-sm text-gray-500">Total Courses</p>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">48</h3>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-green-50 rounded-lg">
              <BookOpen className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-sm text-gray-500">Active Courses</p>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">42</h3>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-purple-50 rounded-lg">
              <Users className="w-5 h-5 text-purple-600" />
            </div>
            <p className="text-sm text-gray-500">Total Enrollment</p>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">2,845</h3>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-orange-50 rounded-lg">
              <Clock className="w-5 h-5 text-orange-600" />
            </div>
            <p className="text-sm text-gray-500">Upcoming</p>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">6</h3>
        </div>
      </div>

      {/* Courses Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-900">All Courses</h3>
            <p className="text-sm text-gray-500">{courses.length} courses available</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm">
            <Plus className="w-4 h-4" />
            Add Course
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Course ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Course Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Department
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Instructor
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Students
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Duration
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {courses.map((course) => (
                <tr key={course.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {course.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-400 to-indigo-600 flex items-center justify-center text-white font-bold text-sm">
                        {course.id.slice(0, 2)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{course.name}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {course.department}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {course.teacher}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-gray-400" />
                      <span className="font-medium text-gray-900">{course.students}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      {course.duration}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        course.status === 'Active'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {course.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
