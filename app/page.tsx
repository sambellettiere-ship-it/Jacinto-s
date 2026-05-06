import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookingForm from '@/components/BookingForm';
import FadeIn from '@/components/FadeIn';
import { CheckCircle2, Scissors, Sprout, Shovel, Leaf, Star, Quote, PhoneCall } from 'lucide-react';

const services = [
  { id: 1, title: 'Lawn Mowing', description: 'Precision cutting for a perfectly manicured lawn every time.', icon: Scissors },
  { id: 2, title: 'Edging & Trimming', description: 'Clean, crisp borders along driveways, walkways, and garden beds.', icon: Sprout },
  { id: 3, title: 'Yard Cleanup', description: 'Seasonal cleanups, leaf removal, and debris hauling.', icon: Leaf },
  { id: 4, title: 'General Landscaping', description: 'Mulch installation, planting, and minor landscaping projects.', icon: Shovel },
];

const galleryImages = [
  '/jac1.jpg',
  '/jac2.jpg',
  '/jac3.jpg',
  '/jac4.jpg',
];

const testimonials = [
  { name: 'Sarah M.', location: 'Champaign, IL', text: 'Jacinto and his team are absolutely fantastic! They transformed our overgrown yard into a beautiful space. Highly reliable and great attention to detail.' },
  { name: 'David T.', location: 'Urbana, IL', text: 'We have been using Jacinto\'s Lawn Fresh Cuts for over a year now. Always on time, polite, and they leave the yard looking immaculate. Best service in town.' },
  { name: 'Jessica R.', location: 'Champaign, IL', text: 'The booking makes it so easy. They showed up exactly when scheduled and did a phenomenal job edging and mulching our flower beds.' },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <Image
            src="/jachero.jpg"
            alt="Beautifully manicured lawn"
            fill
            priority
            className="object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-slate-900/65 md:bg-slate-900/50 mix-blend-multiply"></div>
          {/* Gradient overlay for better text legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#3A5A40]/40 text-[#DCE3DD] border border-[#8DA18E]/30 backdrop-blur-sm mb-6 mt-8">
              <Star className="w-4 h-4 fill-[#DCE3DD] text-[#DCE3DD]" />
              <span className="text-sm font-bold tracking-widest uppercase">Top Rated in Champaign-Urbana</span>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white tracking-tight italic leading-tight mb-6 max-w-4xl">
              Expert Lawn Care & <br className="hidden md:block"/>
              <span className="text-[#8DA18E] not-italic">General Services</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
              Professional, reliable, and detail-oriented lawn maintenance for residential and commercial properties. We keep your outdoors looking fresh.
            </p>
          </FadeIn>

          <FadeIn delay={0.3} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <a href="#booking" className="px-8 py-4 rounded-xl bg-[#3A5A40] hover:bg-[#2A4530] text-white font-bold text-lg transition-all shadow-md w-full sm:w-auto">
              Book Service Online
            </a>
            <a href="#services" className="px-8 py-4 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-bold text-lg transition-all border border-white/20 w-full sm:w-auto">
              Explore Services
            </a>
          </FadeIn>
        </div>
      </section>

      {/* Value Props / Info Strip */}
      <section className="bg-[#3A5A40] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-white font-medium">
            <div className="flex items-center gap-4 justify-center md:justify-start">
              <CheckCircle2 className="w-8 h-8 text-[#DCE3DD] opacity-80" />
              <div>
                <h4 className="font-bold text-lg uppercase tracking-tight">Locally Owned</h4>
                <p className="text-[#DCE3DD] text-sm">Serving Champaign-Urbana</p>
              </div>
            </div>
            <div className="flex items-center gap-4 justify-center md:justify-start">
              <CheckCircle2 className="w-8 h-8 text-[#DCE3DD] opacity-80" />
              <div>
                <h4 className="font-bold text-lg uppercase tracking-tight">Satisfaction Guaranteed</h4>
                <p className="text-[#DCE3DD] text-sm">We don't leave until it's right</p>
              </div>
            </div>
            <div className="flex items-center gap-4 justify-center md:justify-start">
              <CheckCircle2 className="w-8 h-8 text-[#DCE3DD] opacity-80" />
              <div>
                <h4 className="font-bold text-lg uppercase tracking-tight">Open Monday - Saturday</h4>
                <p className="text-[#DCE3DD] text-sm">7:00 AM - 5:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-[#FAF9F6] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <FadeIn>
              <h2 className="text-3xl md:text-4xl font-bold text-[#3A5A40] mb-4 uppercase tracking-tight">Our Services</h2>
              <p className="text-[#2D3436]/80 text-lg font-medium">Comprehensive lawn care and maintenance tailored to your property's needs.</p>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, idx) => (
              <FadeIn key={service.id} delay={idx * 0.1} className="bg-white rounded-2xl p-6 border border-[#E5E7EB] hover:shadow-sm transition-all group">
                <div className="w-12 h-12 bg-[#3A5A40] rounded-xl flex items-center justify-center mb-6 text-white">
                  <service.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#3A5A40] mb-3 uppercase tracking-tight">{service.title}</h3>
                <p className="text-[#2D3436]/80 leading-relaxed text-sm font-medium">{service.description}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-[#F3F4F1] border-y border-[#E5E7EB] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <FadeIn className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold text-[#3A5A40] mb-4 uppercase tracking-tight">Showcase Gallery</h2>
              <p className="text-[#2D3436]/80 font-medium text-lg">Take a look at some of the lawns we've transformed recently across the C-U area.</p>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            {galleryImages.map((src, idx) => (
              <FadeIn key={idx} delay={idx * 0.1}>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden group border border-[#CAD4CB]">
                  <Image
                    src={src}
                    alt={`Lawn care example ${idx + 1}`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-[#FAF9F6] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#3A5A40] mb-4 uppercase tracking-tight">Happy Customers</h2>
            <p className="text-[#2D3436]/80 text-lg font-medium">Don't just take our word for it. Hear what our community has to say.</p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <FadeIn key={idx} delay={idx * 0.1} className="bg-[#3A5A40] text-white rounded-2xl p-6 relative overflow-hidden">
                <span className="absolute top-2 right-6 text-6xl font-serif opacity-20 text-white">"</span>
                <div className="flex gap-1 mb-4 text-white">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-white/90 leading-relaxed mb-6 italic relative z-10 text-sm">"{testimonial.text}"</p>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-white/20"></div>
                  <div>
                    <h4 className="font-bold text-white text-xs uppercase tracking-widest">{testimonial.name}</h4>
                    <p className="text-[10px] text-white/70 uppercase tracking-widest">{testimonial.location}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Booking & Contact Section */}
      <section id="booking" className="py-24 bg-white relative overflow-hidden scroll-mt-20 border-t border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <h2 className="text-3xl md:text-5xl font-bold text-[#3A5A40] mb-6 tracking-tight uppercase">Ready for a <br/><span className="text-[#8DA18E]">Fresh Cut?</span></h2>
              <p className="text-[#2D3436]/80 text-lg mb-10 leading-relaxed max-w-lg font-medium">
                Schedule your service online today, or give us a call if you have specific questions about your landscaping needs. We're here to help!
              </p>

              <div className="space-y-6">
                <div className="flex items-center gap-4 bg-[#F3F4F1] p-4 rounded-xl border border-[#E5E7EB]">
                  <div className="w-12 h-12 bg-[#8DA18E] rounded-lg flex items-center justify-center text-white shrink-0">
                    <PhoneCall className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[#2D3436]/80 text-xs font-bold uppercase tracking-widest">Call us directly</p>
                    <a href="tel:2179749302" className="text-2xl font-bold text-[#3A5A40] hover:text-[#8DA18E] transition-colors">(217) 974-9302</a>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.2} className="w-full max-w-xl lg:ml-auto">
              <BookingForm />
            </FadeIn>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
