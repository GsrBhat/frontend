import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { queueService } from '../services/api';

const DoctorDashboard = () => {
    const { user } = useAuth();
    const [queue, setQueue] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchQueue();
        const interval = setInterval(fetchQueue, 5000); // Poll every 5 seconds
        return () => clearInterval(interval);
    }, []);

    const fetchQueue = async () => {
        try {
            const res = await queueService.getStatus(user.id);
            setQueue(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div>Loading Queue...</div>;

    return (
        <div className="container mt-4">
            <h1 className="mb-4">Doctor Dashboard - {user.name}</h1>
            <div className="row">
                <div className="col-md-4">
                    <div className="card text-center p-4 bg-primary text-white border-0 shadow">
                        <h3>Current Token</h3>
                        <h1 className="display-1 fw-bold">{queue?.currentToken || '0'}</h1>
                        <p className="mb-0">Please Call Token {queue?.currentToken || 'N/A'}</p>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card text-center p-4 bg-light shadow-sm border-0">
                        <h3>Next Token</h3>
                        <h1 className="display-2 fw-bold text-primary">{queue?.nextToken || 'None'}</h1>
                        <p className="mb-0">Wait for token {queue?.nextToken || 'N/A'}</p>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card text-center p-4 bg-light shadow-sm border-0">
                        <h3>Total Today</h3>
                        <h1 className="display-2 fw-bold text-success">{queue?.totalTokens || '0'}</h1>
                        <p className="mb-0">Appointments Booked</p>
                    </div>
                </div>
            </div>

            <div className="card mt-4 p-4 shadow-sm">
                <h4 className="mb-3">Live Queue for Today ({new Date().toLocaleDateString()})</h4>
                <div className="table-responsive">
                    <table className="table table-hover">
                        <thead>
                            <tr>
                                <th>Token</th>
                                <th>Time Slot</th>
                                <th>Patient ID</th>
                            </tr>
                        </thead>
                        <tbody>
                            {queue?.appointments?.map(app => (
                                <tr key={app.id} className={app.tokenNumber === queue?.currentToken ? 'table-primary' : ''}>
                                    <td><span className="badge bg-dark fw-bold">#{app.tokenNumber}</span></td>
                                    <td>{app.timeSlot}</td>
                                    <td>Patient #{app.patientId}</td>
                                </tr>
                            ))}
                            {(!queue?.appointments || queue?.appointments.length === 0) && (
                                <tr><td colSpan="3" className="text-center py-4">No appointments scheduled for today.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default DoctorDashboard;
