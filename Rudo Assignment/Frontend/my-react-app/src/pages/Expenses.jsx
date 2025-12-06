import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import api from '../config/api';

const Expenses = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const groupId = searchParams.get('groupId');
  const [expenses, setExpenses] = useState([]);
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newExpense, setNewExpense] = useState({
    description: '',
    amount: '',
    paidBy: '',
    splitType: 'EQUAL',
    participants: [],
    groupId: groupId || ''
  });

  useEffect(() => {
    fetchData();
  }, [groupId]);

  const fetchData = async () => {
    try {
      const [expensesRes, groupsRes] = await Promise.all([
        api.get(groupId ? `/expenses?groupId=${groupId}` : '/expenses'),
        api.get('/groups')
      ]);
      setExpenses(expensesRes.data.expenses || []);
      setGroups(groupsRes.data.groups || []);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateExpense = async (e) => {
    e.preventDefault();
    try {
      const expenseData = {
        ...newExpense,
        amount: parseFloat(newExpense.amount),
        paidBy: parseInt(newExpense.paidBy),
        participants: newExpense.participants.map(p => ({
          userId: parseInt(p.userId),
          shareAmount: p.shareAmount ? parseFloat(p.shareAmount) : undefined,
          sharePercent: p.sharePercent ? parseFloat(p.sharePercent) : undefined
        }))
      };
      await api.post('/expenses', expenseData);
      setShowCreateModal(false);
      setNewExpense({
        description: '',
        amount: '',
        paidBy: '',
        splitType: 'EQUAL',
        participants: [],
        groupId: groupId || ''
      });
      fetchData();
    } catch (error) {
      console.error('Failed to create expense:', error);
      alert(error.response?.data?.error || 'Failed to create expense');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Expenses</h2>
            <button
              onClick={() => setShowCreateModal(true)}
              className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
            >
              Add Expense
            </button>
          </div>

          {loading ? (
            <div className="text-center py-12">Loading...</div>
          ) : expenses.length === 0 ? (
            <div className="text-center py-12 text-gray-500">No expenses yet</div>
          ) : (
            <div className="bg-white shadow rounded-lg overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Paid By</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Group</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Split Type</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {expenses.map((expense) => (
                    <tr key={expense.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">{expense.description}</td>
                      <td className="px-6 py-4 whitespace-nowrap font-semibold">
                        ${parseFloat(expense.amount).toFixed(2)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">{expense.paid_by_name}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {expense.group_name || 'Individual'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">{expense.split_type}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {showCreateModal && (
        <CreateExpenseModal
          expense={newExpense}
          setExpense={setNewExpense}
          groups={groups}
          onSubmit={handleCreateExpense}
          onClose={() => setShowCreateModal(false)}
        />
      )}
    </div>
  );
};

const CreateExpenseModal = ({ expense, setExpense, groups, onSubmit, onClose }) => {
  const [participants, setParticipants] = useState([{ userId: '' }]);

  const handleAddParticipant = () => {
    setParticipants([...participants, { userId: '' }]);
  };

  const handleParticipantChange = (index, field, value) => {
    const updated = [...participants];
    updated[index] = { ...updated[index], [field]: value };
    setParticipants(updated);
    setExpense({ ...expense, participants: updated });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <h3 className="text-lg font-semibold mb-4">Create New Expense</h3>
        <form onSubmit={onSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
            <input
              type="text"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              value={expense.description}
              onChange={(e) => setExpense({ ...expense, description: e.target.value })}
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Amount</label>
            <input
              type="number"
              step="0.01"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              value={expense.amount}
              onChange={(e) => setExpense({ ...expense, amount: e.target.value })}
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Paid By (User ID)</label>
            <input
              type="number"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              value={expense.paidBy}
              onChange={(e) => setExpense({ ...expense, paidBy: e.target.value })}
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Group (Optional)</label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              value={expense.groupId}
              onChange={(e) => setExpense({ ...expense, groupId: e.target.value })}
            >
              <option value="">No Group</option>
              {groups.map((group) => (
                <option key={group.id} value={group.id}>{group.name}</option>
              ))}
            </select>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Split Type</label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              value={expense.splitType}
              onChange={(e) => setExpense({ ...expense, splitType: e.target.value })}
            >
              <option value="EQUAL">Equal</option>
              <option value="EXACT">Exact</option>
              <option value="PERCENT">Percent</option>
            </select>
          </div>
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-medium text-gray-700">Participants</label>
              <button
                type="button"
                onClick={handleAddParticipant}
                className="text-sm text-indigo-600 hover:text-indigo-800"
              >
                + Add
              </button>
            </div>
            {participants.map((p, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <input
                  type="number"
                  placeholder="User ID"
                  required
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md"
                  value={p.userId}
                  onChange={(e) => handleParticipantChange(index, 'userId', e.target.value)}
                />
                {expense.splitType === 'EXACT' && (
                  <input
                    type="number"
                    step="0.01"
                    placeholder="Amount"
                    required
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md"
                    value={p.shareAmount || ''}
                    onChange={(e) => handleParticipantChange(index, 'shareAmount', e.target.value)}
                  />
                )}
                {expense.splitType === 'PERCENT' && (
                  <input
                    type="number"
                    step="0.01"
                    placeholder="%"
                    required
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md"
                    value={p.sharePercent || ''}
                    onChange={(e) => handleParticipantChange(index, 'sharePercent', e.target.value)}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
            >
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Expenses;

