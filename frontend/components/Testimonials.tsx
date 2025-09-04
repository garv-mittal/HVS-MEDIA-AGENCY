import React from 'react';

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            What Our <span className="text-cyan-400">Partners Say</span>
          </h2>
        </div>
        <div className="text-center">
          <p className="text-gray-400 text-xl italic max-w-3xl mx-auto">
            Working hard to gain our first testimonials. Your institute's success story could be the next one we feature!
          </p>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
