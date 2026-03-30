import React, { useState, useEffect } from 'react';
import { adminService } from '../services/api';

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const res = await adminService.getStats();
            setStats(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div>Loading Admin Stats...</div>;

    return (
        <div className="container mt-4">
            <h1 className="mb-4">Admin Dashboard</h1>
            <div className="row text-center mb-5">
                <div className="col-md-3">
                    <div className="card p-4 bg-primary text-white border-0 shadow-sm">
                        <h1>{stats?.totalUsers}</h1>
                        <p className="mb-0">Total Users</p>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card p-4 bg-success text-white border-0 shadow-sm">
                        <h1>{stats?.totalDoctors}</h1>
                        <p className="mb-0">Total Doctors</p>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card p-4 bg-info text-white border-0 shadow-sm">
                        <h1>{stats?.totalPatients}</h1>
                        <p className="mb-0">Total Patients</p>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card p-4 bg-warning text-dark border-0 shadow-sm">
                        <h1>{stats?.totalAppointments}</h1>
                        <p className="mb-0">Total Appointments</p>
                    </div>
                </div>
            </div>

            <div className="card p-4 shadow-sm">
                <h4>Doctor Ratings & Specialization</h4>
                <div className="table-responsive">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Specialization</th>
                                <th>Rating</th>
                            </tr>
                        </thead>
                        <tbody>
                            {stats?.doctors?.map(doc => (
                                <tr key={doc.id}>
                                    <td>{doc.name}</td>
                                    <td>{doc.email}</td>
                                    <td><span className="badge bg-light text-dark">{doc.specialization}</span></td>
                                    <td>⭐ {doc.rating}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
