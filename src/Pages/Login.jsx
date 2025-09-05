import React, { useState } from 'react'
import { useAuth } from '../Context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { API } from '../Api';

function Login() {
    const [form, setForm] = useState({ email: '', password: '' });
    const [err, setErr] = useState('');
    const navigate = useNavigate();
    const { login } = useAuth();

    const onSubmit = async (e) => {
        e.preventDefault();
        setErr('');
        try {
            const res = await fetch(`${API}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form)
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message || 'Login failed');
            login(data.user, data.token);
            navigate(data.user.role === 'admin' ? '/manage' : '/flights', { replace: true });
        } catch (e) {
            setErr(e.message);
        }
    };



    return (
        <div className="container" style={{ maxWidth: 480 }}>
            <h3 className="mb-3">Login</h3>
            {err && <div className="alert alert-danger">{err}</div>}
            <form onSubmit={onSubmit} className="card card-body">
                <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input className="form-control" type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                </div>
                <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input className="form-control" type="password"
                        value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })} required />
                </div>
                <button className="btn btn-primary w-100">Sign in</button>
            </form>
            <p className="text-center mt-3"> First Register your account <a href="/register">Register</a></p>
        </div>


    )
}

export default Login