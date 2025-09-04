
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            About <span className="text-cyan-400">HVS Media</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Founded by Harsh Vardhan Sharma, we are passionate about empowering educational institutes through strategic digital marketing.
          </p>
        </div>
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/3">
            <img
              src="https://picsum.photos/seed/founder/400/400"
              alt="Harsh Vardhan Sharma, Founder"
              className="rounded-full shadow-lg border-4 border-cyan-500 mx-auto"
            />
          </div>
          <div className="md:w-2/3">
            <h3 className="text-2xl font-semibold text-white mb-4">Our Mission & Vision</h3>
            <p className="text-gray-300 mb-4 leading-relaxed">
              In today's digital landscape, a strong online presence is not just an advantage—it's a necessity for educational institutions. HVS Media Agency was founded with a single mission: to provide institutes with a comprehensive, data-driven digital marketing solution that drives enrollment and enhances brand reputation.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Led by Harsh Vardhan Sharma, our team of experts understands the unique challenges and opportunities within the education sector. We don't just offer services; we build partnerships. Our vision is to become the most trusted digital growth partner for institutes, helping them connect with the next generation of students and thrive in an increasingly competitive world.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
