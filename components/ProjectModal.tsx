'use client';

import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: {
    title: string;
    description: string;
    details: string;
    techPoints: string[];
    contribution: string;
  } | null;
}

export default function ProjectModal({ isOpen, onClose, project }: ProjectModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !project) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
          aria-label="닫기"
        >
          <X className="w-6 h-6 text-slate-800" />
        </button>

        <h2 id="modal-title" className="text-2xl font-bold text-navy mb-4">
          {project.title}
        </h2>

        <p className="text-slate-800 mb-6 leading-relaxed">{project.description}</p>

        <div className="mb-6">
          <h3 className="text-lg font-semibold text-navy mb-3">상세 설명</h3>
          <p className="text-slate-800 leading-relaxed">{project.details}</p>
        </div>

        <div className="mb-6">
          <h3 className="text-lg font-semibold text-navy mb-3">기술 소구점</h3>
          <ul className="space-y-2">
            {project.techPoints.map((point, index) => (
              <li key={index} className="flex items-start">
                <span className="w-2 h-2 bg-medical-blue rounded-full mt-2 mr-3 flex-shrink-0" />
                <span className="text-slate-800">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-highlight-blue p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-navy mb-2">기여도</h3>
          <p className="text-slate-800">{project.contribution}</p>
        </div>
      </div>
    </div>
  );
}
