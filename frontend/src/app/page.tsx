'use client';

import React, { useState } from 'react';
import { TodoList } from '@/components/ios/TodoList';
import { LockerShowcase } from '@/components/ios/LockerShowcase';
import { IOSShowcase } from '@/components/ios/IOSShowcase';
import { KitShowcase } from '@/components/ios/KitShowcase';
import { IconGallery } from '@/components/IconGallery';
import { CRMDashboard } from '@/components/crm/CRMDashboard';
import { TrackerView } from '@/components/tracker/TrackerView';
import { MiroWhiteboard } from '@/components/miro/MiroWhiteboard';
import { ModularComponentsExplorer } from '@/components/ModularComponentsExplorer';
import { ProductTreeNavigator } from '@/components/ProductTreeNavigator';

export default function Home() {
  const [activeView, setActiveView] = useState<
    'tree' | 'explorer' | 'crm' | 'tracker' | 'miro' | 'kit' | 'todo' | 'locker' | 'ios' | 'icons'
  >('tree');

  return (
    <main className="min-h-screen font-sans">
      {/* Top Navigation Bar for views */}
      <div className="sticky top-0 z-40 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 px-6 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#AF52DE]" />
          <span className="font-bold text-sm tracking-tight text-black dark:text-white">
            Focus UI Studio
          </span>
        </div>

        <div className="flex items-center gap-1.5 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl overflow-x-auto">
          {/* Primary: Focus UI Navigator */}
          <button
            type="button"
            onClick={() => setActiveView('tree')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              activeView === 'tree'
                ? 'bg-[#AF52DE] text-white shadow-xs font-bold'
                : 'text-gray-500 hover:text-black dark:hover:text-white'
            }`}
          >
            🌳 Focus UI Navigator
          </button>

          {/* Featured: Modular Components Explorer */}
          <button
            type="button"
            onClick={() => setActiveView('explorer')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              activeView === 'explorer'
                ? 'bg-[#AF52DE] text-white shadow-xs font-bold'
                : 'text-gray-500 hover:text-black dark:hover:text-white'
            }`}
          >
            🧩 Витрина элементов
          </button>

          {/* Product 1: Focus CRM */}
          <button
            type="button"
            onClick={() => setActiveView('crm')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              activeView === 'crm'
                ? 'bg-[#7F56D9] text-white shadow-xs font-bold'
                : 'text-gray-500 hover:text-black dark:hover:text-white'
            }`}
          >
            📊 1. Focus CRM
          </button>

          {/* Product 2: Focus Tracker */}
          <button
            type="button"
            onClick={() => setActiveView('tracker')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              activeView === 'tracker'
                ? 'bg-[#007AFF] text-white shadow-xs font-bold'
                : 'text-gray-500 hover:text-black dark:hover:text-white'
            }`}
          >
            🚚 2. Focus Tracker
          </button>

          {/* Product 3: Focus Board */}
          <button
            type="button"
            onClick={() => setActiveView('miro')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              activeView === 'miro'
                ? 'bg-[#FF9500] text-white shadow-xs font-bold'
                : 'text-gray-500 hover:text-black dark:hover:text-white'
            }`}
          >
            🎨 3. Focus Board
          </button>

          <div className="w-px h-4 bg-gray-300 dark:bg-gray-700 mx-1" />

          <button
            type="button"
            onClick={() => setActiveView('kit')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              activeView === 'kit'
                ? 'bg-white dark:bg-gray-700 shadow-xs text-black dark:text-white'
                : 'text-gray-500 hover:text-black dark:hover:text-white'
            }`}
          >
            ✨ Mobile UI
          </button>
          <button
            type="button"
            onClick={() => setActiveView('todo')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              activeView === 'todo'
                ? 'bg-white dark:bg-gray-700 shadow-xs text-black dark:text-white'
                : 'text-gray-500 hover:text-black dark:hover:text-white'
            }`}
          >
            📝 Todo
          </button>
          <button
            type="button"
            onClick={() => setActiveView('locker')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              activeView === 'locker'
                ? 'bg-white dark:bg-gray-700 shadow-xs text-black dark:text-white'
                : 'text-gray-500 hover:text-black dark:hover:text-white'
            }`}
          >
            🔒 Locker
          </button>
          <button
            type="button"
            onClick={() => setActiveView('ios')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              activeView === 'ios'
                ? 'bg-white dark:bg-gray-700 shadow-xs text-black dark:text-white'
                : 'text-gray-500 hover:text-black dark:hover:text-white'
            }`}
          >
            📱 Mobile Design
          </button>
          <button
            type="button"
            onClick={() => setActiveView('icons')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              activeView === 'icons'
                ? 'bg-white dark:bg-gray-700 shadow-xs text-black dark:text-white'
                : 'text-gray-500 hover:text-black dark:hover:text-white'
            }`}
          >
            🎨 Icons
          </button>
        </div>
      </div>

      {/* Views */}
      {activeView === 'tree' && <ProductTreeNavigator />}
      {activeView === 'explorer' && <ModularComponentsExplorer />}
      {activeView === 'crm' && <CRMDashboard />}
      {activeView === 'tracker' && <TrackerView />}
      {activeView === 'miro' && <MiroWhiteboard />}
      {activeView === 'kit' && <KitShowcase />}
      {activeView === 'todo' && (
        <div className="w-full min-h-screen py-10 px-4 flex flex-col items-center bg-[#F2F2F7] dark:bg-black">
          <div className="w-full max-w-md mb-6 text-center">
            <h1 className="text-2xl font-bold tracking-tight text-black dark:text-white">
              Mobile Todo & Reminders System
            </h1>
            <p className="text-xs text-gray-500 mt-1">
              Featuring Mobile Checkboxes, Buttons, Progress Slider, Switches, and Action Sheets
            </p>
          </div>
          <TodoList />
        </div>
      )}
      {activeView === 'locker' && <LockerShowcase />}
      {activeView === 'ios' && <IOSShowcase />}
      {activeView === 'icons' && <IconGallery />}
    </main>
  );
}
