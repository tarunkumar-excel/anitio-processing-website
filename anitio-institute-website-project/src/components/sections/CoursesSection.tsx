import Link from "next/link";
import { allCourses } from "@/data/courses";

export default function CoursesSection() {
  return (
    <section className="py-16 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold mb-10">
          Our Courses
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          {allCourses.map((course) => (
            <Link
              key={course.id}
              href={`/courses/${course.slug}`}
            >
              <div className="bg-zinc-900 p-6 rounded-xl">

                <div className="text-4xl">
                  {course.icon}
                </div>

                <h3 className="text-xl font-bold mt-3">
                  {course.title}
                </h3>

                <p className="text-gray-400 mt-2">
                  {course.description}
                </p>

                <div className="mt-4 text-green-400">
                  ₹{course.price}
                </div>

              </div>
            </Link>
          ))}

        </div>

      </div>
    </section>
  );
}