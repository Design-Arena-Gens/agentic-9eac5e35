'use client';

import { useState } from 'react';
import CourseOverview from '@/components/CourseOverview';
import ModuleView from '@/components/ModuleView';
import ProgressBar from '@/components/ProgressBar';
import { courseData } from '@/data/courseData';

export default function Home() {
  const [currentModule, setCurrentModule] = useState<number | null>(null);
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set());

  const handleModuleSelect = (moduleIndex: number) => {
    setCurrentModule(moduleIndex);
  };

  const handleBackToOverview = () => {
    setCurrentModule(null);
  };

  const handleLessonComplete = (moduleIndex: number, lessonIndex: number) => {
    const lessonId = `${moduleIndex}-${lessonIndex}`;
    setCompletedLessons(prev => new Set([...prev, lessonId]));
  };

  const totalLessons = courseData.modules.reduce((acc, module) => acc + module.lessons.length, 0);
  const progress = (completedLessons.size / totalLessons) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-5xl font-bold text-white mb-2 text-center">
            Generative AI Course
          </h1>
          <p className="text-xl text-purple-200 text-center mb-6">
            From Zero to Hero
          </p>
          <ProgressBar progress={progress} />
        </header>

        {currentModule === null ? (
          <CourseOverview
            modules={courseData.modules}
            onModuleSelect={handleModuleSelect}
            completedLessons={completedLessons}
          />
        ) : (
          <ModuleView
            module={courseData.modules[currentModule]}
            moduleIndex={currentModule}
            onBack={handleBackToOverview}
            onLessonComplete={handleLessonComplete}
            completedLessons={completedLessons}
          />
        )}
      </div>
    </div>
  );
}
