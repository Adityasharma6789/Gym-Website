import React, { useContext, useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Calendar, User, Dumbbell, Shield, Award, Plus, Check, Trash2, TrendingUp } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import './Dashboard.css';

const Dashboard = () => {
  const { user, token, loading, updateProfile } = useContext(AuthContext);
  const navigate = useNavigate();

  // Profile Edit States
  const [fitnessGoal, setFitnessGoal] = useState('');
  const [currentWeight, setCurrentWeight] = useState('');
  const [targetWeight, setTargetWeight] = useState('');
  const [profileSuccess, setProfileSuccess] = useState(false);
  const [profileError, setProfileError] = useState('');

  // Workout Logger States
  const [workoutLog, setWorkoutLog] = useState([
    { id: 1, name: 'Barbell Deadlift', reps: '5x5', weight: '120kg', date: 'Yesterday' },
    { id: 2, name: 'Incline Bench Press', reps: '4x8', weight: '80kg', date: '2 days ago' },
  ]);
  const [newLogName, setNewLogName] = useState('');
  const [newLogReps, setNewLogReps] = useState('');
  const [newLogWeight, setNewLogWeight] = useState('');

  useEffect(() => {
    if (!loading && !token) {
      navigate('/login');
    }
  }, [token, loading, navigate]);

  useEffect(() => {
    if (user) {
      setFitnessGoal(user.fitnessGoal || '');
      setCurrentWeight(user.currentWeight || '');
      setTargetWeight(user.targetWeight || '');
    }
  }, [user]);

  if (loading || !user) {
    return (
      <div className="dashboard-loading text-center">
        <div className="loading-spinner"></div>
        <p>Loading your dashboard details...</p>
      </div>
    );
  }

  // Handle Profile Update
  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setProfileError('');
    setProfileSuccess(false);

    const result = await updateProfile({
      fitnessGoal,
      currentWeight: Number(currentWeight),
      targetWeight: Number(targetWeight),
    });

    if (result.success) {
      setProfileSuccess(true);
      setTimeout(() => setProfileSuccess(false), 3000);
    } else {
      setProfileError('Failed to update credentials');
    }
  };

  // Workout Logger CRUD
  const addWorkoutLog = (e) => {
    e.preventDefault();
    if (!newLogName || !newLogReps || !newLogWeight) return;

    const newLog = {
      id: Date.now(),
      name: newLogName,
      reps: newLogReps,
      weight: newLogWeight,
      date: 'Just now',
    };

    setWorkoutLog([newLog, ...workoutLog]);
    setNewLogName('');
    setNewLogReps('');
    setNewLogWeight('');
  };

  const deleteWorkoutLog = (id) => {
    setWorkoutLog(workoutLog.filter((log) => log.id !== id));
  };

  // Days left calculation
  const getDaysLeft = (endDateStr) => {
    if (!endDateStr) return 0;
    const end = new Date(endDateStr);
    const today = new Date();
    const diffTime = end - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };

  const daysLeft = user.membership ? getDaysLeft(user.membership.endDate) : 0;
  const progressPercent = user.membership 
    ? Math.round(((user.membership.billingPeriod === 'Monthly' ? 30 : 365) - daysLeft) / (user.membership.billingPeriod === 'Monthly' ? 30 : 365) * 100)
    : 0;

  return (
    <div className="dashboard-page">
      {/* Dashboard Top bar */}
      <section className="dashboard-header-section">
        <div className="container dashboard-header-block">
          <div>
            <span className="section-subtitle">ATHLETE DASHBOARD</span>
            <h1>WELCOME BACK, {user.name.split(' ')[0]}</h1>
            <p>Track your physical progress, membership details, and active coach bookings.</p>
          </div>
          <div className="joined-badge">
            <Award size={18} />
            <span>Member since {new Date(user.createdAt).getFullYear()}</span>
          </div>
        </div>
      </section>

      {/* Main Panels Grid */}
      <section className="dashboard-grid-section">
        <div className="container dashboard-panels-grid">
          {/* Card 1: Membership plan status */}
          <div className="glass-card dashboard-panel glow-card-orange">
            <div className="panel-header">
              <Shield size={22} className="text-gradient" />
              <h3>Membership Plan</h3>
            </div>

            {user.membership && user.membership.status === 'active' ? (
              <div className="membership-active-content">
                <div className="plan-meta-row">
                  <span className="active-badge">{user.membership.planName} PLAN</span>
                  <span className="plan-period">{user.membership.billingPeriod} Cycle</span>
                </div>
                <div className="pricing-stat">₹{user.membership.price} <span>Paid</span></div>
                
                <div className="days-left-tracker">
                  <div className="tracker-labels">
                    <span>Subscription Status</span>
                    <span>{daysLeft} days remaining</span>
                  </div>
                  <div className="progress-bar-container">
                    <div 
                      className="progress-bar-fill" 
                      style={{ width: `${Math.min(100, Math.max(10, 100 - progressPercent))}%` }}
                    ></div>
                  </div>
                </div>

                <div className="billing-dates">
                  <p><strong>Start Date:</strong> {new Date(user.membership.startDate).toLocaleDateString()}</p>
                  <p><strong>Expiry Date:</strong> {new Date(user.membership.endDate).toLocaleDateString()}</p>
                </div>
              </div>
            ) : (
              <div className="no-plan-banner">
                <p>You do not have an active membership plan yet.</p>
                <Link to="/pricing" className="btn btn-primary w-full">Choose plan</Link>
              </div>
            )}
          </div>

          {/* Card 2: Trainer Assignment */}
          <div className="glass-card dashboard-panel glow-card-orange">
            <div className="panel-header">
              <User size={22} className="text-gradient" />
              <h3>Personal Coach</h3>
            </div>

            {user.assignedTrainer ? (
              <div className="trainer-assigned-content">
                <div className="assigned-coach-profile">
                  <img 
                    src={user.assignedTrainer.image} 
                    alt={user.assignedTrainer.name} 
                    className="assigned-coach-avatar" 
                  />
                  <div>
                    <h4>{user.assignedTrainer.name}</h4>
                    <span className="coach-specialty">{user.assignedTrainer.specialization}</span>
                  </div>
                </div>
                <p className="coach-short-bio">"{user.assignedTrainer.bio.substring(0, 100)}..."</p>
                <div className="coach-booking-details">
                  <span className="social-tag">{user.assignedTrainer.socialLinks?.instagram || '@coach_insta'}</span>
                </div>
                <Link to="/trainers" className="btn btn-outline-orange w-full text-center">Change Coach</Link>
              </div>
            ) : (
              <div className="no-trainer-banner">
                <p>No personal coach booked. Elevate your training with expert guides.</p>
                <Link to="/trainers" className="btn btn-outline-orange w-full">Meet our coaches</Link>
              </div>
            )}
          </div>

          {/* Card 3: Weight Goal Updates */}
          <div className="glass-card dashboard-panel glow-card-orange">
            <div className="panel-header">
              <TrendingUp size={22} className="text-gradient" />
              <h3>Progress Tracker</h3>
            </div>

            <form onSubmit={handleProfileUpdate} className="progress-tracker-form">
              {profileSuccess && (
                <div className="booking-alert success-alert mb-2">
                  <Check size={16} />
                  <span>Goals updated successfully!</span>
                </div>
              )}
              {profileError && (
                <div className="booking-alert error-alert mb-2">
                  <span>{profileError}</span>
                </div>
              )}

              <div className="form-group">
                <label>Focus Fitness Goal</label>
                <input
                  type="text"
                  className="form-input"
                  value={fitnessGoal}
                  onChange={(e) => setFitnessGoal(e.target.value)}
                  placeholder="e.g. Hypertrophy, Lean Cut"
                />
              </div>

              <div className="grid-2-mini">
                <div className="form-group">
                  <label>Current Weight (kg)</label>
                  <input
                    type="number"
                    className="form-input"
                    value={currentWeight}
                    onChange={(e) => setCurrentWeight(e.target.value)}
                    placeholder="Weight"
                  />
                </div>
                <div className="form-group">
                  <label>Target Weight (kg)</label>
                  <input
                    type="number"
                    className="form-input"
                    value={targetWeight}
                    onChange={(e) => setTargetWeight(e.target.value)}
                    placeholder="Target"
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-primary w-full mt-2">Save Parameters</button>
            </form>
          </div>

          {/* Card 4: Workout History Logger (Highly Interactive Widget) */}
          <div className="glass-card dashboard-panel workout-log-panel glow-card-orange">
            <div className="panel-header">
              <Dumbbell size={22} className="text-gradient" />
              <h3>Workout Logger</h3>
            </div>

            {/* Quick Log Input form */}
            <form onSubmit={addWorkoutLog} className="workout-log-form">
              <div className="logger-inputs-grid">
                <input
                  type="text"
                  placeholder="Exercise"
                  className="form-input"
                  required
                  value={newLogName}
                  onChange={(e) => setNewLogName(e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Sets/Reps"
                  className="form-input"
                  required
                  value={newLogReps}
                  onChange={(e) => setNewLogReps(e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Weight"
                  className="form-input"
                  required
                  value={newLogWeight}
                  onChange={(e) => setNewLogWeight(e.target.value)}
                />
              </div>
              <button type="submit" className="btn btn-green w-full btn-log-add">
                <Plus size={16} />
                <span>Log Exercise</span>
              </button>
            </form>

            {/* Logs List Container */}
            <div className="workout-logs-list">
              {workoutLog.length === 0 ? (
                <p className="no-logs-msg">No exercises logged today.</p>
              ) : (
                workoutLog.map((log) => (
                  <div key={log.id} className="workout-log-item">
                    <div className="log-item-details">
                      <h4>{log.name}</h4>
                      <p>{log.reps} &bull; {log.weight} &bull; <span className="log-date">{log.date}</span></p>
                    </div>
                    <button 
                      onClick={() => deleteWorkoutLog(log.id)}
                      className="btn-delete-log"
                      title="Delete log"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
