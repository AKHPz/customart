'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function HexagonMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const leftItems = [
    { icon: '🏠', label: 'خانه', href: '/' },
    { icon: '🖼️', label: 'گالری', href: '/gallery' },
    { icon: '✍️', label: 'سفارش', href: '/create-order' },
  ];

  const rightItems = [
    { icon: '🛒', label: 'سفارشات', href: '/orders' },
    { icon: '👤', label: 'پروفایل', href: '/profile' },
    { icon: '💬', label: 'پشتیبانی', href: '/support' },
  ];

  return (
    <div className="fixed bottom-4 left-1/2 z-[999] -translate-x-1/2 sm:bottom-6">
      <div
        className={`flex items-center justify-center gap-0.5 rounded-full bg-white shadow-xl transition-all duration-300 ${
          isOpen ? 'px-1 py-1 sm:px-2 sm:py-2' : 'px-0 py-0'
        }`}
      >
        {isOpen && (
          <div className="flex items-center gap-0.5 pr-0.5 sm:gap-1 sm:pr-1">
            {leftItems.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="flex w-[46px] flex-col items-center justify-center rounded-xl px-1 py-0.5 text-center transition hover:bg-gray-100 sm:w-[62px] sm:rounded-2xl sm:px-2 sm:py-1"
              >
                <span className="text-base sm:text-xl">{item.icon}</span>
                <span className="text-[8px] leading-none text-gray-600 sm:text-[10px]">{item.label}</span>
              </Link>
            ))}
          </div>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`flex h-10 w-10 items-center justify-center transition-all duration-300 active:scale-95 sm:h-[54px] sm:w-[54px] ${
            isOpen ? 'scale-105 sm:scale-110' : ''
          }`}
        >
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 54 54"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <polygon
              points="27,3 49,16 49,38 27,51 5,38 5,16"
              fill="white"
              stroke="black"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <circle cx="27" cy="27" r="8.5" fill="black" />
          </svg>
        </button>

        {isOpen && (
          <div className="flex items-center gap-0.5 pl-0.5 sm:gap-1 sm:pl-1">
            {rightItems.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="flex w-[46px] flex-col items-center justify-center rounded-xl px-1 py-0.5 text-center transition hover:bg-gray-100 sm:w-[62px] sm:rounded-2xl sm:px-2 sm:py-1"
              >
                <span className="text-base sm:text-xl">{item.icon}</span>
                <span className="text-[8px] leading-none text-gray-600 sm:text-[10px]">{item.label}</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}