import React from 'react';

export const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Contact', href: '#contact' },
];

const TargetIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 15l-2 5L9 9l5-2 2 7z" /><path strokeLinecap="round" strokeLinejoin="round" d="M9.5 14.5A5.5 5.5 0 104 9a5.5 5.5 0 005.5 5.5z" /></svg>;
const MegaphoneIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.136A1.76 1.76 0 015.882 11H12.118a1.76 1.76 0 011.76 1.761l-2.147 6.136A1.76 1.76 0 019.417 19.24v-5.042M12 11V5.882m0 5.118a2.651 2.651 0 002.651 2.651h.211a2.651 2.651 0 002.651-2.651V5.882" /></svg>;
const ChartBarIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>;
const UsersIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>;
const GlobeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h10a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.707 4.293a1 1 0 010 1.414L5.414 8l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zM16.293 4.293a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 01-1.414-1.414L18.586 8l-2.293-2.293a1 1 0 010-1.414z" /></svg>;
const BrandIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M16 4v12l-4-2-4 2V4M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>;

export const SERVICES = [
  {
    icon: <TargetIcon />,
    title: 'Digital Strategy Consulting',
    description: 'We craft bespoke digital marketing strategies to elevate your institute\'s online presence and achieve your enrollment goals.',
  },
  {
    icon: <MegaphoneIcon />,
    title: 'Social Media Management',
    description: 'Engaging content creation and community management across all relevant platforms to connect with prospective students.',
  },
  {
    icon: <ChartBarIcon />,
    title: 'SEO & Content Marketing',
    description: 'Improve your search engine rankings and attract organic traffic with high-quality, relevant content that showcases your institute.',
  },
  {
    icon: <UsersIcon />,
    title: 'Lead Generation Campaigns',
    description: 'Targeted pay-per-click (PPC) and social media advertising campaigns designed to generate high-quality leads for your admissions team.',
  },
  {
    icon: <GlobeIcon />,
    title: 'Website & Landing Page Optimization',
    description: 'We design and optimize high-converting websites and landing pages that provide a seamless user experience.',
  },
  {
    icon: <BrandIcon />,
    title: 'Online Reputation Management',
    description: 'Building and protecting your institute\'s brand online to ensure a positive and trustworthy digital footprint.',
  },
];
