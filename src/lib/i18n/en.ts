import type { Messages } from './index.ts';

export const en: Messages = {
	meta: {
		title: 'Avantiris | Think tank for AI and the future of society',
		description:
			'Independent, non-profit Swiss think tank. We study how large language models are changing work and life in Switzerland.',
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
		programmes: 'Programmes',
		approach: 'Approach',
		association: 'Association',
		projects: 'Projects',
		language: 'Language'
	},
	epochs: {
		stages: [
			{ year: '−10 000', label: 'Field', text: 'Work is done by hand.' },
			{ year: '1800', label: 'Factory', text: 'Machines take over the muscle.' },
			{ year: '1970', label: 'Office', text: 'Work moves into the head.' },
			{ year: '2022', label: 'Model', text: 'Language models take on the first knowledge work.' },
			{ year: '20??', label: 'Open', text: 'And what will people do then?' }
		]
	},
	mission: {
		label: 'Mission',
		title: 'We study what language models are doing to Switzerland.',
		paragraphs: [
			'Avantiris is an independent, non-profit think tank. We research how large language models are changing work, the economy and life in Switzerland.',
			'We collect data, compare perspectives and publish what we find.'
		]
	},
	programmes: {
		label: 'Programmes',
		title: 'Three programmes, three time horizons.',
		items: [
			{
				title: 'Work in transition',
				horizon: 'short to medium term',
				method: 'empirical',
				text: 'We measure which tasks language models take on in Switzerland, which occupations are shifting and where new tasks emerge.'
			},
			{
				title: 'Scenarios',
				horizon: 'medium to long term',
				method: 'empirical, scenario-based',
				text: 'We develop scenarios for an economy and society in which physical and mental work is automated.'
			},
			{
				title: 'Humans and meaning',
				horizon: 'long term',
				method: 'philosophical',
				text: 'What do people do when machines do the work, and where do they find meaning?'
			}
		]
	},
	approach: {
		label: 'Approach',
		title: 'How we work.',
		items: [
			{ title: 'Research', text: 'Analyses, studies and proposed solutions.' },
			{ title: 'Educate', text: 'Events, talks and courses.' },
			{
				title: 'Exchange',
				text: 'Dialogue with the public, education, science, business, politics and authorities.'
			},
			{ title: 'Collaborate', text: 'With organisations that pursue similar goals.' },
			{
				title: 'Take a position',
				text: 'Factual and independent of party politics, for example in public consultations.'
			}
		]
	},
	association: {
		label: 'Association',
		title: 'Independent and non-profit.',
		facts: [
			{ term: 'Legal form', text: 'Association under Art. 60 ff. of the Swiss Civil Code' },
			{ term: 'Seat', text: 'Thun, Switzerland' },
			{ term: 'Purpose', text: 'Exclusively charitable, not for profit' },
			{ term: 'Stance', text: 'Neutral in party politics and religion' },
			{
				term: 'Transparency',
				text: 'Contributions from legal entities above CHF 5,000 per year appear in the annual report.'
			}
		],
		membershipTitle: 'Become a member',
		membership:
			'Any natural or legal person who supports the association’s purpose can join as an active member with voting rights or as a supporting member. Applications go to the board in writing.',
		contact: 'Contact',
		statutes: 'Statutes (PDF, German)'
	},
	projects: {
		meta: {
			title: 'Projects | Avantiris',
			description:
				'We have language models build complete software to find their limits. The results are freely available, as experiments and without warranty.'
		},
		label: 'Projects',
		title: 'We test where the edge is.',
		lead: 'To discuss AI, you have to know what it can do today. So we have language models build complete software. People set the specification, the models write the code. This is also called “vibe coding”.',
		principlesLabel: 'In context',
		principlesTitle: 'What these projects are.',
		principles: [
			{
				title: 'Not a recommendation',
				text: 'We do not recommend building software this way, and we see it as neither the future nor the right thing. The projects show how far today’s models get and where they fail.'
			},
			{
				title: 'Not classic open source',
				text: 'The code is freely licensed so that anyone can inspect, use and criticise it. It is not comparable to projects that hold years of human work.'
			},
			{
				title: 'No warranty',
				text: 'The code was written by language models and not reviewed line by line. It may contain errors or lose data. Use at your own risk.'
			}
		],
		listLabel: 'Experiments',
		listTitle: 'The projects.',
		open: 'Open',
		source: 'Source code',
		empty: 'No projects are published at the moment.',
		note: 'This list is read from GitHub when the website is built.',
		all: 'All repositories on GitHub'
	},
	footer: {
		top: 'Back to top'
	}
};
