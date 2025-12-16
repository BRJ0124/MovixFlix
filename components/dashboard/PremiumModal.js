'use client';
import { useState } from 'react';
import { FaTimes, FaCrown, FaCheck, FaCreditCard, FaPaypal } from 'react-icons/fa';

export default function PremiumModal({ isOpen, onClose, onSubscribe }) {
  const [selectedPlan, setSelectedPlan] = useState('monthly');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('credit_card');

  if (!isOpen) return null;

  const plans = {
    monthly: { name: 'Monthly', price: 9.99, duration: '1 month' },
    yearly: { name: 'Yearly', price: 99.99, duration: '1 year', savings: 'Save 17%' }
  };

  const features = [
    'Unlimited access to all movies and series',
    'HD and 4K quality streaming',
    'Watch on multiple devices',
    'Download for offline viewing',
    'Ad-free experience',
    'Early access to new releases'
  ];

  const handleSubscribe = () => {
    if (!selectedPaymentMethod) {
      alert('Please select a payment method');
      return;
    }
    onSubscribe(selectedPlan, plans[selectedPlan].price, selectedPaymentMethod);
  };

  const paymentMethods = [
    { id: 'credit_card', name: 'Credit Card', icon: FaCreditCard },
    { id: 'paypal', name: 'PayPal', icon: FaPaypal },
    { id: 'gcash', name: 'GCash', icon: null },
    { id: 'maya', name: 'Maya', icon: null }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/70" onClick={onClose} />
      <div className="relative bg-gray-900 rounded-2xl p-8 max-w-2xl w-full border border-gray-700">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white"
        >
          <FaTimes className="text-2xl" />
        </button>

        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-linear-to-br from-yellow-400 to-yellow-600 rounded-full mb-4">
            <FaCrown className="text-4xl text-white" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">Upgrade to Premium</h2>
          <p className="text-gray-400">Get unlimited access to all premium content</p>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8">
          {Object.entries(plans).map(([key, plan]) => (
            <button
              key={key}
              onClick={() => setSelectedPlan(key)}
              className={`p-6 rounded-lg border-2 transition-all ${
                selectedPlan === key
                  ? 'border-yellow-500 bg-yellow-500/10'
                  : 'border-gray-700 bg-gray-800 hover:border-gray-600'
              }`}
            >
              <div className="text-center">
                <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="mb-2">
                  <span className="text-3xl font-bold text-white">${plan.price}</span>
                  <span className="text-gray-400">/{plan.duration}</span>
                </div>
                {plan.savings && (
                  <span className="text-sm text-yellow-500">{plan.savings}</span>
                )}
              </div>
            </button>
          ))}
        </div>

        <div className="mb-8">
          <h3 className="text-lg font-semibold text-white mb-4">Premium Features:</h3>
          <ul className="space-y-3">
            {features.map((feature, index) => (
              <li key={index} className="flex items-center gap-3 text-gray-300">
                <FaCheck className="text-green-500 shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-8">
          <h3 className="text-lg font-semibold text-white mb-4">Payment Method:</h3>
          <div className="grid grid-cols-2 gap-3">
            {paymentMethods.map((method) => {
              const Icon = method.icon;
              return (
                <button
                  key={method.id}
                  onClick={() => setSelectedPaymentMethod(method.id)}
                  className={`p-4 rounded-lg border-2 transition-all text-left ${
                    selectedPaymentMethod === method.id
                      ? 'border-yellow-500 bg-yellow-500/10'
                      : 'border-gray-700 bg-gray-800 hover:border-gray-600'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {Icon && <Icon className="text-xl text-white" />}
                    {!Icon && (
                      <div className="w-5 h-5 rounded bg-gray-600 flex items-center justify-center">
                        <span className="text-xs font-bold text-white">
                          {method.name.charAt(0)}
                        </span>
                      </div>
                    )}
                    <span className="text-white font-semibold">{method.name}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <button
          onClick={handleSubscribe}
          className="w-full bg-linear-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white font-bold py-4 rounded-lg transition-colors"
        >
          Subscribe Now - ${plans[selectedPlan].price}/{selectedPlan === 'monthly' ? 'month' : 'year'}
        </button>
      </div>
    </div>
  );
}





