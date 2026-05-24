import { ArrowUpRight } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Marquee } from "@/components/ui/marquee";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { motion } from "framer-motion";

const patientImages = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&h=100&q=80",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&h=100&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80"
];

const hospitals = [
  "Manipal Hospital, Whitefield",
  "Sakra World Hospital",
  "Medicover Hospitals, Bengaluru",
  "Svastha Hospital, Whitefield",
  "Narayana Hrudayalaya, Whitefield",
  "Wockhardt Hospitals, Nagpur"
];

export default function Hero() {
  return (
    <AuroraBackground className="h-auto min-h-screen">
      <motion.section 
        initial={{ opacity: 0.0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.1,
          duration: 0.8,
          ease: "easeInOut",
        }}
        className="relative w-full overflow-hidden pt-0 text-black dark:text-white"
      >
        <div className="relative z-10 mx-auto h-full w-full max-w-full">
          <div className="grid grid-cols-1 md:h-screen md:grid-cols-12">
            <div className="h-64 w-full md:col-span-6 md:h-full">
              <img
                alt="Dr. Ashwin M Daware"
                className="h-full w-full overflow-hidden object-cover object-center"
                height={1080}
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=1920&h=1080"
                width={1920}
              />
            </div>

            <div className="flex w-full items-center justify-between px-6 pt-8 pb-10 text-left md:col-span-6 md:pt-20 md:pr-6 md:pb-0 md:pl-10">
              <div className="w-full max-w-3xl space-y-6">
                <h1 className="font-kanturmuy font-normal text-4xl tracking-tighter md:text-6xl lg:text-7xl">
                  Dr. Ashwin M Daware
                </h1>

                <p className="max-w-2xl font-light text-base md:text-lg lg:text-xl">
                  MBBS, MD - General Medicine, DNB - Cardiology. Over 26 years of experience empowering patients through expert interventional cardiology care.
                </p>
                <div className="mt-auto space-y-7">
                  <div className="mt-8 flex flex-wrap items-center gap-3 lg:mt-auto">
                    <div className="flex -space-x-3">
                      {patientImages.map((src, i) => (
                        <Avatar
                          className="size-12 border-2 border-white transition-all duration-300 hover:grayscale-0"
                          key={i}
                        >
                          <AvatarImage src={src} />
                          <AvatarFallback>P{i}</AvatarFallback>
                        </Avatar>
                      ))}
                    </div>
                    <div className="flex flex-col font-normal text-sm">
                      <span className="text-base sm:text-lg">15,000+</span>
                      {/* <Icons.starPolygon className="size-4 text-blue-600" /> */}
                      <span className="">Patients Treated</span>
                    </div>
                  </div>
                  <div className="flex w-fit gap-6">
                    <Button 
                      onClick={() => window.open("https://www.practo.com/Bangalore/doctor/ashwin-m-daware-interventional-cardiologist", "_blank")}
                      className="group not-disabled:inset-shadow-none mx-auto flex cursor-pointer items-center justify-center gap-0 rounded-full border-none bg-transparent px-0 py-5 font-normal shadow-none hover:bg-transparent [:hover,[data-pressed]]:bg-transparent"
                    >
                      <span className="rounded-full bg-[#e1fcad] px-6 py-3 text-black duration-500 ease-in-out group-hover:bg-[#122023] group-hover:text-[#e1fcad] group-hover:transition-colors">
                        Book Consultation
                      </span>
                      <div className="relative flex h-fit cursor-pointer items-center overflow-hidden rounded-full bg-[#e1fcad] p-5 text-black duration-500 ease-in-out group-hover:bg-[#122023] group-hover:text-[#e1fcad] group-hover:transition-colors">
                        <ArrowUpRight className="absolute h-5 w-5 -translate-x-1/2 transition-all duration-500 ease-in-out group-hover:translate-x-10" />
                        <ArrowUpRight className="absolute h-5 w-5 -translate-x-10 transition-all duration-500 ease-in-out group-hover:-translate-x-1/2" />
                      </div>
                    </Button>
                  </div>
                </div>
                <div className="relative -mx-4 mt-8 sm:-mx-6 lg:-mx-8 border-y border-slate-200/50 py-4 dark:border-slate-800/50">
                  <div className="absolute left-0 z-40 h-full w-12 bg-linear-to-r from-zinc-50 dark:from-zinc-900" />
                  <div className="absolute right-0 z-40 h-full w-12 bg-linear-to-l from-zinc-50 dark:from-zinc-900" />

                  <Marquee className="[--duration:40s]" pauseOnHover repeat={4}>
                    {hospitals.map((hospital, index) => (
                      <div
                        className="flex items-center justify-center px-6 md:px-8"
                        key={`hospital-${index}`}
                      >
                        <span className="text-sm md:text-base font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 whitespace-nowrap">
                          {hospital}
                        </span>
                      </div>
                    ))}
                  </Marquee>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    </AuroraBackground>
  );
}
