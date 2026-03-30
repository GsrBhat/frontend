import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doctorService, appointmentService } from '../services/api';
import { useAuth } from '../context/AuthContext';

const BookAppointment = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [doctor, setDoctor] = useState(null);
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [selectedSlot, setSelectedSlot] = useState(null);
    const [bookedSlots, setBookedSlots] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');

    const timeSlots = [
        "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
        "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"
    ];

    useEffect(() => {
        fetchDoctorAndAppointments();
    }, [id, date]);

    const fetchDoctorAndAppointments = async () => {
        try {
            const docRes = await doctorService.getById(id);
            setDoctor(docRes.data);
            
            // In a real app, we'd fetch booked slots for the specific date
            // For now, we'll mock some booked slots if data isn't available
            setBookedSlots(["11:00 AM", "02:00 PM"]); 
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleBooking = async () => {
        if (!selectedSlot) return alert("Please select a time slot");
        
        try {
            const appointment = {
                doctorId: id,
                patientId: user.id,
                timeSlot: selectedSlot,
                date: date
            };
            await appointmentService.book(appointment);
            alert("Appointment booked successfully! Your token has been generated.");
            navigate('/dashboard');
        } catch (err) {
            setMessage(err.response?.data || "Booking failed. Try another slot.");
        }
    };

    if (loading) return <div>Loading Slots...</div>;

    return (
        <div className="container mt-4">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card p-4 shadow-sm border-0">
                        <h2 className="text-center mb-4">Book Appointment</h2>
                        <div className="mb-4 text-center">
                            <h5>Consulting with <strong>{doctor.name}</strong></h5>
                            <span className="badge bg-light text-primary">{doctor.specialization}</span>
                        </div>
                        
                        {message && <div className="alert alert-danger">{message}</div>}

                        <div className="mb-3">
                            <label className="form-label">Select Date</label>
                            <input 
                                type="date" 
                                className="form-control" 
                                value={date} 
                                onChange={(e) => setDate(e.target.value)}
                                min={new Date().toISOString().split('T')[0]}
                            />
                        </div>

                        <div className="mb-4">
                            <label className="form-label d-block mb-3">Available Time Slots (9AM - 5PM)</label>
                            <div className="slot-grid">
                                {timeSlots.map(slot => {
                                    const isBooked = bookedSlots.includes(slot);
                                    const isSelected = selectedSlot === slot;
                                    return (
                                        <div 
                                            key={slot} 
                                            className={`slot-item ${isBooked ? 'booked' : 'available'} ${isSelected ? 'selected' : ''}`}
                                            onClick={() => !isBooked && setSelectedSlot(slot)}
                                        >
                                            {slot}
                                            {isBooked && <div className="small">Booked</div>}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="d-flex gap-2">
                            <button className="btn btn-secondary w-100" onClick={() => navigate(-1)}>Cancel</button>
                            <button className="btn btn-primary w-100" onClick={handleBooking}>Confirm Booking</button>
                        </div>
                        
                        <div className="mt-4 text-center text-muted small">
                            <p>Note: Tokens are generated sequentially based on booking time.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookAppointment;
