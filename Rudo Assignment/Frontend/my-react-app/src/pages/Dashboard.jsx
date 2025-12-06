import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../config/api';

const Dashboard = () => {
  const { user, userProfile, signOut } = useAuth();
  const navigate = useNavigate();
  const [balances, setBalances] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBalances();
  }, []);

  const fetchBalances = async () => {
    try {
      const response = await api.get('/users/balances');
      setBalances(response.data);
    } catch (error) {
      console.error('Failed to fetch balances:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-900">Rudo</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">{userProfile?.name || user?.email}</span>
              <button
                onClick={() => navigate('/groups')}
                className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
              >
                Groups
              </button>
              <button
                onClick={() => navigate('/expenses')}
                className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
              >
                Expenses
              </button>
              <button
                onClick={() => navigate('/balances')}
                className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
              >
                Balances
              </button>
              <button
                onClick={handleSignOut}
                className="bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-red-700"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h2>

          {loading ? (
            <div className="text-center py-12">Loading...</div>
          ) : balances && balances.netBalance ? (
            <div className="bg-white shadow rounded-lg p-6 mb-6">
              <h3 className="text-lg font-semibold mb-4">Your Balance Summary</h3>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-sm text-gray-600">You owe</p>
                  <p className="text-2xl font-bold text-red-600">
                    ${Math.abs(balances.netBalance.totalOwed).toFixed(2)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">You are owed</p>
                  <p className="text-2xl font-bold text-green-600">
                    ${balances.netBalance.totalOwedToMe.toFixed(2)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Net balance</p>
                  <p className={`text-2xl font-bold ${balances.netBalance.net >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ${balances.netBalance.net.toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
          ) : null}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div
              onClick={() => navigate('/groups')}
              className="bg-white shadow rounded-lg p-6 cursor-pointer hover:shadow-lg transition"
            >
              <h3 className="text-lg font-semibold mb-2">Groups</h3>
              <p className="text-gray-600">Manage your expense groups</p>
            </div>
            <div
              onClick={() => navigate('/expenses')}
              className="bg-white shadow rounded-lg p-6 cursor-pointer hover:shadow-lg transition"
            >
              <h3 className="text-lg font-semibold mb-2">Expenses</h3>
              <p className="text-gray-600">Add and track expenses</p>
            </div>
            <div
              onClick={() => navigate('/balances')}
              className="bg-white shadow rounded-lg p-6 cursor-pointer hover:shadow-lg transition"
            >
              <h3 className="text-lg font-semibold mb-2">Balances</h3>
              <p className="text-gray-600">View and simplify debts</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;

