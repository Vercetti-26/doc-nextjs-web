import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Marquee } from '@/components/ui/3d-testimonails';

const testimonials = [
  {
    name: 'Rahul Desai',
    username: 'Verified Patient',
    body: 'Dr. Daware explained my angioplasty procedure so clearly. Very calming presence.',
    img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150',
    country: '🇮🇳 India',
  },
  {
    name: 'Sarah Thomas',
    username: 'Verified Patient',
    body: 'The Sky Medical clinic staff was extremely professional. Highly recommend.',
    img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    country: '🇺🇸 USA',
  },
  {
    name: 'Vikram Singh',
    username: 'Verified Patient',
    body: 'Outstanding post-op care. My father’s pacemaker surgery went flawlessly.',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    country: '🇮🇳 India',
  },
  {
    name: 'Priya Patel',
    username: 'Verified Patient',
    body: 'We traveled from Gunjur just to consult Dr. Daware. Best decision ever.',
    img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150',
    country: '🇮🇳 India',
  },
  {
    name: 'Anil Kumar',
    username: 'Verified Patient',
    body: 'Honest and ethical. Did not push unnecessary tests. Truly cares.',
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    country: '🇮🇳 India',
  },
  {
    name: 'Meera Reddy',
    username: 'Verified Patient',
    body: 'The Whitefield clinic is state-of-the-art. Feel very safe here.',
    img: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=150',
    country: '🇮🇳 India',
  },
  {
    name: 'Rohan Sharma',
    username: 'Verified Patient',
    body: 'Excellent bedside manner. Addressed all our concerns patiently.',
    img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150',
    country: '🇮🇳 India',
  },
  {
    name: 'Nisha Gupta',
    username: 'Verified Patient',
    body: 'Booking an appointment was so smooth, and the care was even better.',
    img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150',
    country: '🇮🇳 India',
  },
];

function TestimonialCard({ img, name, username, body }: (typeof testimonials)[number]) {
  return (
    <Card className="w-64 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm border-slate-200 dark:border-zinc-800 shadow-xl shadow-slate-200/50 dark:shadow-none">
      <CardContent className="p-4">
        <div className="flex items-center gap-3">
          <Avatar className="size-10">
            <AvatarImage src={img} alt={name} className="object-cover" />
            <AvatarFallback>{name[0]}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <figcaption className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-1">
              {name}
            </figcaption>
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400">{username}</p>
          </div>
        </div>
        <blockquote className="mt-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">"{body}"</blockquote>
      </CardContent>
    </Card>
  );
}

export function TestimonialsSection() {
  return (
    <section className="py-24 md:py-32 bg-white dark:bg-zinc-950 overflow-hidden">
      <div className="container mx-auto px-4 mb-16 text-center">
        <h2 className="text-3xl font-bold tracking-wide md:text-4xl lg:text-5xl text-slate-900 dark:text-white mb-4">
          Trusted by Thousands
        </h2>
        <p className="text-slate-500 text-base md:text-lg max-w-2xl mx-auto">
          Read what our patients have to say about their experience with Dr. Ashwin M Daware.
        </p>
      </div>

      <div className="flex justify-center w-full px-4">
        <div className="relative flex h-[600px] w-full max-w-[1000px] flex-row items-center justify-center overflow-hidden gap-4 [perspective:300px] rounded-3xl border border-slate-100 dark:border-zinc-800 bg-slate-50/50 dark:bg-zinc-900/20">
          <div
            className="flex flex-row items-center gap-4"
            style={{
              transform:
                'translateX(-100px) translateY(0px) translateZ(-100px) rotateX(20deg) rotateY(-10deg) rotateZ(20deg)',
            }}
          >
            {/* Vertical Marquee (downwards) */}
            <Marquee vertical pauseOnHover repeat={4} className="[--duration:50s]">
              {testimonials.map((review, i) => (
                <TestimonialCard key={`col1-${i}`} {...review} />
              ))}
            </Marquee>
            {/* Vertical Marquee (upwards) */}
            <Marquee vertical pauseOnHover reverse repeat={4} className="[--duration:60s] hidden sm:flex">
              {testimonials.map((review, i) => (
                <TestimonialCard key={`col2-${i}`} {...review} />
              ))}
            </Marquee>
            {/* Vertical Marquee (downwards) */}
            <Marquee vertical pauseOnHover repeat={4} className="[--duration:45s] hidden md:flex">
              {testimonials.map((review, i) => (
                <TestimonialCard key={`col3-${i}`} {...review} />
              ))}
            </Marquee>
            {/* Vertical Marquee (upwards) */}
            <Marquee vertical pauseOnHover reverse repeat={4} className="[--duration:55s] hidden lg:flex">
              {testimonials.map((review, i) => (
                <TestimonialCard key={`col4-${i}`} {...review} />
              ))}
            </Marquee>

            {/* Gradient overlays for vertical marquee */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-slate-50 dark:from-zinc-950"></div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-slate-50 dark:from-zinc-950"></div>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-slate-50 dark:from-zinc-950"></div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-slate-50 dark:from-zinc-950"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
