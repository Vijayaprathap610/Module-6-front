import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import { API, authHeader } from '../Api';

function BookingForm() {
    const loc = useLocation();
    const navigate = useNavigate();
    const pre = loc.state || {};
    const [form, setForm] = useState({
        passengerName: '',
        contact: '',
        email: '',
        totalPassengers: 1,
        assistanceRequired: false,
        flightNumber: pre.flightNumber || '',
        from: pre.from || '',
        to: pre.to || '',
        journeyDate: pre.journeyDate ? pre.journeyDate.slice(0, 10) : ''
    });
    const [msg, setMsg] = useState('');
    const [err, setErr] = useState('');

    const submit = async (e) => {
        e.preventDefault();
        setMsg(''); setErr('');
        try {
            const res = await fetch(`${API}/bookings`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', ...authHeader() },
                body: JSON.stringify({ ...form, journeyDate: new Date(form.journeyDate) })
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message || 'Booking failed');
            setMsg('Booking submitted. Status: Pending');
            setTimeout(() => navigate('/manage'), 1000);
        } catch (e) {
            setErr(e.message);
        }
    };


    return (
        <div className="container" style={{ maxWidth: 640 }}>
            <h3 className="mb-3">Book Ticket</h3>
            {msg && <div className="alert alert-success">{msg}</div>}
            {err && <div className="alert alert-danger">{err}</div>}
            <form className="card card-body" onSubmit={submit}>
                <div className="row g-3">
                    <div className="col-md-6">
                        <label className="form-label">Passenger name</label>
                        <input className="form-control" value={form.passengerName}
                            onChange={(e) => setForm({ ...form, passengerName: e.target.value })} required />
                    </div>
                    <div className="col-md-3">
                        <label className="form-label">Contact</label>
                        <input className="form-control" value={form.contact}
                            onChange={(e) => setForm({ ...form, contact: e.target.value })} required />
                    </div>
                    <div className="col-md-3">
                        <label className="form-label">Email</label>
                        <input className="form-control" type="email" value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                    </div>
                    <div className="col-md-4">
                        <label className="form-label">From</label>
                        <input className="form-control" value={form.from}
                            onChange={(e) => setForm({ ...form, from: e.target.value })} required />
                    </div>
                    <div className="col-md-4">
                        <label className="form-label">To</label>
                        <input className="form-control" value={form.to}
                            onChange={(e) => setForm({ ...form, to: e.target.value })} required />
                    </div>
                    <div className="col-md-4">
                        <label className="form-label">Date</label>
                        <input className="form-control" type="date" value={form.journeyDate}
                            onChange={(e) => setForm({ ...form, journeyDate: e.target.value })} required />
                    </div>
                    <div className="col-md-6">
                        <label className="form-label">Flight number</label>
                        <input className="form-control" value={form.flightNumber}
                            onChange={(e) => setForm({ ...form, flightNumber: e.target.value })} required />
                    </div>
                    <div className="col-md-3">
                        <label className="form-label">Passengers</label>
                        <input className="form-control" type="number" min={1} value={form.totalPassengers}
                            onChange={(e) => setForm({ ...form, totalPassengers: Number(e.target.value) })} required />
                    </div>
                    <div className="col-md-3 form-check mt-4 ms-2">
                        <input className="form-check-input" type="checkbox"
                            checked={form.assistanceRequired}
                            onChange={(e) => setForm({ ...form, assistanceRequired: e.target.checked })} />
                        <label className="form-check-label">Assistance required</label>
                    </div>
                </div>
                <div className="mt-3 d-grid">
                    <button className="btn btn-success">Submit booking</button>
                </div>
            </form>
        </div>


    )
}

export default BookingForm