// German is the source text. The other languages must have exactly the
// same shape: TypeScript reports any key that is missing there.
export const de = {
	meta: {
		title: 'Avantiris | Think Tank für KI und die Zukunft der Gesellschaft',
		description:
			'Unabhängiger, gemeinnütziger Think Tank. Wir erforschen, wie Sprachmodelle die Schweiz verändern.',
		// Language tag for link previews (Open Graph).
		locale: 'de_CH',
		keywords: [
			'Avantiris',
			'Think Tank',
			'Denkfabrik',
			'künstliche Intelligenz',
			'KI',
			'Sprachmodelle',
			'LLM',
			'Zukunft der Arbeit',
			'Automatisierung',
			'Gesellschaft',
			'Schweiz',
			'Thun'
		]
	},
	slogan: 'Think Tank für KI und die Zukunft der Gesellschaft',
	nav: {
		home: 'Start',
		projects: 'Projekte',
		language: 'Sprache'
	},
	epochs: {
		// The timeline below the opening screen, in order. The last one is the open question.
		stages: [
			{ year: '−10 000', label: 'Acker', text: 'Arbeit ist Handarbeit.' },
			{ year: '1800', label: 'Fabrik', text: 'Maschinen übernehmen die Kraft.' },
			{ year: '1970', label: 'Büro', text: 'Die Arbeit wandert in den Kopf.' },
			{ year: '2022', label: 'Modell', text: 'Sprachmodelle übernehmen Kopfarbeit.' },
			{ year: '20??', label: 'Offen', text: 'Und was macht dann der Mensch?' }
		]
	},
	mission: {
		label: 'Auftrag',
		title: 'Was machen Sprachmodelle mit der Schweiz?',
		paragraphs: [
			'Avantiris ist ein unabhängiger, gemeinnütziger Think Tank.',
			'Wir erheben Daten, vergleichen Perspektiven und veröffentlichen die Ergebnisse.'
		]
	},
	programmes: {
		label: 'Programme',
		title: 'Drei Programme.',
		items: [
			{
				title: 'Arbeit im Wandel',
				horizon: 'kurz- bis mittelfristig',
				method: 'empirisch',
				text: 'Welche Arbeit übernehmen Sprachmodelle, und welche entsteht neu?'
			},
			{
				title: 'Szenarien',
				horizon: 'mittel- bis langfristig',
				method: 'szenariobasiert',
				text: 'Wie sieht eine Wirtschaft aus, in der Arbeit automatisiert ist?'
			},
			{
				title: 'Mensch und Sinn',
				horizon: 'langfristig',
				method: 'philosophisch',
				text: 'Worin findet der Mensch Sinn, wenn Maschinen arbeiten?'
			}
		]
	},
	approach: {
		label: 'Arbeitsweise',
		title: 'So arbeiten wir.',
		items: [
			{ title: 'Forschen', text: 'Analysen und Studien.' },
			{ title: 'Vermitteln', text: 'Vorträge und Kurse.' },
			{ title: 'Austauschen', text: 'Mit Bevölkerung, Wissenschaft, Wirtschaft und Politik.' },
			{ title: 'Zusammenarbeiten', text: 'Mit verwandten Organisationen.' },
			{ title: 'Stellung nehmen', text: 'Sachlich und unabhängig.' }
		]
	},
	association: {
		label: 'Verein',
		title: 'Unabhängig und gemeinnützig.',
		facts: [
			{ term: 'Rechtsform', text: 'Verein nach Art. 60 ff. ZGB' },
			{ term: 'Sitz', text: 'Thun' },
			{ term: 'Zweck', text: 'Gemeinnützig, ohne Gewinnabsicht' },
			{ term: 'Haltung', text: 'Politisch und konfessionell neutral' },
			{
				term: 'Transparenz',
				text: 'Zuwendungen juristischer Personen über CHF 5’000 pro Jahr legen wir offen.'
			}
		],
		membershipTitle: 'Mitglied werden',
		membership:
			'Wer den Vereinszweck unterstützt, kann Aktiv- oder Fördermitglied werden. Gesuche schriftlich an den Vorstand.',
		contact: 'Kontakt',
		statutes: 'Statuten (PDF)'
	},
	// The projects page. The projects themselves come from GitHub (src/lib/server/github.ts).
	projects: {
		meta: {
			title: 'Projekte | Avantiris',
			description:
				'Software, vollständig von Sprachmodellen gebaut. Versuche, um ihre Grenzen zu finden. Frei verfügbar, ohne Gewähr.'
		},
		label: 'Projekte',
		title: 'Wo liegt die Grenze?',
		lead: 'Um zu wissen, was KI heute kann, lassen wir Sprachmodelle ganze Software bauen.',
		principlesLabel: 'Einordnung',
		principlesTitle: 'Was diese Projekte sind.',
		principles: [
			{
				title: 'Keine Empfehlung',
				text: 'Wir sehen darin weder die Zukunft noch das Richtige. Wir suchen die Grenze.'
			},
			{
				title: 'Keine klassische Open Source',
				text: 'Frei lizenziert, aber nicht vergleichbar mit jahrelanger Arbeit von Menschen.'
			},
			{
				title: 'Ohne Gewähr',
				text: 'Der Code kann Fehler enthalten. Nutzung auf eigene Verantwortung.'
			}
		],
		listLabel: 'Versuche',
		listTitle: 'Die Projekte.',
		open: 'Öffnen',
		source: 'Quellcode',
		empty: 'Zurzeit sind keine Projekte veröffentlicht.',
		all: 'Alle auf GitHub'
	}
};
