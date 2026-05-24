'use client';

import { MapPin, Clock, IndianRupee } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { FeatureCard } from '@/components/ui/grid-feature-cards';

const features = [
	{
		title: 'Whitefield Main Branch',
		icon: MapPin,
		description: '183, Sri Sai Harsha Tower, 1st/2nd Floor, Above Dr. Lal PathLabs, Whitefield Main Rd, Bengaluru 560066. (Opp. Forum Neighborhood Mall)',
	},
	{
		title: 'Gunjur Branch',
		icon: MapPin,
		description: 'SKY Medical Corporation, Gunjur Main Road, Bengaluru. (By Scheduled Appointment Only)',
	},
	{
		title: 'Myhna Square Branch',
		icon: MapPin,
		description: 'No. 24, Myhna Square, 1st Floor, D Block, Apple City, Bengaluru. (By Scheduled Appointment Only)',
	},
	{
		title: 'Spice Garden Branch',
		icon: MapPin,
		description: 'Spice Garden Layout, Marathahalli/ Whitefield Area, Bengaluru. (By Scheduled Appointment Only)',
	},
	{
		title: 'Standard Availability',
		icon: Clock,
		description: 'Main Branch: Mon - Thu, Sat: 05:00 PM - 08:00 PM; Sunday: 10:00 AM - 01:00 PM.',
	},
	{
		title: 'Pricing Transparency',
		icon: IndianRupee,
		description: 'Base consultation starts at ₹800 at standalone primary branches, subject to hospital-specific tariffs for corporate visit slots.',
	},
];

type ViewAnimationProps = {
	delay?: number;
	className?: React.ComponentProps<typeof motion.div>['className'];
	children: React.ReactNode;
};

function AnimatedContainer({ className, delay = 0.1, children }: ViewAnimationProps) {
	const shouldReduceMotion = useReducedMotion();

	if (shouldReduceMotion) {
		return <div className={className}>{children}</div>;
	}

	return (
		<motion.div
			initial={{ filter: 'blur(4px)', translateY: -8, opacity: 0 }}
			whileInView={{ filter: 'blur(0px)', translateY: 0, opacity: 1 }}
			viewport={{ once: true }}
			transition={{ delay, duration: 0.8 }}
			className={className}
		>
			{children}
		</motion.div>
	);
}

export function ClinicLocations() {
	return (
		<section className="py-24 md:py-32 bg-zinc-50 dark:bg-zinc-950 pb-40">
			<div className="mx-auto w-full max-w-6xl space-y-16 px-4">
				
        {/* Header */}
        <AnimatedContainer className="mx-auto max-w-3xl text-center">
					<h2 className="text-3xl font-bold tracking-wide text-balance md:text-4xl lg:text-5xl xl:font-extrabold text-slate-900 dark:text-white">
						Where Dr. Daware Practices
					</h2>
					<p className="text-slate-500 mt-4 text-base tracking-wide text-balance md:text-lg">
						Find accessible, world-class cardiology care at our dedicated primary clinics and corporate branches across Bengaluru.
					</p>
				</AnimatedContainer>

        {/* Feature Grid */}
				<AnimatedContainer
					delay={0.3}
					className="grid grid-cols-1 divide-x divide-y divide-slate-200 dark:divide-zinc-800 border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden sm:grid-cols-2 md:grid-cols-3 shadow-xl shadow-slate-200/50 dark:shadow-none"
				>
					{features.map((feature, i) => (
						<FeatureCard key={i} feature={feature} />
					))}
				</AnimatedContainer>

			</div>
		</section>
	);
}
