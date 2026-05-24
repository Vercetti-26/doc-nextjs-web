"use client";

import { motion } from "framer-motion";
import { Gallery4 } from "./blocks/gallery4";
import { Card, CardContent } from "./ui/card";
import { CheckCircle2, GraduationCap, HeartPulse, Stethoscope, Trophy } from "lucide-react";

const credentials = [
  {
    year: "2000",
    degree: "MBBS",
    institution: "Dr. Panjabrao Deshmukh Memorial Medical College, Amravati University",
    icon: <GraduationCap className="h-5 w-5 text-blue-500" />
  },
  {
    year: "2004",
    degree: "MD - General Medicine",
    institution: "Government Medical College and Hospital (GMCH) & RST, Nagpur",
    icon: <Stethoscope className="h-5 w-5 text-blue-500" />
  },
  {
    year: "2009",
    degree: "DNB - Cardiology",
    institution: "National Board of Examinations, New Delhi",
    icon: <HeartPulse className="h-5 w-5 text-blue-500" />
  },
  {
    year: "Present",
    degree: "Fellowships & Memberships",
    institution: "FAMS (Fellow of the National Academy of Medical Sciences), MNAMS (Member). KMC Reg No: 107866",
    icon: <Trophy className="h-5 w-5 text-blue-500" />
  }
];

const reviews = [
  {
    theme: "Exemplary Bedside Manner",
    description: "Exemplary calm and listening behavior during acute anxiety episodes."
  },
  {
    theme: "Ethical Practice",
    description: "Avoids over-prescription; provides explicit explanations prior to prescribing diagnostics."
  },
  {
    theme: "Emergency Guidance",
    description: "High accuracy in guiding families through emergency cardiac stenting options without high-pressure tactics."
  }
];

const clinicLocations = [
  {
    id: "whitefield",
    title: "SKY Medical Corp (Whitefield Main)",
    description: "183, Sri Sai Harsha Tower, Opp. Forum Mall. Base consultation starts at ₹800. Mon-Thu, Sat: 5PM-8PM, Sun: 10AM-1PM.",
    href: "/details",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1080",
  },
  {
    id: "gunjur",
    title: "SKY Medical Corp (Gunjur)",
    description: "SKY Medical Corporation, Gunjur Main Road, Bengaluru. Consultations by scheduled appointment only.",
    href: "/details",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=1080",
  },
  {
    id: "myhna",
    title: "Myhna Square Branch",
    description: "No. 24, Myhna Square, 1st Floor, D Block, Apple City, Bengaluru. Consultations by scheduled appointment only.",
    href: "/details",
    image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=1080",
  },
  {
    id: "spicegarden",
    title: "Spice Garden Branch",
    description: "Spice Garden Layout, Marathahalli/Whitefield Area, Bengaluru. Consultations by scheduled appointment only.",
    href: "/details",
    image: "https://images.unsplash.com/photo-1512678080530-7760d81faba6?auto=format&fit=crop&q=80&w=1080",
  }
];

export function DoctorInfo() {
  return (
    <div className="w-full bg-zinc-50 dark:bg-zinc-950">
      <section className="container mx-auto px-4 py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Timeline Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-medium md:text-4xl lg:text-5xl mb-8">Academic Credentials</h2>
            <div className="relative border-l border-slate-200 dark:border-slate-800 ml-4">
              {credentials.map((cred, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="mb-10 ml-8 relative"
                >
                  <span className="absolute -left-12 flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 ring-4 ring-zinc-50 dark:ring-zinc-950">
                    {cred.icon}
                  </span>
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-semibold tracking-wider text-blue-600 dark:text-blue-400 uppercase">{cred.year}</span>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">{cred.degree}</h3>
                    <p className="text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                      {cred.institution}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Social Proof Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-10"
          >
            <div>
              <h2 className="text-3xl font-medium md:text-4xl lg:text-5xl mb-8">Patient Trust</h2>
              <div className="grid grid-cols-3 gap-4 mb-10">
                <div className="flex flex-col items-center justify-center p-4 bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-slate-100 dark:border-zinc-800">
                  <span className="text-3xl md:text-4xl font-bold text-blue-600 dark:text-blue-400">92%</span>
                  <span className="text-xs md:text-sm text-center text-slate-500 mt-2 font-medium">Positive<br/>Recommendation</span>
                </div>
                <div className="flex flex-col items-center justify-center p-4 bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-slate-100 dark:border-zinc-800">
                  <span className="text-3xl md:text-4xl font-bold text-blue-600 dark:text-blue-400">91%</span>
                  <span className="text-xs md:text-sm text-center text-slate-500 mt-2 font-medium">Doctor<br/>Friendliness</span>
                </div>
                <div className="flex flex-col items-center justify-center p-4 bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-slate-100 dark:border-zinc-800">
                  <span className="text-3xl md:text-4xl font-bold text-blue-600 dark:text-blue-400">87%</span>
                  <span className="text-xs md:text-sm text-center text-slate-500 mt-2 font-medium">In-Depth<br/>Explanation</span>
                </div>
              </div>

              <div className="space-y-4">
                {reviews.map((review, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <Card className="bg-white dark:bg-zinc-900 border-none shadow-md shadow-slate-200/50 dark:shadow-none">
                      <CardContent className="p-6">
                        <div className="flex gap-4 items-start">
                          <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" />
                          <div>
                            <h4 className="font-semibold text-lg text-slate-900 dark:text-white mb-1">{review.theme}</h4>
                            <p className="text-slate-600 dark:text-slate-400">{review.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Clinic Locations Gallery */}
      <Gallery4 
        title="Clinic Locations"
        description="Providing expert cardiology care across multiple accessible branches in Bengaluru. View our primary centers and schedule your consultation."
        items={clinicLocations}
      />
    </div>
  );
}
