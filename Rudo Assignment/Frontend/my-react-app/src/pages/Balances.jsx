import { useState, useEffect } from 'react';
import api from '../config/api';

const Balances = () => {
  const [balances, setBalances] = useState([]);
  const [simplified, setSimplified] = useState(null);
  const [groups, setGroups] = useState([]);
  const [selectedGroup, setSelectedGroup] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGroups();
    fetchBalances();
  }, []);

  useEffect(() => {
    fetchBalances();
    if (selectedGroup) {
      fetchSimplified();
    }
  }, [selectedGroup]);

  const fetchGroups = async () => {
    try {
      const response = await api.get('/groups');
      setGroups(response.data.groups);
    } catch (error) {
      console.error('Failed to fetch groups:', error);
    }
  };

  const fetchBalances = async () => {
    try {
      const url = selectedGroup ? `/balances?groupId=${selectedGroup}` : '/balances';
      const response = await api.get(url);
      setBalances(response.data.balances);
    } catch (error) {
      console.error('Failed to fetch balances:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchSimplified = async () => {
    try {
      const url = selectedGroup ? `/balances/simplify?groupId=${selectedGroup}` : '/balances/simplify';
      const response = await api.get(url);
      setSimplified(response.data);
    } catch (error) {
      console.error('Failed to simplify debts:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Balances</h2>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Filter by Group
            </label>
            <select
              className="w-full md:w-64 px-3 py-2 border border-gray-300 rounded-md"
              value={selectedGroup}
              onChange={(e) => setSelectedGroup(e.target.value)}
            >
              <option value="">All Groups</option>
              {groups.map((group) => (
                <option key={group.id} value={group.id}>{group.name}</option>
              ))}
            </select>
          </div>

          {loading ? (
            <div className="text-center py-12">Loading...</div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white shadow rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-4">Current Balances</h3>
                {balances.length === 0 ? (
                  <p className="text-gray-500">No balances to display</p>
                ) : (
                  <ul className="space-y-3">
                    {balances.map((balance, index) => (
                      <li key={index} className="flex justify-between items-center border-b pb-2">
                        <div>
                          <p className="font-medium">
                            {balance.user.name} owes {balance.owesTo.name}
                          </p>
                          {balance.group && (
                            <p className="text-sm text-gray-500">{balance.group.name}</p>
                          )}
                        </div>
                        <span className="font-semibold text-red-600">
                          ${balance.amount.toFixed(2)}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="bg-white shadow rounded-lg p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold">Simplified Payments</h3>
                  <button
                    onClick={fetchSimplified}
                    className="text-sm text-indigo-600 hover:text-indigo-800"
                  >
                    Simplify Debts
                  </button>
                </div>
                {simplified ? (
                  <div>
                    <div className="mb-4 p-3 bg-blue-50 rounded">
                      <p className="text-sm">
                        Reduced from {simplified.originalTransactions} to {simplified.simplifiedTransactions} transactions
                        ({simplified.reduction} reduction)
                      </p>
                    </div>
                    {simplified.simplifiedPayments.length === 0 ? (
                      <p className="text-gray-500">No payments needed - all balanced!</p>
                    ) : (
                      <ul className="space-y-3">
                        {simplified.simplifiedPayments.map((payment, index) => (
                          <li key={index} className="flex justify-between items-center border-b pb-2">
                            <div>
                              <p className="font-medium">
                                {payment.from.name} → {payment.to.name}
                              </p>
                            </div>
                            <span className="font-semibold text-green-600">
                              ${payment.amount.toFixed(2)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ) : (
                  <p className="text-gray-500">Click "Simplify Debts" to see optimized payments</p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Balances;

