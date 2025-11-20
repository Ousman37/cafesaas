// app/components/language/Language-switcher.tsx
'use client'

import { useLanguage } from '../../contexts/language-context'
import { useState } from 'react'

export function LanguageSwitcher() {
  const { language, setLanguage, languages } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)

  const currentLanguage = languages.find((lang) => lang.code === language)

  return (
    <div className="relative">
      {/* Trigger button – compact & low emphasis */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium text-amber-100 hover:text-white hover:bg-amber-700/60 transition-colors"
      >
        {/* Small flag/icon */}
        <span className="text-base leading-none">
          {currentLanguage?.flag}
        </span>

        {/* Short code instead of full name to reduce visual weight */}
        <span className="uppercase tracking-wide hidden sm:inline">
          {currentLanguage?.code}
        </span>

        {/* Tiny chevron */}
        <svg
          className={`w-3 h-3 text-amber-200 transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-44 bg-white rounded-lg shadow-lg border border-amber-100 py-1 z-50">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => {
                setLanguage(lang.code)
                setIsOpen(false)
              }}
              className={`flex items-center gap-3 w-full px-3 py-2 text-left text-xs transition-colors ${
                language === lang.code
                  ? 'bg-amber-50 text-amber-800'
                  : 'text-gray-700 hover:bg-amber-50'
              }`}
            >
              <span className="text-base">{lang.flag}</span>
              <div className="flex-1">
                <div className="font-medium">{lang.name}</div>
                <div className="text-[10px] text-gray-500">
                  {lang.region}
                </div>
              </div>
              {language === lang.code && (
                <svg
                  className="w-3.5 h-3.5 text-amber-600"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
