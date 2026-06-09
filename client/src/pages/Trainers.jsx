import React, { useEffect, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, Mail, Phone, Calendar, Check, AlertCircle } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import API from '../services/api';
import './Trainers.css';

const Trainers = () => {
  const [trainers, setTrainers] = useState([]);
  const [loadingTrainers, setLoadingTrainers] = useState(true);
  const [bookingStatus, setBookingStatus] = useState({ type: '', message: '', id: null });
  
  const { user, token, bookTrainer } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTrainers = async () => {
      try {
        const res = await API.get('/users/trainers');
        if (res.data && res.data.success) {
          setTrainers(res.data.data);
        }
      } catch (error) {
        console.error('Error fetching trainers:', error);
      } finally {
        setLoadingTrainers(false);
      }
    };
    fetchTrainers();
  }, []);

  const handleBooking = async (trainerId) => {
    if (!token) {
      navigate('/login');
      return;
    }

    setBookingStatus({ type: 'loading', message: 'Booking coach...', id: trainerId });

    const result = await bookTrainer(trainerId);
    if (result.success) {
      setBookingStatus({
        type: 'success',
        message: result.message || 'Trainer booked successfully!',
        id: trainerId,
      });
      // Clear status after 3s
      setTimeout(() => setBookingStatus({ type: '', message: '', id: null }), 4000);
    } else {
      setBookingStatus({
        type: 'error',
        message: result.message || 'Failed to book trainer.',
        id: trainerId,
      });
    }
  };

  return (
    <div className="trainers-page">
      {/* Header */}
      <section className="trainers-header">
        <div className="container text-center animate-fade-in">
          <span className="section-subtitle">THE ELITE TEAM</span>
          <h1>MEET YOUR TRAINERS</h1>
          <p className="section-desc">
            Work 1-on-1 with certified athletes and physical performance coaches dedicated to refining your form and crushing your plateaus.
          </p>
        </div>
      </section>

      {/* Trainers Grid */}
      <section className="trainers-grid-section">
        <div className="container">
          {loadingTrainers ? (
            <div className="text-center loading-spinner-container">
              <div className="loading-spinner"></div>
              <p>Loading coach profiles...</p>
            </div>
          ) : (
            <div className="grid-2">
              {trainers.map((trainer) => {
                const isAssigned = user && user.assignedTrainer?._id === trainer._id;
                const isThisLoading = bookingStatus.id === trainer._id;

                return (
                  <div key={trainer._id} className="glass-card trainer-card glow-card-orange">
                    <div className="trainer-image-side">
                      <img src={trainer.image} alt={trainer.name} className="trainer-img" />
                      <div className="trainer-experience-badge">
                        <span>{trainer.experience} Yrs Exp</span>
                      </div>
                    </div>
                    
                    <div className="trainer-info-side">
                      <div className="trainer-card-header">
                        <div>
                          <span className="trainer-specialization">{trainer.specialization}</span>
                          <h2 className="trainer-name">{trainer.name}</h2>
                        </div>
                        <div className="trainer-rating">
                          <Star size={16} fill="var(--accent-primary)" stroke="var(--accent-primary)" />
                          <span>{trainer.rating}</span>
                        </div>
                      </div>
                      
                      <p className="trainer-bio">{trainer.bio}</p>
                      
                      <div className="trainer-socials">
                        {trainer.socialLinks?.instagram && (
                          <span className="social-tag">{trainer.socialLinks.instagram}</span>
                        )}
                      </div>

                      {/* Action Button */}
                      <div className="trainer-booking-area">
                        {isAssigned ? (
                          <div className="assigned-status-banner">
                            <Check size={18} />
                            <span>Your Active Coach</span>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleBooking(trainer._id)}
                            disabled={isThisLoading && bookingStatus.type === 'loading'}
                            className={`btn w-full ${token ? 'btn-outline-orange' : 'btn-secondary'}`}
                          >
                            <Calendar size={18} />
                            <span>
                              {token ? (isThisLoading && bookingStatus.type === 'loading' ? 'Processing...' : 'Book Coach') : 'Login to Book'}
                            </span>
                          </button>
                        )}

                        {isThisLoading && bookingStatus.type === 'success' && (
                          <div className="booking-alert success-alert animate-fade-in">
                            <Check size={16} />
                            <span>{bookingStatus.message}</span>
                          </div>
                        )}

                        {isThisLoading && bookingStatus.type === 'error' && (
                          <div className="booking-alert error-alert animate-fade-in">
                            <AlertCircle size={16} />
                            <span>{bookingStatus.message}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Trainers;
