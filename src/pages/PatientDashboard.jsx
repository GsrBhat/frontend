import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { appointmentService, doctorService } from '../services/api';

const PatientDashboard = () => {
    const { user } = useAuth();
    const [appointments, setAppointments] = useState([]);
    const [symptom, setSymptom] = useState('');
    const [recommendation, setRecommendation] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        try {
            const res = await appointmentService.getByPatientId(user.id);
            setAppointments(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSymptomSearch = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await doctorService.recommend(symptom);
            setRecommendation(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <h1 className="mb-4">Patient Dashboard</h1>
            
            <div className="row">
                <div className="col-md-8">
                    <div className="card p-4 mb-4">
                        <h4 className="mb-3">AI Doctor Recommendation</h4>
                        <form onSubmit={handleSymptomSearch} className="mb-3">
                            <div className="input-group">
                                <input 
                                    type="text" 
                                    className="form-control" 
                                    placeholder="Describe your symptoms (e.g., chest pain, skin rash)..." 
                                    value={symptom}
                                    onChange={(e) => setSymptom(e.target.value)}
                                    required
                                />
                                <button className="btn btn-primary" type="submit" disabled={loading}>
                                    {loading ? 'Analyzing...' : 'Get Recommendation'}
                                </button>
                            </div>
                        </form>

                        {recommendation && (
                            <div className="alert alert-info">
                                <h5>Predicted Specialization: <strong>{recommendation.predictedSpecialization}</strong></h5>
                                <div className="row mt-3">
                                    {recommendation.doctors.map(doc => (
                                        <div key={doc.id} className="col-md-6 mb-2">
                                            <div className="card p-2">
                                                <h6>{doc.name}</h6>
                                                <p className="small mb-1 text-muted">⭐ {doc.rating} | {doc.specialization}</p>
                                                <Link to={`/doctor/${doc.id}`} className="btn btn-sm btn-outline-primary">View & Book</Link>
                                            </div>
                                        </div>
                                    ))}
                                    {recommendation.doctors.length === 0 && <p>No doctors found for this specialization.</p>}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="card p-4">
                        <h4 className="mb-3">Your Appointments</h4>
                        <div className="table-responsive">
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th>Date</th>
                                        <th>Time Slot</th>
                                        <th>Token No.</th>
                                        <th>Doctor ID</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {appointments.map(app => (
                                        <tr key={app.id}>
                                            <td>{app.date}</td>
                                            <td>{app.timeSlot}</td>
                                            <td><span className="badge bg-success">#{app.tokenNumber}</span></td>
                                            <td>{app.doctorId}</td>
                                        </tr>
                                    ))}
                                    {appointments.length === 0 && <tr><td colSpan="4">No appointments found.</td></tr>}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card p-4 bg-light shadow-sm">
                        <h5>Quick Actions</h5>
                        <Link to="/doctors" className="btn btn-primary w-100 mb-2">Browse All Doctors</Link>
                        <p className="text-muted small">Need urgent care? Use the AI tool to find the right specialist for your symptoms.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PatientDashboard;
