import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Calendar, AlertCircle } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import './Pricing.css';

const Pricing = () => {
  const [isYearly, setIsYearly] = useState(false);
  const [subscribeStatus, setSubscribeStatus] = useState({ type: '', message: '', planName: '' });
  
  const { user, token, subscribePlan } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubscribe = async (planName, price) => {
    if (!token) {
      navigate('/login');
      return;
    }

    setSubscribeStatus({ type: 'loading', message: 'Setting up membership...', planName });

    const billingPeriod = isYearly ? 'Yearly' : 'Monthly';
    const finalPrice = isYearly ? Math.round(price * 12 * 0.8) : price; // 20% yearly discount

    const result = await subscribePlan(planName, finalPrice, billingPeriod);
    if (result.success) {
      setSubscribeStatus({
        type: 'success',
        message: `Welcome aboard! Subscribed to ${planName} successfully.`,
        planName,
      });
      setTimeout(() => setSubscribeStatus({ type: '', message: '', planName: '' }), 4000);
    } else {
      setSubscribeStatus({
        type: 'error',
        message: result.message || 'Subscription failed.',
        planName,
      });
    }
  };

  const plans = [
    {
      name: 'Basic',
      monthlyPrice: 999,
      features: [
        'Access to iron weightlifting rooms',
        'Standard lockers and shower access',
        '1 complimentary trainer fitness assessment',
        'Access during standard hours (8 AM - 8 PM)',
      ],
      tagline: 'Perfect for casual lifting sessions.',
      popular: false,
    },
    {
      name: 'Pro',
      monthlyPrice: 2499,
      features: [
        '24/7 unlimited access to all gym floors',
        'All group fitness & CrossFit classes included',
        '2 monthly guest entry passes',
        'Custom workout blueprint program',
        'Free shaker bottle & iron sticker set',
      ],
      tagline: 'Our most popular choice for regular builders.',
      popular: true,
    },
    {
      name: 'Elite',
      monthlyPrice: 4999,
      features: [
        'All Pro tier benefits included',
        '1-on-1 personal coach booking credentials',
        'Tailored nutrition blueprints & meal logs',
        'Access to steam bath & premium recovery lounge',
        'Free post-workout protein shake daily',
        'Monthly 3D Body Scanning & biometric reports',
      ],
      tagline: 'The ultimate path to championship shape.',
      popular: false,
    },
  ];

  return (
    <div className="pricing-page">
      {/* Header */}
      <section className="pricing-header">
        <div className="container text-center animate-fade-in">
          <span className="section-subtitle">FLEXIBLE MEMBERSHIP PLANS</span>
          <h1>CHOOSE YOUR MEMBERSHIP</h1>
          <p className="section-desc">
            Unlock your maximum physical capabilities. Choose the plan that aligns with your lifestyle and budget. No hidden signup fees.
          </p>

          {/* Monthly / Yearly Toggle Switch */}
          <div className="toggle-container">
            <span className={`toggle-label ${!isYearly ? 'active' : ''}`}>Monthly</span>
            <button 
              className={`toggle-switch-btn ${isYearly ? 'yearly' : 'monthly'}`}
              onClick={() => setIsYearly(!isYearly)}
              aria-label="Billing cycle toggle"
            >
              <span className="toggle-slider"></span>
            </button>
            <span className={`toggle-label ${isYearly ? 'active' : ''}`}>
              Yearly <span className="discount-tag">Save 20%</span>
            </span>
          </div>
        </div>
      </section>

      {/* Plans cards container */}
      <section className="plans-section">
        <div className="container grid-3">
          {plans.map((plan) => {
            const isCurrentPlan = user && user.membership?.planName === plan.name && user.membership?.status === 'active';
            const price = isYearly ? Math.round(plan.monthlyPrice * 0.8) : plan.monthlyPrice;
            const isThisLoading = subscribeStatus.planName === plan.name;

            return (
              <div 
                key={plan.name} 
                className={`glass-card plan-card ${plan.popular ? 'popular-card' : ''} glow-card-orange`}
              >
                {plan.popular && <span className="popular-tag">Most Popular</span>}
                <div className="plan-card-header">
                  <h3 className="plan-name-title">{plan.name}</h3>
                  <p className="plan-tagline">{plan.tagline}</p>
                  <div className="plan-price-block">
                    <span className="dollar-sign">₹</span>
                    <span className="price-number text-gradient">{price}</span>
                    <span className="billing-frequency">/{isYearly ? 'mo' : 'mo'}</span>
                  </div>
                  {isYearly && <span className="billed-yearly-info">Billed yearly at ₹{price * 12}/yr</span>}
                </div>

                <div className="plan-features">
                  <ul>
                    {plan.features.map((feature, idx) => (
                      <li key={idx}>
                        <Check className="feature-check-icon" size={16} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="plan-action-area">
                  {isCurrentPlan ? (
                    <div className="current-plan-banner">
                      <span>Active Subscription</span>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleSubscribe(plan.name, plan.monthlyPrice)}
                      disabled={isThisLoading && subscribeStatus.type === 'loading'}
                      className={`btn w-full ${plan.popular ? 'btn-primary' : 'btn-outline-orange'}`}
                    >
                      <Calendar size={18} />
                      <span>
                        {token ? (isThisLoading && subscribeStatus.type === 'loading' ? 'Processing...' : 'Subscribe Now') : 'Join Today'}
                      </span>
                    </button>
                  )}

                  {isThisLoading && subscribeStatus.type === 'success' && (
                    <div className="booking-alert success-alert mt-3 animate-fade-in">
                      <Check size={16} />
                      <span>{subscribeStatus.message}</span>
                    </div>
                  )}

                  {isThisLoading && subscribeStatus.type === 'error' && (
                    <div className="booking-alert error-alert mt-3 animate-fade-in">
                      <AlertCircle size={16} />
                      <span>{subscribeStatus.message}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Pricing;
