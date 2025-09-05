import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';
import { API } from '../Api';

function Register() {
    const [form, setForm] = useState({ name: '', email: '', password: '', role: 'passenger' });
    const [err, setErr] = useState('');
    const navigate = useNavigate();
    const { login } = useAuth();

    const onSubmit = async (e) => {
        e.preventDefault();
        setErr('');
        try {
            const res = await fetch(`${API}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form)
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message || 'Register failed');
            login(data.user, data.token);
            navigate(form.role === 'admin' ? '/manage' : '/flights', { replace: true });
        } catch (e) {
            setErr(e.message);
        }
    };


    return (
        <div className="container" style={{ maxWidth: 520 }}>
            <h3 className="mb-3">Register</h3>
            {err && <div className="alert alert-danger">{err}</div>}
            <form onSubmit={onSubmit} className="card card-body">
                <div className="mb-3">
                    <label className="form-label">Name</label>
                    <input className="form-control" value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                </div>
                <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input className="form-control" type="email" value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                </div>
                <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input className="form-control" type="password" value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })} required />
                </div>
                <div className="mb-3">
                    <label className="form-label">Mobile Number</label>
                    <input className="form-control" type="Number" value={form.mobilenumber}
                        onChange={(e) => setForm({ ...form, mobilenumber: e.target.value })} required />
                </div>
                <div className="mb-3">
                    <label className="form-label">Role</label>
                    <select className="form-select" value={form.role}
                        onChange={(e) => setForm({ ...form, role: e.target.value })}>
                        <option value="">Select your role</option>
                        <option value="passenger">Passenger</option>
                        <option value="admin">Admin</option>
                    </select>
                </div>
                <button className="btn btn-success w-100">Create account</button>
            </form>
        </div>


    )
}

export default Register