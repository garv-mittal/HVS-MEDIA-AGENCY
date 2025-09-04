
import React from 'react';

interface TestimonialCardProps {
  quote: string;
  name: string;
  title: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ quote, name, title }) => {
  return (
    <div className="bg-gray-800 p-8 rounded-lg shadow-lg flex flex-col h-full">
      <div className="flex-grow">
        <p className="text-gray-300 italic mb-6">"{quote}"</p>
      </div>
      <div>
        <p className="text-white font-bold">{name}</p>
        <p className="text-cyan-400 text-sm">{title}</p>
      </div>
    </div>
  );
};

export default TestimonialCard;
