import React from 'react';

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  onClick: () => void;
}

export default function ProjectCard({ title, description, tags, onClick }: ProjectCardProps) {
  return (
    <article
      onClick={onClick}
      className="group bg-white border border-gray-200 rounded-xl p-6 cursor-pointer transition-all duration-300 hover:shadow-xl hover:border-medical-blue hover:-translate-y-1"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <h3 className="text-xl font-bold text-navy mb-3 group-hover:text-medical-blue transition-colors">
        {title}
      </h3>
      <p className="text-slate-800 mb-4 line-clamp-3">{description}</p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag, index) => (
          <span
            key={index}
            className="px-3 py-1 bg-highlight-blue text-medical-blue text-sm rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
