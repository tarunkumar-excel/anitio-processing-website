// app/courses/page.tsx  — Drop this into your existing project
// Replaces your current courses listing page
// Reads from src/data/courses.ts and renders ALL courses automatically

import type { Metadata } from 'next';
import Link from 'next/link';
import { allCourses, categoryMeta, coursesByCategory } from '@/data/courses';
import type { CourseCategory } from '@/data/courses';

// ── SEO Metadata ─────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: 'All Courses – IT, Finance, Digital Marketing Training | ANITIO | ANITIO IT & Skill Development',
  description:
    'Explore 37+ professional IT, Finance & Digital Marketing courses at ANITIO Institute, Dwarka More, New Delhi. Artificial Intelligence, Python, Power BI, Financial Accounting, Digital Marketing and more with 100% placement assistance.',
  keywords:
    'computer institute Dwarka More, IT training New Delhi, AI course Delhi, Python course, Digital Marketing course Delhi, Financial Accounting Delhi, Power BI training, SAP FICO Delhi, Tally Prime GST, Full Stack Development, ANITIO courses',
  openGraph: {
    title: 'All Courses | ANITIO IT & Skill Development – Dwarka More, New Delhi',
    description:
      '37+ professional courses in IT, Finance & Digital Marketing with placement support at ANITIO Institute, Dwarka More, New Delhi.',
    url: 'https://anitio-institute-website-project.vercel.app/courses',
    siteName: 'ANITIO IT & Skill Development',
    type: 'website',
  },
  alternates: {
    canonical: 'https://anitio-institute-website-project.vercel.app/courses',
  },
};

// ── Structured Data (JSON-LD) ─────────────────────────────────────────────────

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'ANITIO Institute Courses',
  description: 'Professional IT, Finance & Digital Marketing courses at Dwarka More, New Delhi',
  numberOfItems: allCourses.length,
  itemListElement: allCourses.map((course, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'Course',
      name: course.title,
      description: course.description,
      provider: {
        '@type': 'Organization',
        name: 'ANITIO Information Technology and Skill Development LLP',
        address: 'H-20, Sewak Park, Dwarka More, New Delhi',
      },
      url: `https://anitio-institute-website-project.vercel.app/courses/${course.slug}`,
      offers: {
        '@type': 'Offer',
        price: course.price,
        priceCurrency: 'INR',
      },
    },
  })),
};

// ── Category Sections config ──────────────────────────────────────────────────
// This drives the grouped display on the page.
// Edit this array to change the order, label, or description of each section.

const sections = [
  {
    category: 'basic' as CourseCategory,
    heading: 'Basic Computer Courses',
    sub: 'Computer fundamentals, DCA, MS Office for beginners',
  },
  {
    category: 'excel' as CourseCategory,
    heading: 'Advanced Excel & MIS',
    sub: 'Excel, Pivot Tables, VLOOKUP, MIS dashboards',
  },
  {
    category: 'ai' as CourseCategory,
    heading: 'AI, Data Science & Technology',
    sub: 'Artificial Intelligence, Data Science, Power BI, Tableau, SAP FICO',
  },
  {
    category: 'web' as CourseCategory,
    heading: 'Web Development',
    sub: 'HTML, CSS, JavaScript, React, Node.js, Full Stack',
  },
  {
    category: 'programming' as CourseCategory,
    heading: 'Programming',
    sub: 'C, C++, Python from basics to advanced',
  },
  {
    category: 'data' as CourseCategory,
    heading: 'Data Analysis',
    sub: 'Python, Pandas, Power BI, Excel analytics',
  },
  {
    category: 'finance' as CourseCategory,
    heading: 'Finance & Accounting',
    sub: 'Financial Accounting, Banking, Investment Banking, Stock Market',
  },
  {
    category: 'tally' as CourseCategory,
    heading: 'Tally & Accounting',
    sub: 'Tally Prime, GST filing, payroll management',
  },
  {
    category: 'digital-marketing' as CourseCategory,
    heading: 'Digital Marketing',
    sub: 'SEO, Google Ads, Social Media, Meta Ads, Performance Marketing',
  },
  {
    category: 'design' as CourseCategory,
    heading: 'Graphic Designing',
    sub: 'Photoshop, CorelDRAW, Illustrator',
  },
  {
    category: 'skill' as CourseCategory,
    heading: 'Skill Development & Job Training',
    sub: 'Placement-focused soft skills and career training',
  },
];

// ── Badge colour map ──────────────────────────────────────────────────────────

const badgeColours: Record<string, string> = {
  Popular:       'bg-yellow-100 text-yellow-800',
  Bestseller:    'bg-green-100 text-green-800',
  'Job-Oriented':'bg-blue-100 text-blue-800',
  Hot:           'bg-red-100 text-red-700',
  Trending:      'bg-orange-100 text-orange-700',
  'High Demand': 'bg-purple-100 text-purple-700',
  'Job Guarantee':'bg-emerald-100 text-emerald-700',
  Creative:      'bg-pink-100 text-pink-700',
  'Placement Support':'bg-indigo-100 text-indigo-700',
  'Most Popular':'bg-yellow-100 text-yellow-800',
  New:           'bg-rose-100 text-rose-700',
  Certification: 'bg-cyan-100 text-cyan-700',
  'High Salary': 'bg-amber-100 text-amber-800',
  'Job Ready':   'bg-teal-100 text-teal-700',
};

// ── Page Component ────────────────────────────────────────────────────────────

export default function CoursesPage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  const activeCategory = (searchParams?.category ?? 'all') as CourseCategory | 'all';

  const filteredSections =
    activeCategory === 'all'
      ? sections
      : sections.filter(s => s.category === activeCategory);

  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="bg-gray-50 min-h-screen">

        {/* ── Page Header ─────────────────────────────────────────────── */}
        <section className="bg-gradient-to-br from-[#0f1f4a] to-[#1a3a6a] text-white py-14 px-6">
          <div className="max-w-7xl mx-auto">
            <p className="text-blue-300 text-sm font-medium uppercase tracking-widest mb-2">All Programs</p>
            <h1 className="text-3xl md:text-4xl font-bold mb-3">Explore Our Courses</h1>
            <p className="text-blue-100 max-w-2xl">
              Job-oriented IT, Finance & Digital Marketing courses with hands-on training and expert faculty at ANITIO, Dwarka More, New Delhi.
            </p>
          </div>
        </section>

        {/* ── Category Filter Tabs ─────────────────────────────────────── */}
        <div className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm overflow-x-auto">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex gap-1 py-3 min-w-max">
              {categoryMeta.map(cat => {
                const isActive = activeCategory === cat.id;
                return (
                  <Link
                    key={cat.id}
                    href={cat.id === 'all' ? '/courses' : `/courses?category=${cat.id}`}
                    className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150
                      ${isActive
                        ? 'bg-[#0f1f4a] text-white shadow'
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                      }`}
                  >
                    {cat.label}
                    <span className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full
                      ${isActive ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'}`}>
                      {cat.count}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Course Sections ──────────────────────────────────────────── */}
        <main className="max-w-7xl mx-auto px-4 py-10 space-y-14">
          {filteredSections.map(section => {
            const courses = coursesByCategory(section.category);
            if (courses.length === 0) return null;

            return (
              <section key={section.category} aria-labelledby={`heading-${section.category}`}>

                {/* Section heading */}
                <div className="mb-6">
                  <h2
                    id={`heading-${section.category}`}
                    className="text-xl font-bold text-gray-900"
                  >
                    {section.heading}
                  </h2>
                  <p className="text-gray-500 text-sm mt-1">{section.sub}</p>
                </div>

                {/* Cards grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {courses.map(course => {
                    const discount = Math.round(
                      ((course.originalPrice - course.price) / course.originalPrice) * 100
                    );

                    return (
                      <article
                        key={course.id}
                        className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col overflow-hidden"
                      >
                        {/* Card top accent */}
                        <div className="h-1.5 bg-gradient-to-r from-[#0f1f4a] to-blue-500" />

                        <div className="p-5 flex flex-col flex-1">

                          {/* Badge row */}
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex flex-wrap gap-1.5">
                              {course.badge && (
                                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${badgeColours[course.badge] ?? 'bg-gray-100 text-gray-700'}`}>
                                  {course.badge}
                                </span>
                              )}
                              {course.isNew && !course.badge && (
                                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-rose-100 text-rose-700">
                                  New
                                </span>
                              )}
                            </div>
                            <span className="text-2xl" aria-hidden="true">{course.icon}</span>
                          </div>

                          {/* Duration + level pill */}
                          <div className="flex gap-2 mb-2">
                            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-medium">
                              {course.duration}
                            </span>
                            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-medium capitalize">
                              {course.level}
                            </span>
                          </div>

                          {/* Title */}
                          <h3 className="font-bold text-gray-900 text-base leading-snug mb-2">
                            {course.title}
                          </h3>

                          {/* Description */}
                          <p className="text-gray-500 text-sm leading-relaxed mb-3 flex-1 line-clamp-3">
                            {course.description}
                          </p>

                          {/* Eligibility */}
                          <p className="text-xs text-gray-400 mb-3">
                            <span className="font-medium text-gray-500">Eligibility: </span>
                            {course.eligibility}
                          </p>

                          {/* Career tags */}
                          <div className="flex flex-wrap gap-1.5 mb-4">
                            {course.careers.slice(0, 2).map(c => (
                              <span key={c} className="text-xs text-[#0f1f4a] bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-full">
                                {c}
                              </span>
                            ))}
                          </div>

                          {/* Price row */}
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

                          {/* Details button */}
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
              </section>
            );
          })}
        </main>

        {/* ── CTA Banner ───────────────────────────────────────────────── */}
        <section className="bg-gradient-to-r from-[#0f1f4a] to-[#1a3a6a] text-white py-14 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">
              Not Sure Which Course to Choose?
            </h2>
            <p className="text-blue-200 mb-8">
              Contact us for free career counselling and course guidance — no obligation, no pressure.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="bg-white text-[#0f1f4a] font-bold px-7 py-3 rounded-xl hover:bg-blue-50 transition shadow-lg"
              >
                Inquire Now
              </Link>
              <a
                href="https://wa.me/919289438428"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/60 text-white font-semibold px-7 py-3 rounded-xl hover:bg-white/10 transition"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </section>

        {/* ── Stats strip ─────────────────────────────────────────────── */}
        <div className="bg-white border-t border-gray-100 py-8 px-6">
          <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '15,000+', label: 'Students Trained' },
              { value: '37+',     label: 'Courses Offered' },
              { value: '100%',    label: 'Placement Support' },
              { value: '10+',     label: 'Years Experience' },
            ].map(s => (
              <div key={s.label}>
                <div className="text-2xl font-extrabold text-[#0f1f4a]">{s.value}</div>
                <div className="text-gray-500 text-sm mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </>
  );
}
