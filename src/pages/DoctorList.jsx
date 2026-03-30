import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { doctorService } from '../services/api';

const DoctorList = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const res = await doctorService.getAll();
      setDoctors(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredDoctors = doctors.filter(doc => 
    doc.name.toLowerCase().includes(filter.toLowerCase()) || 
    doc.specialization.toLowerCase().includes(filter.toLowerCase())
  );

  if (loading) return <div>Loading Doctors...</div>;

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Expert Doctors</h2>
        <input 
          type="text" 
          placeholder="Search by name or specialization..." 
          className="form-control w-50" 
          onChange={(e) => setFilter(e.target.value)}
        />
      </div>
      <div className="row">
        {filteredDoctors.map(doc => (
          <div key={doc.id} className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm border-0">
              <div className="card-body">
                <div className="d-flex align-items-center mb-3">
                  <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-3" style={{width: '60px', height: '60px', fontSize: '24px'}}>
                    {doc.name.charAt(0)}
                  </div>
                  <div>
                    <h5 className="card-title mb-0">{doc.name}</h5>
                    <span className="badge bg-light text-primary">{doc.specialization}</span>
                  </div>
                </div>
                <p className="card-text text-muted mb-3 small">
                  ⭐ {doc.rating} / 5.0 Rating based on recent patient reviews. Specialized in complex {doc.specialization} procedures.
                </p>
                <div className="d-flex justify-content-between align-items-center">
                  <span className="text-success small fw-bold">Available Today</span>
                  <Link to={`/doctor/${doc.id}`} className="btn btn-primary btn-sm">View Profile</Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DoctorList;
