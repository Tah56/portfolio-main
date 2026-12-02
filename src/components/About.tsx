"use client";

import { MotionFadeUp, MotionSectionHeader } from "@/components/motion";

export default function About() {
  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <MotionSectionHeader title="About Me" />

        <MotionFadeUp className="bg-slate-800/60 rounded-2xl p-6 sm:p-10 border border-slate-700/50 shadow-xl">
          <div className="prose prose-invert max-w-none">
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-6">
              I am a Diploma in Computer Science &amp; Technology student
              building frontend experiences with JavaScript, TypeScript, React,
              Next.js, and Tailwind CSS. I have shipped responsive dashboards
              and payment interfaces across deployed web applications.
            </p>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-6">
              My experience includes REST API integration, Prisma database
              work, role-based authentication, Cloudflare R2 storage, and
              SSLCommerz payment flows. I enjoy turning complex workflows into
              clear, responsive experiences and working with teams to ship
              complete products.
            </p>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-6">
              I am currently expanding my MERN stack skills through the
              Programming Hero Complete Web Development course while continuing
              my diploma studies at Barguna Polytechnic Institute.
            </p>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              I am looking for a Frontend Engineer internship where I can
              contribute dependable code, grow through real product work, and
              build useful experiences with an experienced team.
            </p>
          </div>
        </MotionFadeUp>
      </div>
    </section>
  );
}
