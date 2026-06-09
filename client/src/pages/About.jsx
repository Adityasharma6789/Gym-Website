import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Heart, Zap, ArrowRight } from 'lucide-react';
import ironTempleImg from '../assets/iron_temple.jpg';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      {/* Page Header */}
      <section className="about-header">
        <div className="container text-center animate-fade-in">
          <span className="section-subtitle">OUR LEGACY</span>
          <h1>WHO WE ARE</h1>
          <p className="section-desc">
            For over a decade, we have been providing a raw, high-energy environment for builders, lifters, and athletes to craft their ultimate selves.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="story-section">
        <div className="container grid-2 align-center">
          <div className="story-image-container">
            {/* Visual element representing gym design */}
            <div className="story-image-outline">
              <div className="story-image-bg" style={{ padding: 0, overflow: 'hidden' }}>
                <img 
                  src={ironTempleImg} 
                  alt="Iron Temple Gym" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
              </div>
            </div>
          </div>
          <div className="story-text-side">
            <span className="section-subtitle">THE PILGRIMAGE</span>
            <h2>OUR STORY</h2>
            <p>
              Iron Temple started as a small, garage-based weightlifting club in Jaipur city with a singular mission: to strip away the commercial gym fluff and bring back the raw dedication of old-school gym culture. 
            </p>
            <p>
              We believed that a gym should not be a social club, but a sanctuary—a temple of self-improvement. We invested in premium bars, heavy-duty cages, and elite platforms. Today, we have evolved into a premier full-service fitness arena without losing our hardcore heart.
            </p>
            <div className="story-values">
              <div className="value-item">
                <Zap size={22} className="value-item-icon" />
                <div>
                  <h4>Relentless Drive</h4>
                  <p>We push past boundaries and encourage our members to test their mental and physical resilience.</p>
                </div>
              </div>
              <div className="value-item">
                <Heart size={22} className="value-item-icon" />
                <div>
                  <h4>Welcoming Community</h4>
                  <p>No matter your current fitness level, if you show up with dedication, you are part of the family.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-subtitle">SUCCESS STORIES</span>
            <h2>REVIEWS FROM THE TEMPLE</h2>
            <p className="section-desc">
              Listen to the testimonies of the dedicated athletes who transformed their bodies and minds under our roof.
            </p>
          </div>

          <div className="grid-3">
            <div className="glass-card testimonial-card">
              <span className="quote-mark">“</span>
              <p className="testimonial-text">
                "Finding Iron Temple changed everything. The atmosphere is electric, the trainers are incredibly knowledgeable, and there is zero commercial fluff. I dropped 15kg of fat and built serious strength."
              </p>
              <div className="testimonial-user">
                <div className="user-avatar-gradient">A</div>
                <div>
                  <h4>Aarav Mehta</h4>
                  <span>Member for 2 Years</span>
                </div>
              </div>
            </div>

            <div className="glass-card testimonial-card">
              <span className="quote-mark">“</span>
              <p className="testimonial-text">
                "The best gym environment I have ever experienced. Everyone is here to put in real work. Booking Anjali as my yoga mentor helped me correct posture issues from heavy powerlifting."
              </p>
              <div className="testimonial-user">
                <div className="user-avatar-gradient">M</div>
                <div>
                  <h4>Manpreet Kaur</h4>
                  <span>Member for 1 Year</span>
                </div>
              </div>
            </div>

            <div className="glass-card testimonial-card">
              <span className="quote-mark">“</span>
              <p className="testimonial-text">
                "No line-ups for racks, calibrated competition plates, and a community that actually cheers you on when you attempt a PR. This place is an absolute goldmine for strength athletes."
              </p>
              <div className="testimonial-user">
                <div className="user-avatar-gradient">K</div>
                <div>
                  <h4>Karan Malhotra</h4>
                  <span>Member for 3 Years</span>
                </div>
              </div>
            </div>
          </div>

          <div className="about-cta-container text-center">
            <h3>Ready to Write Your Story?</h3>
            <Link to="/pricing" className="btn btn-primary">
              Choose Your Plan <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
