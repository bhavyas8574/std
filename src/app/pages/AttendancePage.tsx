import { Calendar, CheckCircle, XCircle, Clock } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const weeklyData = [
  { day: 'Mon', present: 2650, absent: 195 },
  { day: 'Tue', present: 2720, absent: 125 },
  { day: 'Wed', present: 2590, absent: 255 },
  { day: 'Thu', present: 2680, absent: 165 },
  { day: 'Fri', present: 2550, absent: 295 },
];

const recentAttendance = [
  { id: 1, student: 'Emily Johnson', course: 'Computer Science 101', date: '2026-04-13', status: 'Present', time: '09:00 AM' },
  { id: 2, student: 'Michael Chen', course: 'Business Analytics', date: '2026-04-13', status: 'Present', time: '10:30 AM' },
  { id: 3, student: 'Sarah Williams', course: 'Engineering Mechanics', date: '2026-04-13', status: 'Absent', time: '11:00 AM' },
  { id: 4, student: 'James Martinez', course: 'Digital Design', date: '2026-04-13', status: 'Present', time: '02:00 PM' },
  { id: 5, student: 'Olivia Brown', course: 'Human Anatomy', date: '2026-04-13', status: 'Late', time: '03:15 PM' },
];

export function AttendancePage() {
  return (
    <div>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Attendance Tracking</h1>
        <p className="text-gray-600">Monitor and manage student attendance records</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-3 bg-green-50 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Present Today</p>
              <h3 className="text-2xl font-bold text-gray-900">2,650</h3>
            </div>
          </div>
          <p className="text-xs text-green-600 font-medium">93.1% attendance rate</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-3 bg-red-50 rounded-lg">
              <XCircle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Absent Today</p>
              <h3 className="text-2xl font-bold text-gray-900">195</h3>
            </div>
          </div>
          <p className="text-xs text-red-600 font-medium">6.9% absent</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-3 bg-orange-50 rounded-lg">
              <Clock className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Late Arrivals</p>
              <h3 className="text-2xl font-bold text-gray-900">42</h3>
            </div>
          </div>
          <p className="text-xs text-orange-600 font-medium">1.5% late</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-3 bg-blue-50 rounded-lg">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Classes Today</p>
              <h3 className="text-2xl font-bold text-gray-900">48</h3>
            </div>
          </div>
          <p className="text-xs text-blue-600 font-medium">All sessions active</p>
        </div>
      </div>

      {/* Weekly Attendance Chart */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8">
        <div className="mb-6">
          <h3 className="font-semibold text-gray-900">Weekly Attendance Overview</h3>
          <p className="text-sm text-gray-500">Daily attendance statistics for the current week</p>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={weeklyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="day" stroke="#6b7280" fontSize={12} />
            <YAxis stroke="#6b7280" fontSize={12} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
              }}
            />
            <Bar dataKey="present" fill="#10b981" radius={[8, 8, 0, 0]} name="Present" />
            <Bar dataKey="absent" fill="#ef4444" radius={[8, 8, 0, 0]} name="Absent" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Attendance Records */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="font-semibold text-gray-900">Recent Attendance Records</h3>
          <p className="text-sm text-gray-500">Latest attendance entries</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Student Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Course
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {recentAttendance.map((record) => (
                <tr key={record.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-xs font-medium">
                        {record.student.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="text-sm font-medium text-gray-900">{record.student}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {record.course}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {record.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {record.time}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        record.status === 'Present'
                          ? 'bg-green-100 text-green-800'
                          : record.status === 'Absent'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-orange-100 text-orange-800'
                      }`}
                    >
                      {record.status === 'Present' && <CheckCircle className="w-3 h-3" />}
                      {record.status === 'Absent' && <XCircle className="w-3 h-3" />}
                      {record.status === 'Late' && <Clock className="w-3 h-3" />}
                      {record.status}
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
