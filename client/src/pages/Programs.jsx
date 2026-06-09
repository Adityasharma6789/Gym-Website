import React, { useState } from 'react';
import { Dumbbell, Activity, Compass, Flame, Award, X } from 'lucide-react';
import './Programs.css';

// Import images
import strengthImg from '../assets/strength_program.png';
import crossfitImg from '../assets/crossfit_program.png';
import yogaImg from '../assets/yoga_program.png';
import boxingImg from '../assets/boxing_program.png';
import hiitImg from '../assets/hiit_program.png';
import powerliftingImg from '../assets/powerlifting_program.png';

const Programs = () => {
  const [activeModal, setActiveModal] = useState(null);

  const programsList = [
    {
      id: 'strength',
      title: 'Strength & Hypertrophy',
      icon: <Dumbbell size={24} />,
      image: strengthImg,
      shortDesc: 'Build raw power and pack on solid muscle with standard barbell lifting and hypertrophy structures.',
      longDesc: 'Our Strength and Hypertrophy program focuses on fundamental compound lifts (Squat, Bench Press, Deadlift, Overhead Press) combined with targeted accessory movements to maximize muscle growth. Under our professional coach guidance, you will learn proper lifting mechanics, periodization methods, and autoregulation techniques.',
      duration: '60-75 mins',
      intensity: 'High',
      schedule: 'Mon / Wed / Fri - 6:00 PM',
    },
    {
      id: 'crossfit',
      title: 'Functional CrossFit',
      icon: <Activity size={24} />,
      image: crossfitImg,
      shortDesc: 'High-intensity, varied movements combining weightlifting, gymnastics, and aerobic conditioning.',
      longDesc: 'CrossFit is designed to prepare you for any physical challenge. Each Workout of the Day (WOD) blends cardiovascular exercises, gymnastics, and Olympic weightlifting. It is scaling-friendly for beginners while remaining highly challenging for elite athletes looking to test their limits.',
      duration: '60 mins',
      intensity: 'Very High',
      schedule: 'Tue / Thu / Sat - 7:00 AM',
    },
    {
      id: 'yoga',
      title: 'Ashtanga Yoga & Mobility',
      icon: <Compass size={24} />,
      image: yogaImg,
      shortDesc: 'Improve flexibility, correct posture, reduce injury risks, and master breathing techniques.',
      longDesc: 'A perfect balance to heavy iron lifting. This program combines dynamic stretching, static poses, core control, and breathwork. It helps lower cortisol levels, improve joint health, increase your active range of motion, and accelerate post-workout recovery.',
      duration: '50 mins',
      intensity: 'Low to Medium',
      schedule: 'Mon / Wed / Thu - 8:00 AM',
    },
    {
      id: 'boxing',
      title: 'Boxing & Heavy Bag',
      icon: <Flame size={24} />,
      image: boxingImg,
      shortDesc: 'Cardiovascular endurance, core power, and fat burn via glove drills and heavy bag combinations.',
      longDesc: 'Learn the sweet science of boxing while building extreme aerobic stamina. This class combines shadow boxing, heavy-bag intervals, mitt drills, and core conditioning. Excellent for boosting coordination, agility, and burning over 800 calories per session.',
      duration: '60 mins',
      intensity: 'High',
      schedule: 'Tue / Thu - 6:30 PM',
    },
    {
      id: 'hiit',
      title: 'HIIT Circuits',
      icon: <Flame size={24} />,
      image: hiitImg,
      shortDesc: 'Fast-paced, full-body circuits designed to maximize calorie burn and metabolic rate.',
      longDesc: 'High-Intensity Interval Training uses brief, explosive bursts of work followed by short recovery windows. Utilizing kettlebells, battle ropes, slam balls, and assault bikes, this circuit-style training is engineered to trigger the afterburn effect, melting fat for hours post-workout.',
      duration: '45 mins',
      intensity: 'Very High',
      schedule: 'Mon / Fri - 7:00 AM',
    },
    {
      id: 'powerlifting',
      title: 'Powerlifting Club',
      icon: <Award size={24} />,
      image: powerliftingImg,
      shortDesc: 'Focused preparation for competitive lifting or maximizing squat, bench, and deadlift numbers.',
      longDesc: 'A dedicated group class for lifters aiming to push their 1-Rep Max to the absolute ceiling. Learn advanced techniques, setup styles, bench arch methods, and competition rules. Equipped with specialized competition racks, bars, and calibrated steel plates.',
      duration: '90 mins',
      intensity: 'Extreme',
      schedule: 'Sat - 10:00 AM',
    },
  ];

  return (
    <div className="programs-page">
      {/* Header */}
      <section className="programs-header">
        <div className="container text-center animate-fade-in">
          <span className="section-subtitle">OUR SPECIALIZATIONS</span>
          <h1>WORKOUT PROGRAMS</h1>
          <p className="section-desc">
            We offer specialized group classes and training modules tailored to different fitness goals, experience levels, and schedules.
          </p>
        </div>
      </section>

      {/* Grid List */}
      <section className="programs-grid-section">
        <div className="container grid-3">
          {programsList.map((program) => (
            <div key={program.id} className="glass-card program-card glow-card-orange">
              <div className="program-card-image-wrapper">
                <img src={program.image} alt={program.title} className="program-card-image" />
                <div className="program-icon-badge">
                  {program.icon}
                </div>
              </div>
              <div className="program-card-content">
                <h3 className="program-card-title">{program.title}</h3>
                <p className="program-card-desc">{program.shortDesc}</p>
                <div className="program-card-footer">
                  <button 
                    onClick={() => setActiveModal(program)}
                    className="btn btn-outline-orange btn-sm w-full"
                  >
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Detail Modal */}
      {activeModal && (
        <div className="modal-overlay" onClick={() => setActiveModal(null)}>
          <div className="modal-content glass-card animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setActiveModal(null)}>
              <X size={24} />
            </button>
            <div className="modal-body">
              <div className="modal-image-wrapper">
                <img src={activeModal.image} alt={activeModal.title} className="modal-header-image" />
                <div className="modal-icon-badge">
                  {activeModal.icon}
                </div>
              </div>
              
              <div className="modal-main-content">
                <h2>{activeModal.title}</h2>
                <p className="modal-desc">{activeModal.longDesc}</p>
                
                <div className="modal-details">
                  <div className="detail-item">
                    <strong>Duration:</strong> <span>{activeModal.duration}</span>
                  </div>
                  <div className="detail-item">
                    <strong>Intensity Level:</strong> <span className={`intensity-badge ${activeModal.intensity.toLowerCase().replace(' ', '-')}`}>{activeModal.intensity}</span>
                  </div>
                  <div className="detail-item">
                    <strong>Schedule:</strong> <span>{activeModal.schedule}</span>
                  </div>
                </div>
                <button onClick={() => setActiveModal(null)} className="btn btn-primary w-full">Got It</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Programs;
