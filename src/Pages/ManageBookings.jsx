import React, { useEffect, useState } from 'react'
import { useAuth } from '../Context/AuthContext';
import { API, authHeader } from '../Api';

function ManageBookings() {
    const { user } = useAuth();
    const [list, setList] = useState([]);
    const [err, setErr] = useState('');

    const load = async () => {
        setErr('');
        try {
            const url = user.role === 'admin' ? `${API}/bookings` : `${API}/bookings/me`;
            const res = await fetch(url, { headers: { ...authHeader() } });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message || 'Failed to load');
            setList(data);
        } catch (e) {
            setErr(e.message);
        }
    };

    const updateStatus = async (id, status) => {
        try {
            const res = await fetch(`${API}/bookings/${id}/status`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json', ...authHeader() },
                body: JSON.stringify({ status })
            });
            if (res.ok) load();
        } catch { }
    };

    useEffect(() => { load(); }, []);


    return (
        <div className="container">
            <h3 className="mb-3">{user.role === 'admin' ? 'Manage Bookings' : 'My Bookings'}</h3>
            {err && <div className="alert alert-danger">{err}</div>}
            <div className="table-responsive">
                <table className="table table-striped align-middle">
                    <thead>
                        <tr>
                            <th>Passenger</th><th>Flight</th><th>Route</th><th>Date</th><th>Count</th><th>Status</th>
                            {user.role === 'admin' && <th>Actions</th>}
                        </tr>
                    </thead>
                    <tbody>
                        {list.map(b => (
                            <tr key={b._id}>
                                <td>
                                    <div><strong>{b.passengerName}</strong></div>
                                    <small>{b.email} • {b.contact}</small>
                                </td>
                                <td>{b.flightNumber}</td>
                                <td>{b.from} → {b.to}</td>
                                <td>{new Date(b.journeyDate).toLocaleDateString()}</td>
                                <td>{b.totalPassengers}{b.assistanceRequired ? ' (Assist)' : ''}</td>
                                <td>
                                    <span className={`badge ${b.status === 'Approved' ? 'bg-success' : b.status === 'Rejected' ? 'bg-danger' : 'bg-secondary'}`}>
                                        {b.status}
                                    </span>
                                </td>
                                {user.role === 'admin' && (
                                    <td>
                                        <div className="btn-group btn-group-sm">
                                            <button className="btn btn-outline-success" onClick={() => updateStatus(b._id, 'Approved')}>Approve</button>
                                            <button className="btn btn-outline-danger" onClick={() => updateStatus(b._id, 'Rejected')}>Reject</button>
                                            <button className="btn btn-outline-secondary" onClick={() => updateStatus(b._id, 'Pending')}>Reset</button>
                                        </div>
                                    </td>
                                )}
                            </tr>
                        ))}
                        {list.length === 0 && (
                            <tr><td colSpan={user.role === 'admin' ? 7 : 6} className="text-center">No bookings found.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>


    )
}

export default ManageBookings