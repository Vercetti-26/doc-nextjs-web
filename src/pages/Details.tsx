import { useEffect } from "react";
import { ContainerScroll, CardSticky } from "@/components/blocks/cards-stack"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useNavigate } from "react-router-dom"

const PROCESS_PHASES = [
  {
    id: "initial",
    title: "Initial Consultation",
    description: "We begin with a detailed assessment of your cardiac history, current symptoms, and lifestyle. This comprehensive understanding allows Dr. Daware to formulate a targeted diagnostic plan tailored specifically to your heart health needs."
  },
  {
    id: "diagnostics",
    title: "Advanced Diagnostics",
    description: "Using state-of-the-art cardiovascular imaging and testing, we evaluate the precise condition of your heart. From ECGs and echocardiograms to advanced angiographies, we ensure no detail is overlooked."
  },
  {
    id: "plan",
    title: "Personalized Treatment Plan",
    description: "Based on your diagnostic results, Dr. Daware crafts a highly personalized treatment protocol. Whether it involves lifestyle modifications, medical management, or interventional procedures, every step is explained with complete transparency."
  },
  {
    id: "procedure",
    title: "Interventional Procedures",
    description: "If an intervention is required, you are in expert hands. Utilizing minimally invasive transradial techniques, we perform complex angioplasties and device implantations with precision, prioritizing your safety and comfort."
  },
  {
    id: "ongoing",
    title: "Ongoing Cardiac Care",
    description: "Our commitment extends far beyond the procedure. We provide continuous post-operative support, regular check-ups, and long-term preventive strategies to ensure your heart remains healthy for years to come."
  }
];

const WORK_PROJECTS = [
  {
    id: "angiography",
    title: "Coronary Angiography",
    services: ["Diagnostic", "Radial Approach", "Day-Care"],
    imageUrl: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1080"
  },
  {
    id: "angioplasty",
    title: "Complex Angioplasty",
    services: ["Therapeutic", "Stenting", "Bifurcation"],
    imageUrl: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=1080"
  },
  {
    id: "pacemaker",
    title: "Pacemaker Implantation",
    services: ["Arrhythmia", "Device Therapy", "Follow-up"],
    imageUrl: "https://images.unsplash.com/photo-1583324113626-70df0f4deaab?auto=format&fit=crop&q=80&w=1080"
  }
];

const ACHIEVEMENTS = [
  {
    id: "cases",
    title: "5,000+",
    description: "Successful Interventions",
    bg: "#18181b"
  },
  {
    id: "experience",
    title: "15+ Years",
    description: "Clinical Experience",
    bg: "#27272a"
  },
  {
    id: "satisfaction",
    title: "98%",
    description: "Patient Satisfaction",
    bg: "#3f3f46"
  }
];

const Process = () => {
  return (
    <div className="container mx-auto min-h-svh px-6 text-stone-900 dark:text-stone-100 xl:px-12 transition-colors">
      <div className="grid md:grid-cols-2 md:gap-8 xl:gap-12">
        <div className="left-0 top-0 md:sticky md:h-svh flex flex-col justify-center pb-12 md:pb-0 pt-24 md:pt-0">
          <h5 className=" text-xs uppercase tracking-wide text-zinc-500">Our Protocol</h5>
          <h2 className="mb-6 mt-4 text-4xl font-bold tracking-tight">
            Planning your{" "}
            <span className="text-red-500">cardiac care</span> journey
          </h2>
          <p className="max-w-prose text-sm text-zinc-600 dark:text-zinc-400">
            Our journey begins with a deep dive into your heart health. In the
            initial consultation, we engage in meaningful conversations to grasp your
            medical history, symptoms, and the goals you want to achieve. This
            phase sets the stage for all that follows.
          </p>
        </div>
        <ContainerScroll className="w-full pb-[30vh] space-y-[30vh] pt-12">
          {PROCESS_PHASES.map((phase, index) => (
            <CardSticky
              key={phase.id}
              index={index + 2}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-8 shadow-xl"
              style={{ top: `calc(30vh + ${index * 15}px)` }}
            >
              <div className="flex items-center justify-between gap-4">
                <h2 className="my-6 text-2xl font-bold tracking-tighter text-zinc-900 dark:text-white">
                  {phase.title}
                </h2>
                <h3 className="text-2xl font-bold text-red-500">
                  {String(index + 1).padStart(2, "0")}
                </h3>
              </div>

              <p className="text-zinc-700 dark:text-zinc-300">{phase.description}</p>
            </CardSticky>
          ))}
        </ContainerScroll>
      </div>
    </div>
  )
}

const Work = () => {
  return (
    <div className="min-h-svh bg-white dark:bg-zinc-900 p-6 md:p-12 text-stone-900 dark:text-stone-50 transition-colors">
      <div className="container mx-auto">
        <div className="text-center pt-12 md:pt-24">
          <h5 className=" text-xs uppercase tracking-wide text-zinc-500 dark:text-zinc-400">Clinical Expertise</h5>
          <h2 className="mb-4 mt-1 text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
            A glimpse into <span className="text-red-500">our procedures</span>
          </h2>
          <p className="mx-auto max-w-prose text-sm text-zinc-600 dark:text-zinc-400">
            From non-invasive diagnostics to complex interventional surgeries,
            delivering world-class cardiovascular treatments that prioritize your safety and recovery.
          </p>
        </div>
        <ContainerScroll className="w-full pb-[30vh] space-y-[30vh] pt-12">
          {WORK_PROJECTS.map((project, index) => (
            <CardSticky
              key={project.id}
              index={index}
              className="w-full max-w-3xl mx-auto overflow-hidden rounded-xl border border-x-red-900 border-y-red-500 bg-zinc-950 shadow-2xl"
              incrementY={60}
              incrementZ={5}
              style={{ top: `calc(20vh + ${index * 30}px)` }}
            >
              <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4">
                <h2 className="text-2xl font-bold tracking-tighter text-white">
                  {project.title}
                </h2>
                <div className="flex flex-wrap gap-1">
                  {project.services.map((service) => (
                    <div
                      key={service}
                      className="flex rounded-xl bg-red-900/50 px-2 py-1"
                    >
                      <span className="text-xs tracking-tighter text-red-200">
                        {service}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <img
                className="w-full object-cover aspect-[16/9]"
                src={project.imageUrl}
              />
            </CardSticky>
          ))}
        </ContainerScroll>
      </div>
    </div>
  )
}

const Achievements = () => {
  return (
    <div className="bg-white dark:bg-zinc-950 min-h-screen transition-colors">
      <ContainerScroll className="pb-[20vh] space-y-[30vh] flex flex-col items-center p-12 text-center text-zinc-50">
        {ACHIEVEMENTS.map((achievement, index) => (
          <CardSticky
            key={achievement.id}
            incrementY={20}
            index={index + 2}
            className="flex h-72 w-[420px] max-w-full flex-col items-center justify-evenly rounded-2xl border border-zinc-800 dark:border-white/20 p-8 shadow-2xl mx-auto"
            style={{ rotate: `${index + 2}deg`, background: achievement.bg, top: `calc(35vh + ${index * 20}px)` }}
          >
            <h1 className="text-center text-6xl font-semibold opacity-90 drop-shadow-md text-white">
              {achievement.title}
            </h1>
            <div className="flex justify-center text-center">
              <h3 className="max-w-[10ch] text-wrap text-4xl font-semibold capitalize tracking-tight drop-shadow-md text-white">
                {achievement.description}
              </h3>
            </div>
          </CardSticky>
        ))}
      </ContainerScroll>
    </div>
  )
}

export function DetailsPage() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-zinc-950 text-foreground pt-12 pb-24">
      {/* Return to Home Button */}
      <div className="fixed top-6 left-6 z-50">
        <Button 
          variant="outline" 
          onClick={() => navigate("/")}
          className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border-zinc-200 dark:border-zinc-800 shadow-sm"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Return to Home
        </Button>
      </div>
      
      <Process />
      <Work />
      <Achievements />
    </div>
  )
}
