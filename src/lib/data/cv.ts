// CV data - experience, education, and skills

import type { Experience, Education, SkillGroup } from '$lib/types/cv';

export const experiences: Experience[] = [
	{
		company: 'Dolomist',
		role: 'iOS / visionOS Developer · Part-time, remote',
		period: 'Nov 2023 - Dec 2025',
		description: 'Building digital solutions for mountain exploration and outdoor activities. I followed the full cycle: analysis, design, prototyping, testing, and release.',
		technologies: ['Swift', 'SwiftUI', 'iOS', 'visionOS']
	},
	{
		company: 'MINDIT (startup)',
		role: 'Co-Founder / CTO · Part-time, remote',
		period: 'Sep 2022 - Mar 2025',
		description: 'Led research and development as Chief Technology Officer, overseeing both the technical strategy and the product implementation, and coordinating the development team.',
		technologies: ['Computer Science', 'JavaScript', 'Flutter SDK', 'Node.js']
	},
	{
		company: 'azzurrodigitale',
		role: 'Research and Development Intern · Padua, on-site',
		period: 'Sep 2023 - Apr 2024',
		description: 'Worked on R&D projects combining electronics, mechanics, and software, covering all phases: analysis, design, prototyping, testing, and validation.',
		technologies: ['Problem solving', 'JavaScript', 'Electronics', 'Prototyping']
	},
	{
		company: 'Amperry (startup)',
		role: 'Internship Development Team',
		period: '2021 - Present',
		description: 'Building cool IoT stuff and mobile apps! I get to work with Flutter, Node.js, and Google Cloud - basically my playground for turning ideas into reality.',
		technologies: ['Flutter SDK', 'Node.js', 'Google Cloud', 'IoT', 'Mobile Development'],
		achievements: [
			'Built the mobile app frontend and part of the IoT backend (yes, I do both!)',
			'Made different systems talk to each other (integration wizard, that\'s me)',
			'Helped plan and upgrade the entire software infrastructure (because someone had to do it)'
		]
	},
	{
		company: 'MINDIT (startup)',
		role: 'Internship Development Team',
		period: '2020 - 2021',
		description: 'My first real startup experience! Learned a ton about building products from scratch and making technical decisions that actually matter.',
		technologies: ['Flutter SDK', 'Node.js', 'Mobile App', 'Web Development'],
		achievements: [
			'Built both backend and frontend (mobile + web - full stack, baby!)',
			'Led a small team and gave feedback (turns out I\'m pretty good at this)',
			'Fixed issues faster than you can say "it works on my machine"'
		]
	}
];

export const education: Education[] = [
	{
		institution: 'University of Padua (ITALY)',
		degree: 'Master\'s Degree in Computer Engineering · 89/110',
		period: 'Completed',
		description: 'Completed the master\'s degree in Computer Engineering in Padua - from robots and hardware to software, systems and AI.',
		badge: {
			image: '/images/education/computer-engineering-masters.png',
			url: 'https://openbadges.bestr.it/public/assertions/J04WVPg1QPGeFB7VXUOU8A',
			alt: 'University of Padua — Computer Engineering master’s degree badge'
		},
		thesis: {
			title: 'EBL: Reinforcement Learning Based Battery Life Extension in Shared Power-Bank Fleets',
			companySupervisor: 'Ing. Marco Barbetta'
		}
	},
	{
		institution: 'University of Padua, Vicenza campus (ITALY)',
		degree: 'Bachelor\'s Degree in Mechatronic Engineering · 90/110',
		period: 'From 2020 · Completed',
		description: 'Completed the bachelor\'s degree in Mechatronic Engineering in Vicenza - where robots, code, and hardware meet.',
		badge: {
			image: '/images/education/mechatronic-engineering-bachelors.png',
			url: 'https://openbadges.bestr.it/public/assertions/J04WVPg1QPGeFB7VXUOU8A',
			alt: 'University of Padua — Ingegneria Meccatronica bachelor’s degree badge'
		},
		thesis: {
			title: 'Caratterizzazione dell’Impedenza di Uscita in Batterie di Ultima Generazione tramite Analisi LCR',
			academicSupervisor: 'Prof. Alessandro Sona',
			companySupervisor: 'Ing. Marco Barbetta'
		}
	},
	{
		institution: 'Classical High School, Venice, Italy',
		degree: 'Classical High School Diploma',
		period: '2015 - 2020',
		description: 'Graduated from classical high school in beautiful Venice. Yes, I can read Latin, but I prefer reading code now.'
	}
];

export const skills: SkillGroup[] = [
	{ category: 'Coding', items: ['Dart', 'TypeScript', 'C/C++', 'SQL', 'Python', 'Docker', 'HTML', 'JavaScript', 'bash'] },
	{ category: 'Framework/SDK/Tools', items: ['Flutter SDK', 'Node.js', 'Google Cloud', 'MQTT', 'LabVIEW', 'TensorFlow', 'pandas', 'Linux', 'SwiftUI'] },
	{ category: 'Manufacturing', items: ['CAD Software', 'Circuit design (PCB)', '3D Printing (FFF)', 'Laser cutting', 'Electrode welding', 'CNC milling'] },
	{ category: 'Languages', items: ['Italian (native)', 'English (B2)', 'German (A1)'] }
];
