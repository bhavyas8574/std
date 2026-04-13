import { FileText, Download, Calendar, TrendingUp } from 'lucide-react';

const reports = [
  { id: 1, name: 'Student Performance Report', type: 'Academic', date: '2026-04-10', size: '2.4 MB', format: 'PDF' },
  { id: 2, name: 'Attendance Summary - March 2026', type: 'Attendance', date: '2026-04-01', size: '1.8 MB', format: 'Excel' },
  { id: 3, name: 'Fee Collection Report Q1', type: 'Financial', date: '2026-03-31', size: '3.1 MB', format: 'PDF' },
  { id: 4, name: 'Course Enrollment Statistics', type: 'Enrollment', date: '2026-03-28', size: '1.5 MB', format: 'PDF' },
  { id: 5, name: 'Teacher Performance Analysis', type: 'Staff', date: '2026-03-25', size: '2.7 MB', format: 'Excel' },
  { id: 6, name: 'Grade Distribution Report', type: 'Academic', date: '2026-03-20', size: '2.2 MB', format: 'PDF' },
];

const reportTypes = [
  { name: 'Academic Reports', count: 145, icon: FileText, color: 'blue' },
  { name: 'Attendance Reports', count: 89, icon: Calendar, color: 'green' },
  { name: 'Financial Reports', count: 52, icon: TrendingUp, color: 'purple' },
  { name: 'Custom Reports', count: 23, icon: FileText, color: 'orange' },
];

export function ReportsPage() {
  return (
    <div>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Reports & Analytics</h1>
        <p className="text-gray-600">Generate and download institutional reports</p>
      </div>

      {/* Report Type Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        {reportTypes.map((type, index) => {
          const colorClasses = {
            blue: 'bg-blue-50 text-blue-600',
            green: 'bg-green-50 text-green-600',
            purple: 'bg-purple-50 text-purple-600',
            orange: 'bg-orange-50 text-orange-600',
          };
          const Icon = type.icon;

          return (
            <div key={index} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow cursor-pointer">
              <div className={`p-3 rounded-lg ${colorClasses[type.color as keyof typeof colorClasses]} w-fit mb-4`}>
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">{type.name}</h3>
              <p className="text-2xl font-bold text-gray-900">{type.count}</p>
            </div>
          );
        })}
      </div>

      {/* Generate New Report */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-100 p-6 mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Generate Custom Report</h3>
            <p className="text-sm text-gray-600">Create a new report based on your requirements</p>
          </div>
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm font-medium">
            Generate Report
          </button>
        </div>
      </div>

      {/* Recent Reports */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="font-semibold text-gray-900">Recent Reports</h3>
          <p className="text-sm text-gray-500">Download previously generated reports</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Report Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Generated Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Format
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Size
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {reports.map((report) => (
                <tr key={report.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-50 rounded-lg">
                        <FileText className="w-5 h-5 text-blue-600" />
                      </div>
                      <span className="text-sm font-medium text-gray-900">{report.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                      {report.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      {report.date}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      report.format === 'PDF' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
                    }`}>
                      {report.format}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {report.size}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <button className="flex items-center gap-2 px-3 py-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                      <Download className="w-4 h-4" />
                      Download
                    </button>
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
