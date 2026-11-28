import type { Messages } from './index.ts';

export const en: Messages = {
	meta: {
		title: 'Avantiris | Think tank for AI and the future of society',
		description:
			'Independent, non-profit Swiss think tank. We study how language models are changing Switzerland.',
		locale: 'en_GB',
		keywords: [
			'Avantiris',
			'think tank',
			'artificial intelligence',
			'AI',
			'large language models',
			'LLM',
			'future of work',
			'automation',
			'society',
			'Switzerland',
			'Thun'
		]
	},
	slogan: 'Think tank for AI and the future of society',
	nav: {
		home: 'Home',
		projects: 'Projects',
		language: 'Language'
	},
	epochs: {
		stages: [
			{ year: '−10 000', label: 'Field', text: 'Work is done by hand.' },
			{ year: '1800', label: 'Factory', text: 'Machines take over the muscle.' },
			{ year: '1970', label: 'Office', text: 'Work moves into the head.' },
			{ year: '2022', label: 'Model', text: 'Language models take on knowledge work.' },
			{ year: '20??', label: 'Open', text: 'And what will people do then?' }
		]
	},
	mission: {
		label: 'Mission',
		title: 'What are language models doing to Switzerland?',
		paragraphs: [
			'Avantiris is an independent, non-profit think tank.',
			'We collect data, compare perspectives and publish what we find.'
		]
	},
	programmes: {
		label: 'Programmes',
		title: 'Three programmes.',
		items: [
			{
				title: 'Work in transition',
				horizon: 'short to medium term',
				method: 'empirical',
				text: 'Which work do language models take over, and which is new?'
			},
			{
				title: 'Scenarios',
				horizon: 'medium to long term',
				method: 'scenario-based',
				text: 'What does an economy look like when work is automated?'
			},
			{
				title: 'Humans and meaning',
				horizon: 'long term',
				method: 'philosophical',
				text: 'Where do people find meaning when machines do the work?'
			}
		]
	},
	approach: {
		label: 'Approach',
		title: 'How we work.',
		items: [
			{ title: 'Research', text: 'Analyses and studies.' },
			{ title: 'Educate', text: 'Talks and courses.' },
			{ title: 'Exchange', text: 'With the public, science, business and politics.' },
			{ title: 'Collaborate', text: 'With like-minded organisations.' },
			{ title: 'Take a position', text: 'Factual and non-partisan.' }
		]
	},
	association: {
		label: 'Association',
		title: 'Independent and non-profit.',
		facts: [
			{ term: 'Legal form', text: 'Association under Art. 60 ff. Swiss Civil Code' },
			{ term: 'Seat', text: 'Thun, Switzerland' },
			{ term: 'Purpose', text: 'Charitable, not for profit' },
			{ term: 'Stance', text: 'Politically and religiously neutral' },
			{
				term: 'Transparency',
				text: 'We disclose contributions from legal entities above CHF 5,000 per year.'
			}
		],
		membershipTitle: 'Become a member',
		membership:
			'Anyone who supports our purpose can join as an active or supporting member. Apply to the board in writing.',
		contact: 'Contact',
		statutes: 'Statutes (PDF, German)'
	},
	projects: {
		meta: {
			title: 'Projects | Avantiris',
			description:
				'Software built entirely by language models. Experiments to find their limits. Freely available, no warranty.'
		},
		label: 'Projects',
		title: 'Where is the edge?',
		lead: 'To know what AI can do today, we have language models build entire software.',
		principlesLabel: 'In context',
		principlesTitle: 'What these projects are.',
		principles: [
			{
				title: 'Not a recommendation',
				text: 'We see it as neither the future nor the right thing. We are looking for the edge.'
			},
			{
				title: 'Not classic open source',
				text: 'Freely licensed, but not comparable to years of human work.'
			},
			{
				title: 'No warranty',
				text: 'The code may contain errors. Use at your own risk.'
			}
		],
		listLabel: 'Experiments',
		listTitle: 'The projects.',
		open: 'Open',
		source: 'Source code',
		empty: 'No projects are published at the moment.',
		all: 'All on GitHub'
	}
};
