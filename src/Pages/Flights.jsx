import React, { useEffect, useState } from 'react'
import { useAuth } from '../Context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { API } from '../Api';

function Flights() {
    const [flights, setFlights] = useState([]);
    const [q, setQ] = useState({ from: '', to: '', date: '' });
    const [loading, setLoading] = useState(false);
    const { user } = useAuth();
    const navigate = useNavigate();

    const load = async () => {
        setLoading(true);
        const params = new URLSearchParams();
        if (q.from) params.append('from', q.from);
        if (q.to) params.append('to', q.to);
        if (q.date) params.append('date', q.date);
        const res = await fetch(`${API}/flights?${params.toString()}`);
        const data = await res.json();
        setFlights(data);
        setLoading(false);
    };

    useEffect(() => { load(); }, []);

    return (
        <div className="container">
            <h3 className="mb-3">Available Flights</h3>

            <div className="card card-body mb-3">
                <div className="row g-2">
                    <div className="col-md-3">
                        <input className="form-control" placeholder="From"
                            value={q.from} onChange={(e) => setQ({ ...q, from: e.target.value })} />
                    </div>
                    <div className="col-md-3">
                        <input className="form-control" placeholder="To"
                            value={q.to} onChange={(e) => setQ({ ...q, to: e.target.value })} />
                    </div>
                    <div className="col-md-3">
                        <input className="form-control" type="date"
                            value={q.date} onChange={(e) => setQ({ ...q, date: e.target.value })} />
                    </div>
                    <div className="col-md-3 d-grid">
                        <button className="btn btn-primary" onClick={load} disabled={loading}>
                            {loading ? 'Searching...' : 'Search'}
                        </button>
                    </div>
                </div>
            </div>
            <div className="row">
                {flights.map((f) => (
                    <div className="col-md-4" key={f._id}>
                        <div className="card mb-3">
                            <div className="card-body">
                                <h5>{f.flightName} — {f.flightNumber}</h5>
                                <p className="mb-1"><strong>From:</strong> {f.from} <strong>To:</strong> {f.to}</p>
                                <p className="mb-2"><strong>Departure:</strong> {new Date(f.journeyDateTime).toLocaleString()}</p>
                                {user?.role === 'passenger' ? (
                                    <button className="btn btn-outline-success"
                                        onClick={() => navigate('/book', {
                                            state: {
                                                flightNumber: f.flightNumber,
                                                from: f.from, to: f.to,
                                                journeyDate: f.journeyDateTime
                                            }
                                        })}>
                                        Book
                                    </button>
                                ) : (
                                    <span className="badge bg-secondary">Login as passenger to book</span>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
                {flights.length === 0 && <p>No flights found.</p>}
            </div>
        </div>



    )
}

export default Flights