'use client';

import { useState } from 'react';
import { CheckCircle2, Loader2, Calendar } from 'lucide-react';
import FadeIn from './FadeIn';

export default function BookingForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <FadeIn className="bg-[#E8EDE7] p-8 rounded-2xl border border-[#3A5A40]/10 flex flex-col items-center justify-center text-center min-h-[400px]">
        <div className="w-20 h-20 bg-[#DCE3DD] rounded-full flex items-center justify-center mb-6 text-[#3A5A40]">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h3 className="text-2xl font-bold text-[#3A5A40] mb-2 uppercase tracking-tight">Request Received!</h3>
        <p className="text-[#2D3436]/80 mb-8 max-w-sm font-medium">
          Thank you for choosing Jacinto's. We'll be in touch shortly to confirm your booking date and details.
        </p>
        <button
          onClick={() => setIsSuccess(false)}
          className="text-[#3A5A40] font-bold hover:text-[#2A4530] underline underline-offset-4 uppercase tracking-widest text-sm"
        >
          Submit another request
        </button>
      </FadeIn>
    );
  }

  return (
    <div className="bg-[#E8EDE7] p-8 rounded-2xl border border-[#3A5A40]/10">
      <div className="mb-8">
        <h3 className="text-2xl font-bold text-[#3A5A40] mb-2 uppercase tracking-tight">Request Service</h3>
        <p className="text-[#2D3436]/80 text-sm font-medium">Fill out the form below and we'll get back to you promptly.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label htmlFor="name" className="text-xs font-bold text-[#3A5A40] uppercase tracking-widest">Full Name</label>
            <input required type="text" id="name" className="w-full px-4 py-3 rounded-lg bg-white border-none ring-1 ring-[#3A5A40]/20 focus:ring-2 focus:ring-[#3A5A40] outline-none transition-all text-[#2D3436]" placeholder="John Doe" />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="phone" className="text-xs font-bold text-[#3A5A40] uppercase tracking-widest">Phone Number</label>
            <input required type="tel" id="phone" className="w-full px-4 py-3 rounded-lg bg-white border-none ring-1 ring-[#3A5A40]/20 focus:ring-2 focus:ring-[#3A5A40] outline-none transition-all text-[#2D3436]" placeholder="(217) 555-0123" />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="address" className="text-xs font-bold text-[#3A5A40] uppercase tracking-widest">Service Address</label>
          <input required type="text" id="address" className="w-full px-4 py-3 rounded-lg bg-white border-none ring-1 ring-[#3A5A40]/20 focus:ring-2 focus:ring-[#3A5A40] outline-none transition-all text-[#2D3436]" placeholder="123 Main St, Champaign, IL" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label htmlFor="service" className="text-xs font-bold text-[#3A5A40] uppercase tracking-widest">Service Type</label>
            <select id="service" className="w-full px-4 py-3 rounded-lg bg-white border-none ring-1 ring-[#3A5A40]/20 focus:ring-2 focus:ring-[#3A5A40] outline-none transition-all text-[#2D3436]">
              <option>Lawn Mowing & Trimming</option>
              <option>Yard Cleanup</option>
              <option>Hedge Trimming</option>
              <option>General Landscaping</option>
              <option>Other</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="date" className="text-xs font-bold text-[#3A5A40] uppercase tracking-widest">Preferred Date</label>
            <div className="relative">
              <input type="date" id="date" className="w-full px-4 py-3 rounded-lg bg-white border-none ring-1 ring-[#3A5A40]/20 focus:ring-2 focus:ring-[#3A5A40] outline-none transition-all text-[#2D3436] appearance-none" />
              <Calendar className="absolute right-4 top-3.5 w-5 h-5 text-[#8DA18E] pointer-events-none hidden sm:block" />
            </div>
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="notes" className="text-xs font-bold text-[#3A5A40] uppercase tracking-widest">Additional Notes</label>
          <textarea id="notes" rows={3} className="w-full px-4 py-3 rounded-lg bg-white border-none ring-1 ring-[#3A5A40]/20 focus:ring-2 focus:ring-[#3A5A40] outline-none transition-all text-[#2D3436]" placeholder="Any specific instructions..."></textarea>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-4 px-6 bg-[#3A5A40] hover:bg-[#2A4530] text-white font-bold rounded-lg transition-colors shadow-md disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin mr-2" />
              Sending...
            </>
          ) : (
            'Request Free Estimate'
          )}
        </button>
      </form>
    </div>
  );
}
