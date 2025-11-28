import { useState } from 'react';
import { getEmployee } from '../services/api';

export default function EmployeeCard({ employee, onDelete, canDelete }) {
  const [expanded, setExpanded] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleExpand = async () => {
    if (!expanded && tasks.length === 0) {
      setLoading(true);
      try {
        const response = await getEmployee(employee.id);
        setTasks(response.data.tasks || []);
      } catch (error) {
        console.error('Failed to load tasks');
      } finally {
        setLoading(false);
      }
    }
    setExpanded(!expanded);
  };

  const statusColors = {
    Pending: 'bg-yellow-100 text-yellow-800',
    InProgress: 'bg-purple-100 text-purple-800',
    Completed: 'bg-green-100 text-green-800',
  };

  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition">
      <div className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-center">
            <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-lg">
              {employee.name.charAt(0)}
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-semibold text-gray-900">{employee.name}</h3>
              <p className="text-sm text-gray-600">{employee.role}</p>
            </div>
          </div>
          {canDelete && (
            <button
              onClick={() => onDelete(employee.id)}
              className="text-red-600 hover:text-red-800 text-sm"
            >
              Delete
            </button>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="text-sm text-gray-600">
            <span className="font-medium">{employee._count?.tasks || 0}</span> tasks
          </div>
          <button
            onClick={handleExpand}
            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
          >
            {expanded ? 'Hide Tasks' : 'View Tasks'}
          </button>
        </div>
      </div>

      {expanded && (
        <div className="border-t px-6 py-4 bg-gray-50">
          {loading ? (
            <div className="text-center py-4">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mx-auto"></div>
            </div>
          ) : tasks.length > 0 ? (
            <div className="space-y-2">
              {tasks.map((task) => (
                <div key={task.id} className="flex items-center justify-between py-2">
                  <span className="text-sm text-gray-700">{task.title}</span>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${statusColors[task.status]}`}>
                    {task.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500 text-center py-2">No tasks assigned</p>
          )}
        </div>
      )}
    </div>
  );
}
