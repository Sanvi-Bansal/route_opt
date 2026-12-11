import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { RoutesAPI } from '../utils/api';
import { formatNum } from '../utils/optimizer';

function truncate(value, max) {
  if (!value) return '';
  return value.length > max ? value.slice(0, max) + '…' : value;
}

export default function Dashboard() {
  const { user, authReady, showToast } = useAuth();
  const navigate = useNavigate();
  const [history, setHistory] = useState([]);
  const [totalSpent, setTotalSpent] = useState(0);
  const [totalKm, setTotalKm] = useState(0);
  const [runCount, setRunCount] = useState(0);

  const refresh = async () => {
    try {
      const [plans, stats] = await Promise.all([
        RoutesAPI.list(),
        RoutesAPI.stats(),
      ]);
      setHistory(Array.isArray(plans) ? plans : []);
      setTotalSpent(Number(stats.totalSpent) || 0);
      setTotalKm(Number(stats.totalKm) || 0);
      setRunCount(Number(stats.runCount) || 0);
    } catch (error) {
      showToast(error.message || 'Unable to load route history');
    }
  };

  useEffect(() => {
    if (!authReady) return undefined;
    if (!user) {
      showToast('Please log in to view dashboard');
      const timer = window.setTimeout(() => navigate('/'), 1200);
      return () => window.clearTimeout(timer);
    }
    refresh();
    // refresh is intentionally called when the authenticated user changes.
  }, [authReady, user, navigate, showToast]);

  const clearHistory = async () => {
    if (!user) return;
    if (!window.confirm('Clear all route history? This cannot be undone.')) return;
    try {
      await RoutesAPI.clear();
      setHistory([]);
      setTotalSpent(0);
      setTotalKm(0);
      setRunCount(0);
      showToast('History cleared');
    } catch (error) {
      showToast(error.message || 'Unable to clear history');
    }
  };

  if (!authReady || !user) return null;

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>Dashboard</h1>
          <p>
            Welcome, <span>{user.name || user.email}</span> — your route history & total fuel
            spending
          </p>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: '4rem' }}>
        <div className="dash-stats">
          <div className="dash-stat">
            <div className="value">₹{formatNum(totalSpent, 0)}</div>
            <div className="label">Total money spent (fuel)</div>
          </div>
          <div className="dash-stat">
            <div className="value">{formatNum(totalKm, 1)} km</div>
            <div className="label">Total distance optimized</div>
          </div>
          <div className="dash-stat">
            <div className="value">{runCount}</div>
            <div className="label">Optimization runs</div>
          </div>
        </div>

        <div className="panel">
          <div className="panel-title">
            Route history
            <button className="btn btn-ghost btn-sm" type="button" onClick={clearHistory}>
              Clear history
            </button>
          </div>
          {history.length === 0 ? (
            <div className="history-empty" style={{ display: 'block' }}>
              No optimized routes yet. Go to the Optimizer and run your first route.
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="history-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Stops</th>
                    <th>Distance</th>
                    <th>Fuel</th>
                    <th>Cost</th>
                    <th>Route</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((item) => {
                    const date = new Date(item.createdAt || item.date || Date.now());
                    const dateStr =
                      date.toLocaleDateString() +
                      ' ' +
                      date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                    return (
                      <tr key={item._id || item.id || item.createdAt}>
                        <td>{dateStr}</td>
                        <td>{item.stopCount}</td>
                        <td>{formatNum(item.totalKm, 1)} km</td>
                        <td>{formatNum(item.fuelLitres, 2)} L</td>
                        <td>₹{formatNum(item.fuelCost, 0)}</td>
                        <td title={item.stopNames}>{truncate(item.stopNames, 40)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
