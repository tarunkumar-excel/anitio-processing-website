
// app/courses/page.tsx

import type { Metadata } from 'next';
import Link from 'next/link';

import {
  allCourses,
  categoryMeta,
  coursesByCategory,
} from '@/data/courses';

import type { CourseCategory } from '@/data/courses';

// ─────────────────────────────────────────────────────────────
// SEO Metadata
// ─────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title:
    'All Courses – IT, Finance, Digital Marketing Training | ANITIO',

  description:
    'Explore 37+ professional IT, Finance & Digital Marketing courses at ANITIO Institute, Dwarka More, New Delhi.',

  keywords: [
    'computer institute Dwarka More',
    'IT training New Delhi',
    'AI course Delhi',
    'Python course',
    'Digital Marketing course Delhi',
    'Power BI training',
    'Tally Prime GST',
    'Full Stack Development',
    'ANITIO courses',
  ],

  openGraph: {
    title:
      'All Courses | ANITIO IT & Skill Development',

    description:
      'Professional IT, Finance & Digital Marketing courses with placement support.',

    url:
      'https://anitio-institute-website-project.vercel.app/courses',

    siteName:
      'ANITIO IT & Skill Development',

    type: 'website',
  },

  alternates: {
    canonical:
      'https://anitio-institute-website-project.vercel.app/courses',
  },
};

// ─────────────────────────────────────────────────────────────
// JSON-LD Structured Data
// ─────────────────────────────────────────────────────────────

const jsonLd = {
  '@context': 'https://schema.org',

  '@type': 'ItemList',

  name: 'ANITIO Institute Courses',

  description:
    'Professional IT, Finance & Digital Marketing courses at Dwarka More, New Delhi',

  numberOfItems: allCourses.length,


    
  itemListElement: allCourses.map((course, i) => {
    return {
      '@type': 'ListItem',

      position: i + 1,

      item: {
        '@type': 'Course',

        name: course.title,
      },
    };
  }),
};


        description: course.description,

        provider: {
          '@type': 'Organization',
          name: 'ANITIO Institute',
        },

        url:
          `https://anitio-institute-website-project.vercel.app/courses/${course.slug}`,

        offers: {
          '@type': 'Offer',

          price: course.price ?? 0,

          priceCurrency: 'INR',
        },
      },
    };
  }),
};
```


// ─────────────────────────────────────────────────────────────
// Sections
// ─────────────────────────────────────────────────────────────

const sections = [
  {
    category: 'basic' as CourseCategory,
    heading: 'Basic Computer Courses',
    sub: 'Computer fundamentals and office training',
  },

  {
    category: 'excel' as CourseCategory,
    heading: 'Advanced Excel & MIS',
    sub: 'Excel dashboards and automation',
  },

  {
    category: 'ai' as CourseCategory,
    heading: 'AI & Data Science',
    sub: 'Artificial Intelligence and analytics',
  },

  {
    category: 'web' as CourseCategory,
    heading: 'Web Development',
    sub: 'Frontend and Full Stack Development',
  },

  {
    category: 'programming' as CourseCategory,
    heading: 'Programming',
    sub: 'C, C++, Python and modern coding',
  },

  {
    category: 'data' as CourseCategory,
    heading: 'Data Analysis',
    sub: 'Power BI, Pandas and reporting',
  },

  {
    category: 'finance' as CourseCategory,
    heading: 'Finance & Accounting',
    sub: 'Accounting and banking training',
  },

  {
    category: 'tally' as CourseCategory,
    heading: 'Tally & GST',
    sub: 'Tally Prime with GST',
  },

  {
    category: 'digital-marketing' as CourseCategory,
    heading: 'Digital Marketing',
    sub: 'SEO, Ads and Social Media',
  },

  {
    category: 'design' as CourseCategory,
    heading: 'Graphic Designing',
    sub: 'Photoshop and Illustrator',
  },

  {
    category: 'skill' as CourseCategory,
    heading: 'Skill Development',
    sub: 'Career and placement training',
  },
];

// ─────────────────────────────────────────────────────────────
// Badge Colors
// ─────────────────────────────────────────────────────────────

const badgeColours: Record<string, string> = {
  Popular: 'bg-yellow-100 text-yellow-800',

  Bestseller: 'bg-green-100 text-green-800',

  Trending: 'bg-orange-100 text-orange-700',

  Hot: 'bg-red-100 text-red-700',

  'Job-Oriented': 'bg-blue-100 text-blue-800',

  New: 'bg-pink-100 text-pink-700',
};

// ─────────────────────────────────────────────────────────────
// Props
// ─────────────────────────────────────────────────────────────

type Props = {
  searchParams: Promise<{
    category?: string;
  }>;
};

// ─────────────────────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────────────────────

export default async function CoursesPage({
  searchParams,
}: Props) {

  const params = await searchParams;

  const activeCategory =
    (params?.category ?? 'all') as
      | CourseCategory
      | 'all';

  const filteredSections =
    activeCategory === 'all'
      ? sections
      : sections.filter(
          section =>
            section.category === activeCategory
        );

  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />

      <div className="min-h-screen bg-gray-50">

        {/* Hero */}
        <section className="bg-gradient-to-r from-[#0f1f4a] to-blue-700 text-white py-16 px-6">

          <div className="max-w-7xl mx-auto">

            <p className="uppercase tracking-widest text-blue-200 text-sm mb-3">
              Explore Programs
            </p>

            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Explore Our Courses
            </h1>

            <p className="max-w-2xl text-blue-100 text-lg">
              Professional job-oriented courses in IT,
              Finance, AI, Web Development,
              Digital Marketing and more.
            </p>

          </div>

        </section>

        {/* Categories */}
        <div className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm overflow-x-auto">

          <div className="max-w-7xl mx-auto px-4">

            <div className="flex gap-3 py-4 min-w-max">

              {categoryMeta.map(cat => {

                const isActive =
                  activeCategory === cat.id;

                return (
                  <Link
                    key={cat.id}
                    href={
                      cat.id === 'all'
                        ? '/courses'
                        : `/courses?category=${cat.id}`
                    }
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                      isActive
                        ? 'bg-[#0f1f4a] text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {cat.label}

                    <span
                      className={`ml-2 text-xs px-2 py-1 rounded-full ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-white text-gray-500'
                      }`}
                    >
                      {cat.count}
                    </span>

                  </Link>
                );
              })}

            </div>

          </div>

        </div>

        {/* Course Sections */}
        <main className="max-w-7xl mx-auto px-4 py-12 space-y-16">

          {filteredSections.map(section => {

            const courses =
              coursesByCategory(section.category);

            if (!courses.length) return null;

            return (
              <section key={section.category}>

                <div className="mb-8">

                  <h2 className="text-3xl font-bold text-gray-900">
                    {section.heading}
                  </h2>

                  <p className="text-gray-500 mt-2">
                    {section.sub}
                  </p>

                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

                  {courses.map(course => {

                    const price =
                      course.price ?? 0;

                    const originalPrice =
                      course.originalPrice ?? price;

                    const discount =
                      originalPrice > price
                        ? Math.round(
                            ((originalPrice - price) /
                              originalPrice) *
                              100
                          )
                        : 0;

                    return (
                      <article
                        key={course.id}
                        className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition duration-300 flex flex-col"
                      >

                        <div className="h-2 bg-gradient-to-r from-[#0f1f4a] to-blue-500" />

                        <div className="p-5 flex flex-col flex-1">

                          <div className="flex items-start justify-between mb-4">

                            <div className="flex flex-wrap gap-2">

                              {course.badge && (
                                <span
                                  className={`text-xs font-semibold px-3 py-1 rounded-full ${
                                    badgeColours[
                                      course.badge
                                    ] ??
                                    'bg-gray-100 text-gray-700'
                                  }`}
                                >
                                  {course.badge}
                                </span>
                              )}

                            </div>

                            <span className="text-3xl">
                              {course.icon}
                            </span>

                          </div>

                          <div className="flex gap-2 mb-4">

                            <span className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
                              {course.duration}
                            </span>

                            <span className="text-xs capitalize bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
                              {course.level}
                            </span>

                          </div>

                          <h3 className="text-lg font-bold text-gray-900 mb-2">
                            {course.title}
                          </h3>

                          <p className="text-sm text-gray-500 mb-5 flex-1">
                            {course.description}
                          </p>

                          <div className="flex items-center justify-between mb-5">

                            <div>

                              <div className="text-2xl font-bold text-[#0f1f4a]">
                                ₹{price.toLocaleString('en-IN')}
                              </div>

                              <div className="text-sm text-gray-400 line-through">
                                ₹{originalPrice.toLocaleString('en-IN')}
                              </div>

                            </div>

                            {discount > 0 && (
                              <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">
                                {discount}% OFF
                              </span>
                            )}

                          </div>

                          <Link
                            href={`/courses/${course.slug}`}
                            className="w-full text-center bg-[#0f1f4a] hover:bg-blue-800 text-white py-3 rounded-xl font-semibold transition"
                          >
                            View Details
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

      </div>
    </>
  );
}
```
