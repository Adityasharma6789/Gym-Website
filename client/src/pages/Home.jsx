import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Users, Activity, Calculator, ArrowRight, ChevronDown } from 'lucide-react';
import './Home.css';

// Import images for Gallery
import ironTempleImg from '../assets/iron_temple.jpg';
import strengthImg from '../assets/strength_program.png';
import crossfitImg from '../assets/crossfit_program.png';
import yogaImg from '../assets/yoga_program.png';
import boxingImg from '../assets/boxing_program.png';

// Import images for Values section
import valueEquipmentImg from '../assets/value_equipment.png';
import valueMentorsImg from '../assets/value_mentors.png';
import valueTrackingImg from '../assets/value_tracking.png';

const Home = () => {
  // BMI States
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [bmiCategory, setBmiCategory] = useState('');
  const [suggestion, setSuggestion] = useState('');

  // FAQ State
  const [activeFaq, setActiveFaq] = useState(null);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const calculateBMI = (e) => {
    e.preventDefault();
    if (!weight || !height) return;

    const heightInMeters = parseFloat(height) / 100;
    const bmiVal = (parseFloat(weight) / (heightInMeters * heightInMeters)).toFixed(1);
    setBmi(bmiVal);

    let category = '';
    let suggestText = '';

    if (bmiVal < 18.5) {
      category = 'Underweight';
      suggestText = 'Focus on progressive strength training, hypertrophy workouts, and maintaining a healthy caloric surplus (rich in protein and complex carbs).';
    } else if (bmiVal >= 18.5 && bmiVal < 25) {
      category = 'Healthy / Normal';
      suggestText = 'Outstanding! Keep maintaining your shape with a balanced mixture of resistance training (3-4 times a week) and cardiovascular endurance exercises.';
    } else if (bmiVal >= 25 && bmiVal < 30) {
      category = 'Overweight';
      suggestText = 'Incorporate High Intensity Interval Training (HIIT), structured resistance routines, and focus on a minor caloric deficit to drop body fat while retaining muscle.';
    } else {
      category = 'Obese';
      suggestText = 'Prioritize low-impact aerobic training (swimming, cycling, walking) combined with full-body circuit training, paired with a nutritional plan from our elite nutritionists.';
    }

    setBmiCategory(category);
    setSuggestion(suggestText);
  };

  const faqsList = [
    {
      question: "Can I freeze my membership if I travel?",
      answer: "Absolutely! You can freeze your membership for up to 30 days per year directly from your dashboard or by notifying our support staff in advance."
    },
    {
      question: "Are personal training sessions included in the plans?",
      answer: "Personal training sessions are included in our Elite Plan (1 session per week). For Pro and Basic tiers, personal training sessions can be booked separately at discounted member rates."
    },
    {
      question: "Do you have parking facilities at the Jaipur branch?",
      answer: "Yes, we provide dedicated, spacious 2-wheeler and 4-wheeler parking slots for all members, monitored 24/7 by security guards."
    },
    {
      question: "Are trainers certified performance coaches?",
      answer: "Yes, 100% of our coaches are certified by international bodies (NASM, ACE, or equivalent) and have active athletic experience in bodybuilding, powerlifting, or yoga."
    },
    {
      question: "Can I access the gym at any hour?",
      answer: "The gym is open from 5:00 AM to 10:00 PM Monday through Saturday, and 8:00 AM to 2:00 PM on Sundays. Holiday hours will be updated on our website."
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section with Glow Blobs */}
      <section className="hero-section">
        <div className="glow-blob blob-1"></div>
        <div className="glow-blob blob-2"></div>
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <span className="section-subtitle animate-stagger delay-1">WELCOME TO THE IRON TEMPLE</span>
          <h1 className="animate-stagger delay-2">UNLEASH YOUR <br /><span className="text-gradient">INNER BEAST</span></h1>
          <p className="hero-description animate-stagger delay-3">
            The ultimate arena for physical transformation. We provide elite coaching, industrial-grade equipment, and a relentless community to help you forge your dream physique.
          </p>
          <div className="hero-cta animate-stagger delay-4">
            <Link to="/register" className="btn btn-primary">
              Begin Journey <ArrowRight size={18} />
            </Link>
            <Link to="/programs" className="btn btn-secondary">
              Explore Programs
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="stats-section">
        <div className="container stats-grid">
          <div className="stat-card">
            <h2 className="text-gradient">15k+</h2>
            <p>Active Lifters</p>
          </div>
          <div className="stat-card">
            <h2 className="text-gradient">20+</h2>
            <p>Elite Trainers</p>
          </div>
          <div className="stat-card">
            <h2 className="text-gradient">40+</h2>
            <p>Gym Zones</p>
          </div>
          <div className="stat-card">
            <h2 className="text-gradient">99%</h2>
            <p>Success Stories</p>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="values-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-subtitle">WHY CHOOSE US</span>
            <h2>WE FORGE CHAMPIONS</h2>
            <p className="section-desc">
              Every detail of our facility has been optimized for heavy lifting, athletic performance, and mental clarity.
            </p>
          </div>

          <div className="grid-3">
            <div className="glass-card value-card glow-card-orange">
              <div className="value-card-image-wrapper">
                <img src={valueEquipmentImg} alt="Premium Equipment" className="value-card-image" />
                <div className="value-icon-badge">
                  <Shield size={24} />
                </div>
              </div>
              <div className="value-card-content">
                <h3 className="value-title">Premium Equipment</h3>
                <p className="value-desc">
                  From specialized power bars and calibrated steel plates to custom machines, we house only world-class athletic gear.
                </p>
              </div>
            </div>

            <div className="glass-card value-card glow-card-orange">
              <div className="value-card-image-wrapper">
                <img src={valueMentorsImg} alt="Expert Mentors" className="value-card-image" />
                <div className="value-icon-badge">
                  <Users size={24} />
                </div>
              </div>
              <div className="value-card-content">
                <h3 className="value-title">Expert Mentors</h3>
                <p className="value-desc">
                  Our trainers are certified athletes, powerlifters, and bodybuilders who practice what they preach.
                </p>
              </div>
            </div>

            <div className="glass-card value-card glow-card-orange">
              <div className="value-card-image-wrapper">
                <img src={valueTrackingImg} alt="Result Tracking" className="value-card-image" />
                <div className="value-icon-badge">
                  <Activity size={24} />
                </div>
              </div>
              <div className="value-card-content">
                <h3 className="value-title">Result Tracking</h3>
                <p className="value-desc">
                  Integrated body scanning, customized progression logs, and weekly fitness metrics to guarantee results.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transformation Stories Section */}
      <section className="transformations-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-subtitle">THE RESULTS</span>
            <h2>REAL WORKOUT TRANSFORMATIONS</h2>
            <p className="section-desc">
              Nothing speaks louder than actual results. See how our dedicated members transformed their health and physiques with our training systems.
            </p>
          </div>

          <div className="grid-3">
            <div className="glass-card transformation-card glow-card-orange">
              <div className="transformation-header">
                <h3>Rohan Sharma</h3>
                <span className="transformation-tag">Fat Loss</span>
              </div>
              <p className="transformation-quote">"The guidance here is top-notch. I followed the custom calorie guides and CrossFit routines."</p>
              <div className="transformation-stats">
                <div className="stat-pill">
                  <span className="label">Before</span>
                  <span className="value">95 kg</span>
                </div>
                <div className="stat-pill highlight-orange">
                  <span className="label">After</span>
                  <span className="value">78 kg</span>
                </div>
                <div className="stat-pill highlight-green">
                  <span className="label">Duration</span>
                  <span className="value">6 Months</span>
                </div>
              </div>
            </div>

            <div className="glass-card transformation-card glow-card-orange">
              <div className="transformation-header">
                <h3>Priya Verma</h3>
                <span className="transformation-tag">Strength & Muscle</span>
              </div>
              <p className="transformation-quote">"Iron Temple is a sanctuary. As a female lifter, I found proper coaching to hit my squat PR."</p>
              <div className="transformation-stats">
                <div className="stat-pill">
                  <span className="label">Before Squat</span>
                  <span className="value">40 kg</span>
                </div>
                <div className="stat-pill highlight-orange">
                  <span className="label">After Squat</span>
                  <span className="value">85 kg</span>
                </div>
                <div className="stat-pill highlight-green">
                  <span className="label">Duration</span>
                  <span className="value">8 Months</span>
                </div>
              </div>
            </div>

            <div className="glass-card transformation-card glow-card-orange">
              <div className="transformation-header">
                <h3>Kabir Das</h3>
                <span className="transformation-tag">Athletic Recomp</span>
              </div>
              <p className="transformation-quote">"HIIT and strength coaching helped me drop my fat percentage down to single digits."</p>
              <div className="transformation-stats">
                <div className="stat-pill">
                  <span className="label">Body Fat</span>
                  <span className="value">24%</span>
                </div>
                <div className="stat-pill highlight-orange">
                  <span className="label">Body Fat</span>
                  <span className="value">11%</span>
                </div>
                <div className="stat-pill highlight-green">
                  <span className="label">Duration</span>
                  <span className="value">5 Months</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gym Gallery Section */}
      <section className="gallery-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-subtitle">THE FACILITY</span>
            <h2>OUR TRAINING ZONES</h2>
            <p className="section-desc">
              Take a visual tour of our state-of-the-art Jaipur facilities. Optimized for athletic conditioning, powerlifting, and recovery.
            </p>
          </div>

          <div className="gallery-grid">
            <div className="gallery-item large">
              <img src={ironTempleImg} alt="Jaipur Main Training Floor" />
              <div className="gallery-overlay">
                <h4>Jaipur Main Floor</h4>
                <p>Heavy dumbbells, custom bars, and professional platforms</p>
              </div>
            </div>
            <div className="gallery-item">
              <img src={strengthImg} alt="Strength Training Zone" />
              <div className="gallery-overlay">
                <h4>Strength Zone</h4>
                <p>High-end power cages and calibrated weight plates</p>
              </div>
            </div>
            <div className="gallery-item">
              <img src={boxingImg} alt="Combat & Boxing Area" />
              <div className="gallery-overlay">
                <h4>Combat Area</h4>
                <p>Professional bags, gloves, and coaching rings</p>
              </div>
            </div>
            <div className="gallery-item">
              <img src={crossfitImg} alt="Functional Conditioning Zone" />
              <div className="gallery-overlay">
                <h4>Conditioning Arena</h4>
                <p>Kettlebells, rigs, and climbing ropes</p>
              </div>
            </div>
            <div className="gallery-item">
              <img src={yogaImg} alt="Mind & Recovery Studio" />
              <div className="gallery-overlay">
                <h4>Mind & Recovery Studio</h4>
                <p>Calm yoga rooms and stretching mats</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BMI Calculator Widget */}
      <section className="bmi-section">
        <div className="container grid-2 align-center">
          <div className="bmi-info-side">
            <span className="section-subtitle">FITNESS ASSESSMENT</span>
            <h2>CHECK YOUR BMI INDEX</h2>
            <p className="bmi-desc">
              The Body Mass Index (BMI) is a convenient calculation that estimates tissue mass (muscle, fat, and bone) based on height and weight. Use our calculator to discover your score and get immediate workout recommendations.
            </p>
            <div className="bmi-indicators">
              <div className="indicator"><span className="dot underweight"></span> Underweight (&lt; 18.5)</div>
              <div className="indicator"><span className="dot healthy"></span> Normal (18.5 - 24.9)</div>
              <div className="indicator"><span className="dot overweight"></span> Overweight (25 - 29.9)</div>
              <div className="indicator"><span className="dot obese"></span> Obese (&ge; 30)</div>
            </div>
          </div>

          <div className="glass-card bmi-calculator-card glow-card-orange">
            <div className="card-header-icon">
              <Calculator size={30} className="text-gradient" />
              <h3>Calculate BMI</h3>
            </div>
            <form onSubmit={calculateBMI} className="bmi-form">
              <div className="form-group">
                <label>Weight (kg)</label>
                <input
                  type="number"
                  placeholder="e.g. 75"
                  className="form-input"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  required
                  min="30"
                  max="250"
                />
              </div>
              <div className="form-group">
                <label>Height (cm)</label>
                <input
                  type="number"
                  placeholder="e.g. 175"
                  className="form-input"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  required
                  min="100"
                  max="250"
                />
              </div>
              <button type="submit" className="btn btn-primary w-full">Compute Score</button>
            </form>

            {bmi !== null && (
              <div className="bmi-results animate-fade-in">
                <div className="result-score">
                  <span>Your BMI:</span>
                  <span className="score-value text-gradient">{bmi}</span>
                </div>
                <div className="result-category">
                  <span>Category:</span>
                  <span className={`category-tag ${bmiCategory.toLowerCase().replace(' / ', '-')}`}>
                    {bmiCategory}
                  </span>
                </div>
                <div className="result-suggestion">
                  <strong>Recommendation:</strong> {suggestion}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions Section */}
      <section className="faq-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-subtitle">FAQ</span>
            <h2>QUESTIONS & ANSWERS</h2>
            <p className="section-desc">
              Have questions regarding gym access, plans, or trainer bookings? Find direct answers here.
            </p>
          </div>

          <div className="faq-accordion-container">
            {faqsList.map((faq, index) => (
              <div 
                key={index} 
                className={`faq-accordion-item glass-card ${activeFaq === index ? 'active' : ''}`}
                onClick={() => toggleFaq(index)}
              >
                <div className="faq-accordion-question">
                  <h3>{faq.question}</h3>
                  <ChevronDown className="faq-chevron" size={20} />
                </div>
                <div className="faq-accordion-answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
