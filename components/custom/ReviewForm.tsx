'use client';

import React, { useState } from 'react';
import { Star, Send, User } from 'lucide-react';

interface ReviewFormProps {
  onSubmit?: (review: { name: string; rating: number; message: string }) => void;
  className?: string;
}

const ReviewForm: React.FC<ReviewFormProps> = ({ onSubmit, className = '' }) => {
  const [name, setName] = useState('');
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isAnonymous, setIsAnonymous] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (rating === 0) {
      alert('Please select a rating');
      return;
    }
    
    if (!message.trim()) {
      alert('Please write a review');
      return;
    }

    setIsSubmitting(true);

    const reviewData = {
      name: isAnonymous ? 'Anonymous' : name || 'Anonymous',
      rating,
      message: message.trim(),
    };

    if (onSubmit) {
      onSubmit(reviewData);
    } else {
      console.log('Review submitted:', reviewData);
    }

    // Reset form
    setTimeout(() => {
      setName('');
      setRating(0);
      setMessage('');
      setIsAnonymous(false);
      setIsSubmitting(false);
      alert('Thank you for your review! 💜');
    }, 1000);
  };

  return (
    <div className={`bg-white rounded-3xl shadow-xl p-8 max-w-3xl mx-auto ${className}`}>
      {/* Header */}
      <div className="text-center mb-8">
        <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
          Share Your Experience
        </h3>
        <p className="text-gray-600 text-sm">
          Your feedback helps others take the first step towards healing
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name Input */}
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
            Your Name {isAnonymous && <span className="text-gray-400">(Anonymous)</span>}
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={isAnonymous}
              placeholder={isAnonymous ? "Your review will be anonymous" : "Enter your name"}
              className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors disabled:bg-gray-50 disabled:text-gray-400"
            />
          </div>
          <label className="flex items-center gap-2 mt-2 cursor-pointer">
            <input
              type="checkbox"
              checked={isAnonymous}
              onChange={(e) => setIsAnonymous(e.target.checked)}
              className="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
            />
            <span className="text-sm text-gray-600">Post anonymously</span>
          </label>
        </div>

        {/* Star Rating */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Rate Your Experience
          </label>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoveredRating(star)}
                onMouseLeave={() => setHoveredRating(0)}
                className="transition-transform hover:scale-110 focus:outline-none"
              >
                <Star
                  className={`w-10 h-10 transition-all ${
                    star <= (hoveredRating || rating)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'fill-gray-200 text-gray-200'
                  }`}
                />
              </button>
            ))}
            {rating > 0 && (
              <span className="ml-3 text-sm font-semibold text-gray-700">
                {rating === 5 && '🌟 Excellent!'}
                {rating === 4 && '😊 Great!'}
                {rating === 3 && '👍 Good!'}
                {rating === 2 && '😐 Okay'}
                {rating === 1 && '😕 Needs Improvement'}
              </span>
            )}
          </div>
        </div>

        {/* Review Message */}
        <div>
          <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
            Your Review
          </label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share your experience... How did the session help you? What did you appreciate most?"
            rows={5}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors resize-none"
          />
          <div className="flex justify-between items-center mt-2">
            <span className="text-xs text-gray-500">
              {message.length}/500 characters
            </span>
            {message.length >= 20 && (
              <span className="text-xs text-green-600 font-medium">
                ✓ Looking good!
              </span>
            )}
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting || rating === 0 || !message.trim()}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-xl font-semibold text-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98]"
        >
          {isSubmitting ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Submitting...</span>
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              <span>Submit Review</span>
            </>
          )}
        </button>

        {/* Privacy Note */}
        <p className="text-xs text-gray-500 text-center">
          By submitting, you agree that your review may be displayed publicly to help others.
        </p>
      </form>
    </div>
  );
};

export default ReviewForm;