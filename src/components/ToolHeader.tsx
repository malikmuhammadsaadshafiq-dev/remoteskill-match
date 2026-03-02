import React from 'react';
import Link from 'next/link';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface ToolHeaderProps {
  breadcrumbs?: BreadcrumbItem[];
}

export default function ToolHeader({ breadcrumbs = [] }: ToolHeaderProps) {
  return (
    <header className="bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <nav className="flex mb-4" aria-label="Breadcrumb">
          <ol className="flex items-center space-x-2 text-sm text-gray-500" style={{ fontFamily: 'Poppins, sans-serif' }}>
            <li>
              <Link href="/" className="hover:text-[#EA580C] transition-colors duration-200">
                Home
              </Link>
            </li>
            {breadcrumbs.map((item, index) => (
              <li key={index} className="flex items-center">
                <svg className="w-4 h-4 mx-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                {item.href ? (
                  <Link href={item.href} className="hover:text-[#EA580C] transition-colors duration-200">
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-gray-900 font-medium">{item.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        
        <div className="space-y-3">
          <h1 className="text-4xl font-bold text-gray-900 tracking-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>
            RemoteSkill <span className="text-[#EA580C]">Match</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl leading-relaxed" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Interactive wizard that analyzes your transferable skills and outputs exactly 3 viable remote job types with vetted platforms to apply
          </p>
        </div>
      </div>
    </header>
  );
}