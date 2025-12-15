export const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Mike Crichton",
      location: "Japan",
      avatar: "https://c.animaapp.com/mj5etay1hpgcov/assets/avatar-1.png",
      text: "Amazing value for money! The connection was flawless throughout my trip to Tokyo and Kyoto.",
      rating: 5
    },
    {
      name: "Sarah Lily",
      location: "Europe",
      avatar: "https://c.animaapp.com/mj5etay1hpgcov/assets/avatar-2.png",
      text: "Finally, unlimited data that actually works! RoamFree has been a game-changer for my travels.",
      rating: 5
    },
    {
      name: "Emily Andrew",
      location: "Thailand",
      avatar: "https://c.animaapp.com/mj5etay1hpgcov/assets/avatar-3.png",
      text: "The signal strength and internet speed are unbeatable. Installation was super easy too!",
      rating: 5
    },
    {
      name: "David Channy",
      location: "USA",
      avatar: "https://c.animaapp.com/mj5etay1hpgcov/assets/avatar-4.png",
      text: "I love the flexibility with their eSIM packages. The 30-day plan is perfect for long vacations!",
      rating: 5
    },
    {
      name: "Jessica Lee",
      location: "Singapore",
      avatar: "https://c.animaapp.com/mj5etay1hpgcov/assets/avatar-5.png",
      text: "Impressed by the customer service, they got back to me right away with solutions. Great experience!",
      rating: 5
    },
    {
      name: "Laura Li",
      location: "Australia",
      avatar: "https://c.animaapp.com/mj5etay1hpgcov/assets/avatar-6.png",
      text: "Using RoamFree for a month-long journey was the best decision. Great coverage and speed!",
      rating: 5
    }
  ];

  return (
    <section className="relative mt-24 md:mt-32 px-4 md:px-6 py-20 md:py-28 bg-white">
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 text-amber-700 font-semibold text-sm mb-6">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span>4.8/5 Rating</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Loved by Travelers
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600">
              Around the World
            </span>
          </h2>

          <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-12">
            Join 50,000+ happy travelers who trust RoamFree for seamless connectivity
          </p>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 md:gap-12">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-slate-900 mb-2">50K+</div>
              <div className="text-sm text-slate-600">Happy Travelers</div>
            </div>
            <div className="w-px bg-slate-200"></div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-amber-600 mb-2">4.8★</div>
              <div className="text-sm text-slate-600">Average Rating</div>
            </div>
            <div className="w-px bg-slate-200"></div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-slate-900 mb-2">150+</div>
              <div className="text-sm text-slate-600">Countries</div>
            </div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-slate-200 hover:border-amber-200 hover:-translate-y-1"
            >
              {/* Quote Icon */}
              <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-amber-200 transition-colors">
                <svg className="w-5 h-5 text-amber-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Review Text */}
              <p className="text-slate-700 leading-relaxed mb-6">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full ring-2 ring-slate-100"
                />
                <div>
                  <div className="font-semibold text-slate-900">{testimonial.name}</div>
                  <div className="text-sm text-slate-500 flex items-center gap-1">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {testimonial.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
