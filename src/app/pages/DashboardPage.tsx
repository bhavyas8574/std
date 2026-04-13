import {
  Users,
  TrendingUp,
  TrendingDown,
  UserCheck,
  Award,
  DollarSign,
  BookOpen,
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const attendanceData = [
  { month: 'Jan', rate: 92 },
  { month: 'Feb', rate: 88 },
  { month: 'Mar', rate: 94 },
  { month: 'Apr', rate: 91 },
  { month: 'May', rate: 89 },
  { month: 'Jun', rate: 93 },
];

const gradeDistribution = [
  { grade: 'A', count: 145 },
  { grade: 'B', count: 230 },
  { grade: 'C', count: 180 },
  { grade: 'D', count: 65 },
  { grade: 'F', count: 25 },
];

const feeStatusData = [
  { name: 'Paid', value: 580, color: '#3b82f6' },
  { name: 'Pending', value: 120, color: '#f59e0b' },
  { name: 'Overdue', value: 45, color: '#ef4444' },
];

const recentActivities = [
  { id: 1, type: 'enrollment', message: 'New student enrolled in Computer Science', time: '2 hours ago' },
  { id: 2, type: 'grade', message: 'Grades updated for Mathematics - Batch 2024', time: '5 hours ago' },
  { id: 3, type: 'payment', message: 'Fee payment received from 15 students', time: '1 day ago' },
  { id: 4, type: 'attendance', message: 'Attendance marked for all classes', time: '1 day ago' },
];

export function DashboardPage() {
  return (
    <div>
      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <StatCard
          icon={<Users className="w-6 h-6" />}
          label="Total Students"
          value="2,845"
          change="+12.5%"
          trend="up"
          color="blue"
        />
        <StatCard
          icon={<BookOpen className="w-6 h-6" />}
          label="Total Courses"
          value="48"
          change="+3"
          trend="up"
          color="green"
        />
        <StatCard
          icon={<UserCheck className="w-6 h-6" />}
          label="Attendance Rate"
          value="91.2%"
          change="+2.3%"
          trend="up"
          color="purple"
        />
        <StatCard
          icon={<DollarSign className="w-6 h-6" />}
          label="Fee Collection"
          value="$1.2M"
          change="+8.7%"
          trend="up"
          color="orange"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        {/* Attendance Trend */}
        <div className="col-span-2 bg-white rounded-xl border border-gray-200 p-6">
          <div className="mb-6">
            <h3 className="font-semibold text-gray-900">Attendance Overview</h3>
            <p className="text-sm text-gray-500">Monthly attendance rate tracking</p>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={attendanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#6b7280" fontSize={12} />
              <YAxis stroke="#6b7280" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                }}
              />
              <Line
                type="monotone"
                dataKey="rate"
                stroke="#3b82f6"
                strokeWidth={3}
                dot={{ fill: '#3b82f6', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Fee Status */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="mb-6">
            <h3 className="font-semibold text-gray-900">Fee Status</h3>
            <p className="text-sm text-gray-500">Payment distribution</p>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={feeStatusData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={2}
                dataKey="value"
              >
                {feeStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-col gap-2 mt-4">
            {feeStatusData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-gray-600">{item.name}</span>
                </div>
                <span className="font-medium text-gray-900">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Grade Distribution */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8">
        <div className="mb-6">
          <h3 className="font-semibold text-gray-900">Grade Distribution</h3>
          <p className="text-sm text-gray-500">Overall student performance breakdown</p>
        </div>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={gradeDistribution}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="grade" stroke="#6b7280" fontSize={12} />
            <YAxis stroke="#6b7280" fontSize={12} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
              }}
            />
            <Bar dataKey="count" fill="#3b82f6" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="mb-6">
          <h3 className="font-semibold text-gray-900">Recent Activities</h3>
          <p className="text-sm text-gray-500">Latest system updates and notifications</p>
        </div>
        <div className="space-y-4">
          {recentActivities.map((activity) => (
            <div key={activity.id} className="flex gap-4 items-start p-4 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-blue-600"></div>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">{activity.message}</p>
                <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  change,
  trend,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  color: 'blue' | 'green' | 'purple' | 'orange';
}) {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    purple: 'bg-purple-50 text-purple-600',
    orange: 'bg-orange-50 text-orange-600',
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-lg ${colorClasses[color]}`}>{icon}</div>
        <div className={`flex items-center gap-1 text-sm font-medium ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
          {trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          {change}
        </div>
      </div>
      <h3 className="text-2xl font-bold text-gray-900 mb-1">{value}</h3>
      <p className="text-sm text-gray-500">{label}</p>
    </div>
  );
}
