import React, { useState } from 'react';
import { Star, MessageSquare, ShieldCheck, PenTool, Calendar, User, Sparkles } from 'lucide-react';
import { Review } from '../types';

interface ReviewsListProps {
  reviews: Review[];
  onAddReview: (review: Omit<Review, 'id' | 'date' | 'avatar' | 'isVerifiedPurchase'>) => void;
}

export default function ReviewsList({ reviews, onAddReview }: ReviewsListProps) {
  const [authorName, setAuthorName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !comment.trim()) return;

    onAddReview({
      author: authorName,
      rating,
      comment,
    });

    // Reset Fields
    setAuthorName('');
    setRating(5);
    setComment('');
  };

  const averageRating = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1);

  return (
    <div id="reviews-list-section" className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      
      {/* Title */}
      <div className="text-center md:text-left mb-8 border-b border-stone-200 pb-5">
        <h2 className="font-sans text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
          Guest Testimonials
        </h2>
        <p className="mt-2 text-sm text-stone-500">
          See why we are rated {averageRating} ★ out of 5 by coffee connoisseurs and bistro lovers in the neighborhood.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        
        {/* LEFT PANEL: Review Summary and List (7 Columns) */}
        <div className="lg:col-span-7 text-left space-y-6">
          
          {/* Average Rating Scorecard */}
          <div className="bg-gradient-to-br from-stone-50 to-stone-100 border border-stone-200 rounded-3xl p-6 flex flex-col sm:flex-row items-center gap-6 shadow-xs">
            <div className="text-center space-y-1 sm:border-r sm:border-stone-200 sm:pr-8 shrink-0">
              <span className="block font-mono text-5xl font-extrabold text-stone-950">{averageRating}</span>
              <div className="flex justify-center gap-0.5 text-amber-500">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="h-4.5 w-4.5 fill-current" />
                ))}
              </div>
              <span className="block text-4xs uppercase tracking-widest text-stone-500 font-bold mt-1">
                {reviews.length} Verified Guests
              </span>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-bold text-stone-900 flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-amber-500" />
                Culinary Perfection Guaranteed
              </h4>
              <p className="text-xs text-stone-600 leading-relaxed">
                Every rating represents a genuine guest check-in. Our Kyoto slow cold drips and wood-fired chanterelle plates are consistently ranked top-tier.
              </p>
            </div>
          </div>

          {/* Testimonial List */}
          <div className="space-y-4">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                id={`review-card-${rev.id}`}
                className="bg-white border border-stone-200 rounded-2xl p-5 space-y-3.5 shadow-3xs hover:shadow-2xs transition-shadow"
              >
                {/* Review Header */}
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <img
                      src={rev.avatar}
                      alt={rev.author}
                      className="h-10 w-10 rounded-full object-cover bg-stone-100 border border-stone-100 shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <span className="block font-sans text-sm font-bold text-stone-900 leading-tight">
                        {rev.author}
                      </span>
                      <span className="block text-5xs font-mono text-stone-400 mt-0.5 uppercase tracking-wide">
                        {rev.date}
                      </span>
                    </div>
                  </div>

                  {/* Verification & Rating */}
                  <div className="text-right space-y-1">
                    <div className="flex justify-end gap-0.5 text-amber-500">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className={`h-3 w-3 ${s <= rev.rating ? 'fill-current' : 'text-stone-200'}`}
                        />
                      ))}
                    </div>

                    {rev.isVerifiedPurchase && (
                      <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-50 px-1.5 py-0.5 text-[9px] font-bold text-emerald-800 border border-emerald-100">
                        <ShieldCheck className="h-3 w-3 text-emerald-600" /> Verified Guest
                      </span>
                    )}
                  </div>
                </div>

                {/* Comment */}
                <p className="text-xs text-stone-600 leading-relaxed">
                  "{rev.comment}"
                </p>

              </div>
            ))}
          </div>

        </div>

        {/* RIGHT PANEL: Add Review Form (5 Columns) */}
        <div className="lg:col-span-5 bg-white border border-stone-200 rounded-3xl p-6 shadow-xs text-left">
          <h3 className="font-sans text-lg font-bold text-stone-900 mb-1 flex items-center gap-1.5">
            <PenTool className="h-4.5 w-4.5 text-rose-800" />
            Share Your Experience
          </h3>
          <p className="text-xxs text-stone-500 mb-5 leading-relaxed">
            Your reviews help our baristas and chefs refine our crafts. Let us know what you ordered and how we did!
          </p>

          <form onSubmit={handleSubmitReview} className="space-y-4">
            
            {/* Interactive Stars Picker */}
            <div className="space-y-1">
              <label className="block text-xxs font-bold uppercase tracking-wider text-stone-500">Select Rating</label>
              
              <div className="flex items-center gap-1.5 py-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoveredRating(star)}
                    onMouseLeave={() => setHoveredRating(null)}
                    className="p-1 focus:outline-none transition-transform active:scale-95 cursor-pointer"
                  >
                    <Star
                      className={`h-7 w-7 ${
                        star <= (hoveredRating !== null ? hoveredRating : rating)
                          ? 'text-amber-500 fill-current'
                          : 'text-stone-200'
                      }`}
                    />
                  </button>
                ))}
                <span className="font-mono text-xs text-stone-500 font-bold ml-2">
                  {rating === 5 ? 'Perfect!' : rating === 4 ? 'Great!' : rating === 3 ? 'Good' : rating === 2 ? 'Subpar' : 'Needs Work'}
                </span>
              </div>
            </div>

            {/* Author Name */}
            <div className="space-y-1">
              <label className="block text-xxs font-bold uppercase tracking-wider text-stone-500">Your Name</label>
              <input
                id="review-author-input"
                type="text"
                required
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="E.g., Margaret Hall"
                className="block w-full rounded-xl border border-stone-300 bg-white py-2 px-3 text-xs text-stone-900 focus:border-rose-800 focus:outline-none"
              />
            </div>

            {/* Comment Body */}
            <div className="space-y-1">
              <label className="block text-xxs font-bold uppercase tracking-wider text-stone-500">Review Message</label>
              <textarea
                id="review-comment-input"
                required
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Tell us what you ordered (e.g., Smoked Hazelnut Latte, Tagliatelle Pasta) and how was the experience..."
                rows={4}
                className="block w-full rounded-xl border border-stone-300 bg-white p-2.5 text-xs text-stone-900 placeholder-stone-400 focus:border-rose-800 focus:outline-none"
              />
            </div>

            {/* Submit Trigger */}
            <button
              id="submit-review-btn"
              type="submit"
              className="w-full rounded-xl bg-stone-900 hover:bg-stone-800 text-stone-50 py-3.5 text-xs font-bold uppercase tracking-wider shadow-md focus:outline-none cursor-pointer"
            >
              Post Testimonial
            </button>

          </form>
        </div>

      </div>

    </div>
  );
}
