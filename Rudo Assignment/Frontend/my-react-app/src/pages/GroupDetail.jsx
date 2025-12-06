import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../config/api';

const GroupDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [group, setGroup] = useState(null);
  const [members, setMembers] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddMember, setShowAddMember] = useState(false);
  const [newMemberEmail, setNewMemberEmail] = useState('');

  useEffect(() => {
    fetchGroupData();
  }, [id]);

  const fetchGroupData = async () => {
    try {
      const [groupRes, membersRes, expensesRes] = await Promise.all([
        api.get(`/groups/${id}`),
        api.get(`/groups/${id}/members`),
        api.get(`/expenses?groupId=${id}`)
      ]);
      setGroup(groupRes.data.group);
      setMembers(membersRes.data.members);
      setExpenses(expensesRes.data.expenses || []);
    } catch (error) {
      console.error('Failed to fetch group data:', error);
      alert(error.response?.data?.error || 'Failed to load group');
    } finally {
      setLoading(false);
    }
  };

  const handleAddMember = async (e) => {
    e.preventDefault();
    // In a real app, you'd search for user by email first
    // For now, we'll need the user ID
    alert('Please use the user ID to add members. This feature requires user search.');
    setShowAddMember(false);
  };

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <button
            onClick={() => navigate('/groups')}
            className="mb-4 text-indigo-600 hover:text-indigo-800"
          >
            ← Back to Groups
          </button>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">{group?.name}</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white shadow rounded-lg p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Members</h3>
                {group?.isAdmin && (
                  <button
                    onClick={() => setShowAddMember(true)}
                    className="text-sm text-indigo-600 hover:text-indigo-800"
                  >
                    + Add Member
                  </button>
                )}
              </div>
              <ul className="space-y-2">
                {members.map((member) => (
                  <li key={member.id} className="flex justify-between items-center">
                    <span>{member.name} {member.is_admin && '(Admin)'}</span>
                    <span className="text-sm text-gray-500">{member.email}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white shadow rounded-lg p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Expenses</h3>
                <button
                  onClick={() => navigate(`/expenses/create?groupId=${id}`)}
                  className="text-sm text-indigo-600 hover:text-indigo-800"
                >
                  + Add Expense
                </button>
              </div>
              <ul className="space-y-2">
                {expenses.length === 0 ? (
                  <li className="text-gray-500">No expenses yet</li>
                ) : (
                  expenses.map((expense) => (
                    <li key={expense.id} className="flex justify-between items-center border-b pb-2">
                      <div>
                        <p className="font-medium">{expense.description}</p>
                        <p className="text-sm text-gray-500">
                          Paid by {expense.paid_by_name}
                        </p>
                      </div>
                      <span className="font-semibold">${parseFloat(expense.amount).toFixed(2)}</span>
                    </li>
                  ))
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GroupDetail;

