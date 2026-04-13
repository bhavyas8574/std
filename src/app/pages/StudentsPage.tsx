import { useState } from 'react';
import {
  Plus,
  Filter,
  Download,
  Upload,
  Edit2,
  Trash2,
  MoreVertical,
} from 'lucide-react';
import { AddStudentModal } from '../components/AddStudentModal';
import { EditStudentModal } from '../components/EditStudentModal';

const students = [
  { id: 'STU001', name: 'Emily Johnson', course: 'Computer Science', year: '3rd Year', email: 'emily.j@university.edu', attendance: 94, gpa: 3.8, feeStatus: 'Paid' },
  { id: 'STU002', name: 'Michael Chen', course: 'Business Admin', year: '2nd Year', email: 'michael.c@university.edu', attendance: 88, gpa: 3.5, feeStatus: 'Paid' },
  { id: 'STU003', name: 'Sarah Williams', course: 'Engineering', year: '4th Year', email: 'sarah.w@university.edu', attendance: 96, gpa: 3.9, feeStatus: 'Pending' },
  { id: 'STU004', name: 'James Martinez', course: 'Arts & Design', year: '1st Year', email: 'james.m@university.edu', attendance: 85, gpa: 3.2, feeStatus: 'Paid' },
  { id: 'STU005', name: 'Olivia Brown', course: 'Medicine', year: '3rd Year', email: 'olivia.b@university.edu', attendance: 92, gpa: 3.7, feeStatus: 'Overdue' },
  { id: 'STU006', name: 'Daniel Lee', course: 'Computer Science', year: '2nd Year', email: 'daniel.l@university.edu', attendance: 90, gpa: 3.6, feeStatus: 'Paid' },
  { id: 'STU007', name: 'Emma Davis', course: 'Psychology', year: '3rd Year', email: 'emma.d@university.edu', attendance: 93, gpa: 3.7, feeStatus: 'Paid' },
  { id: 'STU008', name: 'Noah Wilson', course: 'Engineering', year: '1st Year', email: 'noah.w@university.edu', attendance: 87, gpa: 3.4, feeStatus: 'Pending' },
];

export function StudentsPage() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<typeof students[0] | null>(null);

  const handleEditStudent = (student: typeof students[0]) => {
    setSelectedStudent(student);
    setIsEditModalOpen(true);
  };

  return (
    <div>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Student Management</h1>
        <p className="text-gray-600">Manage and view all student records</p>
      </div>

      {/* Student Table Card */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        {/* Toolbar */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-gray-900">All Students</h3>
              <p className="text-sm text-gray-500">{students.length} total students</p>
            </div>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
            >
              <Plus className="w-4 h-4" />
              Add Student
            </button>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-sm text-gray-600">
              <Filter className="w-4 h-4" />
              Filter
            </button>
            <button className="flex items-center gap-2 px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-sm text-gray-600">
              <Download className="w-4 h-4" />
              Export
            </button>
            <button className="flex items-center gap-2 px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-sm text-gray-600">
              <Upload className="w-4 h-4" />
              Import
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Student ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Course
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Attendance
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {students.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {student.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-sm font-medium">
                        {student.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{student.name}</p>
                        <p className="text-xs text-gray-500">{student.year}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {student.course}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {student.email}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2 w-20">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: `${student.attendance}%` }}
                        ></div>
                      </div>
                      <span className="text-gray-900 font-medium w-10 text-right">{student.attendance}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        student.feeStatus === 'Paid'
                          ? 'bg-green-100 text-green-800'
                          : student.feeStatus === 'Pending'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {student.feeStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleEditStudent(student)}
                        className="p-1.5 hover:bg-blue-50 text-blue-600 rounded transition-colors"
                        title="Edit student"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        className="p-1.5 hover:bg-red-50 text-red-600 rounded transition-colors"
                        title="Delete student"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <button
                        className="p-1.5 hover:bg-gray-100 text-gray-600 rounded transition-colors"
                        title="More options"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between bg-gray-50">
          <p className="text-sm text-gray-600">
            Showing <span className="font-medium">1</span> to <span className="font-medium">{students.length}</span> of{' '}
            <span className="font-medium">{students.length}</span> results
          </p>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-white transition-colors text-sm text-gray-600">
              Previous
            </button>
            <button className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm">1</button>
            <button className="px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-white transition-colors text-sm text-gray-600">
              2
            </button>
            <button className="px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-white transition-colors text-sm text-gray-600">
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Modals */}
      <AddStudentModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
      {selectedStudent && (
        <EditStudentModal
          isOpen={isEditModalOpen}
          onClose={() => {
            setIsEditModalOpen(false);
            setSelectedStudent(null);
          }}
          student={selectedStudent}
        />
      )}
    </div>
  );
}
