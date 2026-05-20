// components/FeaturedCourses.tsx
// Drop this into your existing components folder.
// Replace your current homepage courses section with <FeaturedCourses />
// It reads from src/data/courses.ts automatically — no other changes needed.

import Link from 'next/link';
import { featuredCourses, allCourses } from '@/data/courses';

const badgeColours: Record<string, string> = {
  Popular:            'bg-yellow-100 text-yellow-800',
  Bestseller:         'bg-green-100 text-green-800',
  'Job-Oriented':     'bg-blue-100 text-blue-800',
  Hot:                'bg-red-100 text-red-700',
  Trending:           'bg-orange-100 text-orange-700',
  'High Demand':      'bg-purple-100 text-purple-700',
  'Job Guarantee':    'bg-emerald-100 text-emerald-700',
  'Most Popular':     'bg-yellow-100 text-yellow-800',
  New:                'bg-rose-100 text-rose-700',
  Certification:      'bg-cyan-100 text-cyan-700',
  'High Salary':      'bg-amber-100 text-amber-800',
  'Job Ready':        'bg-teal-100 text-teal-700',
};

export default function FeaturedCourses() {
  return (
    <section className="py-16 px-4 bg-gray-50" id="courses" aria-labelledby="courses-heading">
      <div className="max-w-7xl mx-auto">

        {/* Section header */}
        <div className="text-center mb-10">
          <p className="text-sm text-blue-600 font-semibold uppercase tracking-widest mb-2">
            Our Programs
          </p>
          <h2 id="courses-heading" className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Explore Our Courses
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Job-oriented IT and skill development courses with hands-on training, expert faculty, and placement support.
          </p>
        </div>

        {/* Category quick-links */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {[
            { label: 'All Courses',        href: '/courses' },
            { label: 'Basic Computer',     href: '/courses?category=basic' },
            { label: 'Excel & MIS',        href: '/courses?category=excel' },
            { label: 'Web Development',    href: '/courses?category=web' },
            { label: 'AI & Data Science',  href: '/courses?category=ai' },
            { label: 'Finance',            href: '/courses?category=finance' },
            { label: 'Digital Marketing',  href: '/courses?category=digital-marketing' },
            { label: 'Tally & Accounting', href: '/courses?category=tally' },
            { label: 'Graphic Design',     href: '/courses?category=design' },
            { label: 'Skill Development',  href: '/courses?category=skill' },
          ].map(tab => (
            <Link
              key={tab.href}
              href={tab.href}
              className="px-4 py-1.5 rounded-full border border-gray-200 text-sm text-gray-600 hover:border-[#0f1f4a] hover:text-[#0f1f4a] hover:bg-blue-50 transition-all duration-150"
            >
              {tab.label}
            </Link>
          ))}
        </div>

        {/* Featured course cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {featuredCourses.map(course => {
            const discount = Math.round(
              ((course.originalPrice - course.price) / course.originalPrice) * 100
            );
            return (
              <article
                key={course.id}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col overflow-hidden"
              >
                <div className="h-1.5 bg-gradient-to-r from-[#0f1f4a] to-blue-500" />
                <div className="p-5 flex flex-col flex-1">

                  <div className="flex items-start justify-between mb-3">
                    <div className="flex flex-wrap gap-1.5">
                      {course.badge && (
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${badgeColours[course.badge] ?? 'bg-gray-100 text-gray-700'}`}>
                          {course.badge}
                        </span>
                      )}
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-medium">
                        {course.duration}
                      </span>
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-medium capitalize">
                        {course.level}
                      </span>
                    </div>
                    <span className="text-2xl" aria-hidden="true">{course.icon}</span>
                  </div>

                  <h3 className="font-bold text-gray-900 text-base leading-snug mb-2">
                    {course.title}
                  </h3>

                  <p className="text-gray-500 text-sm leading-relaxed mb-3 flex-1 line-clamp-2">
                    {course.description}
                  </p>

                  <p className="text-xs text-gray-400 mb-3">
                    <span className="font-medium text-gray-500">Eligibility: </span>
                    {course.eligibility}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {course.careers.slice(0, 2).map(c => (
                      <span key={c} className="text-xs text-[#0f1f4a] bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-full">
                        {c}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xl font-extrabold text-[#0f1f4a]">
                        ₹{course.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-sm text-gray-400 line-through">
                        ₹{course.originalPrice.toLocaleString('en-IN')}
                      </span>
                    </div>
                    {discount > 0 && (
                      <span className="text-xs font-bold text-green-700 bg-green-50 px-2 py-0.5 rounded-full">
                        {discount}% OFF
                      </span>
                    )}
                  </div>

                  <Link
                    href={`/courses/${course.slug}`}
                    className="block w-full text-center bg-[#0f1f4a] hover:bg-[#1a3a6a] text-white font-semibold py-2.5 rounded-xl text-sm transition-colors duration-200"
                  >
                    Details
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* View all button */}
        <div className="text-center">
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 bg-[#0f1f4a] hover:bg-[#1a3a6a] text-white font-semibold px-8 py-3 rounded-xl transition-colors duration-200 shadow-md"
          >
            View All {allCourses.length}+ Courses
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

      </div>
    </section>
  );
}
