import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { StopsAPI, RoutesAPI } from '../utils/api';
import { formatNum } from '../utils/optimizer';

function normalizeStop(stop) {
  return {
    ...stop,
    id: stop._id || stop.id,
    lat: Number(stop.lat),
    lng: Number(stop.lng),
  };
}

export default function Optimizer() {
  const { user, authReady, showToast } = useAuth();
  const navigate = useNavigate();

  const [stops, setStops] = useState([]);
  const [name, setName] = useState('');
  const [lat, setLat] = useState('');
  const [lng, setLng] = useState('');
  const [mileage, setMileage] = useState(15);
  const [fuelPrice, setFuelPrice] = useState(100);
  const [setNameInput, setSetNameInput] = useState('');
  const [savedSets, setSavedSets] = useState({});
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!authReady) return undefined;
    if (!user) {
      showToast('Please log in to use the optimizer');
      const timer = window.setTimeout(() => navigate('/'), 1200);
      return () => window.clearTimeout(timer);
    }

    let active = true;
    async function loadOptimizerData() {
      try {
        const [savedStops, stopSets] = await Promise.all([
          StopsAPI.list(),
          StopsAPI.listSets(),
        ]);
        if (active) {
          setStops(savedStops.map(normalizeStop));
          setSavedSets(stopSets || {});
        }
      } catch (error) {
        if (active) showToast(error.message || 'Unable to load saved stops');
      }
    }
    loadOptimizerData();

    return () => {
      active = false;
    };
  }, [authReady, user, navigate, showToast]);

  const onAddStop = async (event) => {
    event.preventDefault();
    const stopName = name.trim();
    const latitude = Number.parseFloat(lat);
    const longitude = Number.parseFloat(lng);

    if (!stopName) {
      showToast('Stop name is required');
      return;
    }
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
      showToast('Valid latitude and longitude are required');
      return;
    }
    if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
      showToast('Coordinates out of range');
      return;
    }

    try {
      const createdStop = await StopsAPI.create({
        name: stopName,
        lat: latitude,
        lng: longitude,
      });
      setStops((current) => [...current, normalizeStop(createdStop)]);
      setName('');
      setLat('');
      setLng('');
      setResult(null);
      showToast('Stop added', 'success');
    } catch (error) {
      showToast(error.message || 'Unable to add stop');
    }
  };

  const removeStop = async (id) => {
    try {
      await StopsAPI.remove(id);
      setStops((current) => current.filter((stop) => stop.id !== id));
      setResult(null);
    } catch (error) {
      showToast(error.message || 'Unable to remove stop');
    }
  };

  const clearStops = async () => {
    if (stops.length === 0) return;
    try {
      await StopsAPI.clear();
      setStops([]);
      setResult(null);
      showToast('All stops cleared');
    } catch (error) {
      showToast(error.message || 'Unable to clear stops');
    }
  };

  const runOptimize = async () => {
    if (!user) {
      showToast('Please log in first');
      return;
    }
    if (stops.length < 2) {
      showToast('Add at least 2 stops');
      return;
    }

    const currentMileage = Number.parseFloat(mileage);
    const currentFuelPrice = Number.parseFloat(fuelPrice);
    if (!Number.isFinite(currentMileage) || currentMileage <= 0) {
      showToast('Mileage must be greater than zero');
      return;
    }
    if (!Number.isFinite(currentFuelPrice) || currentFuelPrice < 0) {
      showToast('Enter a valid fuel price');
      return;
    }

    try {
      const response = await RoutesAPI.optimize({
        stops: stops.map(({ name: stopName, lat: latitude, lng: longitude }) => ({
          name: stopName,
          lat: latitude,
          lng: longitude,
        })),
        mileage: currentMileage,
        fuelPrice: currentFuelPrice,
        save: true,
      });

      setResult({
        order: response.order,
        total: response.totalKm,
        matrix: response.matrix,
        fuelLitres: response.fuelLitres,
        fuelCost: response.fuelCost,
      });
      showToast('Route optimized & saved to history', 'success');
    } catch (error) {
      showToast(error.message || 'Route optimization failed');
    }
  };

  const saveCurrentSet = async () => {
    const setLabel = setNameInput.trim();
    if (!setLabel) {
      showToast('Enter a name for the set');
      return;
    }
    if (stops.length === 0) {
      showToast('Add stops first');
      return;
    }

    try {
      const response = await StopsAPI.saveSet(
        setLabel,
        stops.map(({ name: stopName, lat: latitude, lng: longitude }) => ({
          name: stopName,
          lat: latitude,
          lng: longitude,
        }))
      );
      setSavedSets((current) => ({
        ...current,
        [setLabel]: (response.stops || []).map(normalizeStop),
      }));
      setSetNameInput('');
      showToast('Set saved: ' + setLabel, 'success');
    } catch (error) {
      showToast(error.message || 'Unable to save stop set');
    }
  };

  const loadStopSet = async (key) => {
    const savedStopSet = savedSets[key];
    if (!Array.isArray(savedStopSet) || savedStopSet.length === 0) return;

    try {
      await StopsAPI.clear();
      const createdStops = await Promise.all(
        savedStopSet.map((stop) => StopsAPI.create({
          name: stop.name,
          lat: Number(stop.lat),
          lng: Number(stop.lng),
        }))
      );
      setStops(createdStops.map(normalizeStop));
      setResult(null);
      showToast('Loaded set: ' + key);
    } catch (error) {
      showToast(error.message || 'Unable to load stop set');
    }
  };

  const deleteStopSet = async (key) => {
    try {
      await StopsAPI.deleteSet(key);
      setSavedSets((current) => {
        const next = { ...current };
        delete next[key];
        return next;
      });
      showToast('Set deleted');
    } catch (error) {
      showToast(error.message || 'Unable to delete stop set');
    }
  };

  if (!authReady || !user) return null;

  const setKeys = Object.keys(savedSets);

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>Route Optimizer</h1>
          <p>Add stops · Haversine distances · Nearest-neighbor · Fuel cost estimate</p>
        </div>
      </div>

      <div className="container optimizer-layout">
        {/* LEFT PANEL */}
        <div className="panel">
          <div className="panel-title">Add stop</div>
          <form onSubmit={onAddStop}>
            <div className="form-group">
              <label htmlFor="stopName">Stop name</label>
              <input
                type="text"
                id="stopName"
                placeholder="e.g. Customer A / Warehouse"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="stopLat">Latitude</label>
                <input
                  type="number"
                  id="stopLat"
                  step="any"
                  placeholder="28.6139"
                  required
                  value={lat}
                  onChange={(e) => setLat(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label htmlFor="stopLng">Longitude</label>
                <input
                  type="number"
                  id="stopLng"
                  step="any"
                  placeholder="77.2090"
                  required
                  value={lng}
                  onChange={(e) => setLng(e.target.value)}
                />
              </div>
            </div>
            <button type="submit" className="btn btn-primary btn-sm btn-block">
              + Add stop
            </button>
          </form>

          <div className="panel-title" style={{ marginTop: '1.25rem' }}>
            Stops
            <button className="btn btn-ghost btn-sm" type="button" onClick={clearStops}>
              Clear
            </button>
          </div>
          <div className="stops-list">
            {stops.length === 0 ? (
              <div className="empty-msg">No stops yet. Add your first delivery point.</div>
            ) : (
              stops.map((s) => (
                <div className="stop-item" key={s.id}>
                  <div className="name">{s.name}</div>
                  <div className="coords">
                    {s.lat.toFixed(4)}, {s.lng.toFixed(4)}
                  </div>
                  <button
                    className="remove"
                    type="button"
                    onClick={() => removeStop(s.id)}
                    title="Remove"
                  >
                    ×
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="fuel-box">
            <div className="form-group">
              <label htmlFor="mileage">Mileage (km/L)</label>
              <input
                type="number"
                id="mileage"
                value={mileage}
                min={1}
                step={0.1}
                onChange={(e) => setMileage(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label htmlFor="fuelPrice">Fuel ₹/L</label>
              <input
                type="number"
                id="fuelPrice"
                value={fuelPrice}
                min={1}
                step={0.5}
                onChange={(e) => setFuelPrice(e.target.value)}
              />
            </div>
          </div>

          <button className="btn btn-primary btn-block" type="button" onClick={runOptimize}>
            ⚡ Optimize route
          </button>

          <div className="saved-sets">
            <h4>Saved stop sets</h4>
            <div className="form-row" style={{ marginBottom: '0.6rem' }}>
              <input
                type="text"
                placeholder="Set name"
                value={setNameInput}
                onChange={(e) => setSetNameInput(e.target.value)}
                style={{
                  padding: '0.5rem 0.7rem',
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border)',
                  borderRadius: 8,
                  color: 'var(--text)',
                  fontFamily: 'var(--font)',
                  fontSize: '0.85rem'
                }}
              />
              <button className="btn btn-ghost btn-sm" type="button" onClick={saveCurrentSet}>
                Save
              </button>
            </div>
            <div>
              {setKeys.length === 0 ? (
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  No saved sets yet.
                </div>
              ) : (
                setKeys.map((k) => (
                  <div className="saved-item" key={k}>
                    <span onClick={() => loadStopSet(k)} style={{ cursor: 'pointer' }}>
                      {k} ({savedSets[k].length})
                    </span>
                    <button
                      className="remove"
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteStopSet(k);
                      }}
                      title="Delete"
                    >
                      ×
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="panel">
          <div className="panel-title">Optimized route</div>
          {!result ? (
            <div className="results-empty" style={{ display: 'flex' }}>
              <div className="big-icon">🗺️</div>
              <div>Add at least 2 stops and hit Optimize</div>
            </div>
          ) : (
            <div className="route-result visible">
              <div className="summary-cards">
                <div className="summary-card">
                  <div className="value">{formatNum(result.total, 1)}</div>
                  <div className="label">Total km</div>
                </div>
                <div className="summary-card">
                  <div className="value">{formatNum(result.fuelCost, 0)}</div>
                  <div className="label">Fuel cost ₹</div>
                </div>
                <div className="summary-card">
                  <div className="value">{stops.length}</div>
                  <div className="label">Stops</div>
                </div>
              </div>
              <div className="ordered-route">
                {result.order.map((idx, i) => {
                  const stop = stops[idx];
                  const isStart = i === 0;
                  const isReturn = i === result.order.length - 1;
                  let legHtml = null;
                  if (i > 0) {
                    const prevIdx = result.order[i - 1];
                    const legKm = result.matrix[prevIdx][idx];
                    legHtml = (
                      <div className="leg-info">
                        + {formatNum(legKm, 2)} km from previous
                      </div>
                    );
                  }
                  const label = isReturn ? stop.name + ' (return)' : stop.name;
                  return (
                    <div className={`ordered-stop${isStart ? ' start' : ''}`} key={`${idx}-${i}`}>
                      <div className="line-col">
                        <div className="dot">{isReturn ? '↩' : i + 1}</div>
                        <div className="connector"></div>
                      </div>
                      <div className="content">
                        <strong>{label}</strong>
                        <div className="meta">
                          {stop.lat.toFixed(4)}, {stop.lng.toFixed(4)}
                        </div>
                        {legHtml}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
