import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { doctorService, reviewService } from '../services/api';
import { useAuth } from '../context/AuthContext';

const DoctorProfile = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const [doctor, setDoctor] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [newReview, setNewReview] = useState({ rating: 5, reviewText: '' });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDoctorData();
    }, [id]);

    const fetchDoctorData = async () => {
        try {
            const docRes = await doctorService.getById(id);
            const reviewsRes = await reviewService.getByDoctorId(id);
            setDoctor(docRes.data);
            setReviews(reviewsRes.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleReviewSubmit = async (e) => {
        e.preventDefault();
        try {
            await reviewService.add({ ...newReview, doctorId: id, patientId: user.id });
            setNewReview({ rating: 5, reviewText: '' });
            fetchDoctorData();
        } catch (err) {
            console.error(err);
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="container mt-4">
            <div className="row">
                <div className="col-md-4">
                    <div className="card p-4 text-center shadow-sm border-0 mb-4">
                        <div className="bg-primary text-white rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center" style={{width: '100px', height: '100px', fontSize: '40px'}}>
                            {doctor.name.charAt(0)}
                        </div>
                        <h3>{doctor.name}</h3>
                        <p className="badge bg-light text-primary fs-6">{doctor.specialization}</p>
                        <hr />
                        <div className="d-flex justify-content-around">
                            <div>
                                <h5 className="mb-0">⭐ {doctor.rating}</h5>
                                <small className="text-muted">Rating</small>
                            </div>
                            <div>
                                <h5 className="mb-0">{reviews.length}</h5>
                                <small className="text-muted">Reviews</small>
                            </div>
                        </div>
                        <Link to={`/book/${doctor.id}`} className="btn btn-primary w-100 mt-4 py-2">Book Appointment</Link>
                    </div>
                </div>

                <div className="col-md-8">
                    <div className="card p-4 shadow-sm border-0 mb-4">
                        <h4>Patient Reviews</h4>
                        <hr />
                        {reviews.length === 0 ? <p className="text-muted">No reviews yet.</p> : (
                            <div className="review-list" style={{ maxHeight: '400px', overflowY: 'auto' }}>
                                {reviews.map(r => (
                                    <div key={r.id} className="mb-3 p-3 bg-light rounded">
                                        <div className="d-flex justify-content-between">
                                            <span className="fw-bold text-warning">{'⭐'.repeat(r.rating)}</span>
                                            <small className="text-muted">{new Date(r.createdAt).toLocaleDateString()}</small>
                                        </div>
                                        <p className="mb-0 mt-2">{r.reviewText}</p>
                                    </div>
                                ))}
                            </div>
                        )}

                        <div className="mt-4 p-3 bg-white border rounded">
                            <h5>Share your experience</h5>
                            <form onSubmit={handleReviewSubmit}>
                                <div className="mb-3">
                                    <label className="form-label">Rating</label>
                                    <select className="form-select" value={newReview.rating} onChange={(e) => setNewReview({...newReview, rating: parseInt(e.target.value)})}>
                                        {[5,4,3,2,1].map(n => <option key={n} value={n}>{n} Stars</option>)}
                                    </select>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Your Review</label>
                                    <textarea className="form-control" rows="3" value={newReview.reviewText} onChange={(e) => setNewReview({...newReview, reviewText: e.target.value})} placeholder="Tell us about your consultation..."></textarea>
                                </div>
                                <button className="btn btn-outline-primary" type="submit">Submit Review</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DoctorProfile;
