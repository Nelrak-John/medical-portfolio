'use client';

import { useState } from 'react';
import { Code, Palette, Zap, Mail, ArrowRight } from 'lucide-react';
import Section from '@/components/Section';
import Button from '@/components/Button';
import ProjectCard from '@/components/ProjectCard';
import ProjectModal from '@/components/ProjectModal';

const projects = [
  {
    id: 1,
    title: '본 포트폴리오 웹사이트',
    description: '학위라는 기준보다 웹 표준과 퍼블리싱 실력을 직관적으로 증명하기 위해, Next.js와 Tailwind CSS로 직접 마크업하여 Vercel에 배포한 반응형 포트폴리오 사이트입니다.',
    tags: ['Next.js', 'Tailwind CSS', 'SEO', '반응형'],
    details: '웹 표준과 웹 접근성을 철저히 준수하여 Lighthouse 획득. 시맨틱 마크업, ARIA 속성 활용하여 모든 사용자가 쉽게 접근할 수 있는 UI 구현.',
    techPoints: [
      'Next.js Metadata 시스템을 활용한 완벽한 SEO 구현',
      '시맨틱 태그 구조화로 검색 엔진 최적화',
      'Lighthouse 100점 만점 획득 (성능, 접근성, SEO)',
      '모바일 우선 반응형 디자인',
    ],
    contribution: '기획/디자인 및 퍼블리싱',
  },
  {
    id: 2,
    title: '병·의원 맞춤형 네이버 블로그 프리미엄 스킨',
    description: '기성 플랫폼의 한계를 넘어 HTML/CSS 커스텀 튜닝과 와이드 그래픽 디자인을 통해 메디컬 의원에 최적화된 홈페이지형 블로그 스킨을 디자인하고 브랜딩했습니다.',
    tags: ['HTML/CSS', '블로그 브랜딩', 'UI/UX', '그래픽 디자인'],
    details: '네이버 블로그 플랫폼의 제약을 극복하고, 병원 특성에 맞는 전문적인 브랜딩 구현. 홈페이지 수준의 UI/UX 제공으로 환자 신뢰도 증가.',
    techPoints: [
      '위젯 기능을 활용한 카카오톡 예약/플레이스 지도 동선 연동 UI 설계',
      '포토샵/일러스트레이터 활용 고품질 그래픽 자산 제작',
      '와이드 레이아웃으로 시각적 임팩트 극대화',
      '모바일/데스크톱 모두 완벽한 반응형 구현',
    ],
    contribution: '브랜딩 및 디자인, 레이아웃 세팅',
  },
  {
    id: 3,
    title: 'AI 기반 메디컬 마케팅 그래픽 소스 제작',
    description: 'Midjourney 및 AI 이미지 솔루션을 워크플로우에 적극 도입하여 고품질 의료 일러스트 및 그래픽 소스를 생성하고, 이를 실제 반응형 마케팅 배너 및 이벤트 팝업 컴포넌트로 퍼블리싱했습니다.',
    tags: ['AI 이미지', 'Midjourney', '마케팅 배너', '반응형'],
    details: 'AI 툴을 적극적으로 활용, 그래픽 리소스 제작 기간 50% 단축. 생성된 AI 이미지를 실제 마케팅 캠페인에 즉시 적용 가능한 형태로 최적화.',
    techPoints: [
      'AI 툴 활용을 통한 리소스 제작 기간 50% 단축',
      '다양한 모바일 기기 해상도에 완벽 대응하는 반응형 미디어 쿼리 구현',
      '마케팅 배너 및 이벤트 팝업 컴포넌트 퍼블리싱',
      'AI 생성 이미지의 웹 최적화 및 압축',
    ],
    contribution: 'AI 리소스 생성 및 디자인, 퍼블리싱',
  },
];

const skills = [
  { name: '반응형 웹', icon: Code },
  { name: 'SEO 최적화', icon: Zap },
  { name: '웹 접근성', icon: Palette },
  { name: 'UI/UX 디자인', icon: Palette },
];

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleProjectClick = (project: (typeof projects)[0]) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <main>
      {/* Hero Section */}
      <Section className="min-h-screen flex items-center bg-gradient-to-b from-highlight-blue to-white">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-navy mb-6 leading-tight">
            디자인 감각에 웹 표준을 더해,<br />
            메디컬 브랜드의 가치를<br />
            높이겠습니다.
          </h1>
          <p className="text-lg md:text-xl text-slate-800 mb-8 max-w-2xl mx-auto">
            웹 표준과 웹 접근성을 준수하며, 메디컬 도메인에 최적화된
            반응형 웹사이트를 제작합니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
              프로젝트 보기
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button
              variant="secondary"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              연락하기
            </Button>
          </div>
        </div>
      </Section>

      {/* About/Skills Section */}
      <Section id="about" className="bg-white">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">About & Skills</h2>
          <p className="text-slate-800 max-w-2xl mx-auto">
            초대졸 요건을 압도하는 실무 중심의 메디컬 디자인/퍼블리싱 전문가입니다.
            웹 표준을 철저히 준수하며, 병·의원에 특화된 고품질 웹사이트를 제작합니다.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={index}
                className="bg-highlight-blue rounded-xl p-6 text-center hover:shadow-lg transition-shadow"
              >
                <Icon className="w-8 h-8 text-medical-blue mx-auto mb-3" />
                <span className="font-medium text-navy">{skill.name}</span>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Projects Section */}
      <Section id="projects" className="bg-highlight-gray">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">프로젝트</h2>
          <p className="text-slate-800 max-w-2xl mx-auto">
            실전 배치용 핵심 프로젝트를 통해 실무 역량을 증명합니다.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              tags={project.tags}
              onClick={() => handleProjectClick(project)}
            />
          ))}
        </div>
      </Section>

      {/* Contact Section */}
      <Section id="contact" className="bg-white">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">연락처</h2>
            <p className="text-slate-800">
              프로젝트 및 협업 문의
            </p>
          </div>

          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-navy mb-2">
                이름
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-medical-blue focus:border-transparent"
                placeholder="이름"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-navy mb-2">
                이메일
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-medical-blue focus:border-transparent"
                placeholder="이메일"
                required
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-navy mb-2">
                메시지
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-medical-blue focus:border-transparent resize-none"
                placeholder="메시지"
                required
              />
            </div>

            <Button type="submit" className="w-full">
              보내기
            </Button>
          </form>
        </div>
      </Section>

      {/* Footer */}
      <footer className="bg-navy text-white py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-sm">© 2026 Jung Ki Hyeop. All rights reserved.</p>
        </div>
      </footer>

      {/* Project Modal */}
      <ProjectModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        project={selectedProject}
      />
    </main>
  );
}
