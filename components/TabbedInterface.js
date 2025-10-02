'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

/**
 * Reusable Tabbed Interface Component
 * 
 * Usage:
 * <TabbedInterface tabs={tabs} />
 * 
 * Where tabs is an array of objects:
 * [
 *   { id: 'home', label: 'Home', content: <YourComponent /> },
 *   { id: 'about', label: 'About', content: <YourComponent /> }
 * ]
 */
export default function TabbedInterface({ tabs, defaultTab }) {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id)

  const activeContent = tabs.find(tab => tab.id === activeTab)?.content

  return (
    <div className="w-full">
      {/* Tab Navigation */}
      <div className="flex justify-center mb-8 overflow-x-auto">
        <div className="inline-flex bg-white dark:bg-gray-700 rounded-full p-2 shadow-lg">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
              }`}
            >
              {tab.icon && <span className="mr-2">{tab.icon}</span>}
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content with Animation */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {activeContent}
      </motion.div>
    </div>
  )
}
