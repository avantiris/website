// German is the source text. The other languages must have exactly the
// same shape: TypeScript reports any key that is missing there.
export const de = {
	meta: {
		title: 'Avantiris | Think Tank für KI und die Zukunft der Gesellschaft',
		description:
			'Unabhängiger, gemeinnütziger Think Tank. Wir erforschen, wie grosse Sprachmodelle Arbeit und Zusammenleben in der Schweiz verändern.',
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
		programmes: 'Programme',
		approach: 'Arbeitsweise',
		association: 'Verein',
		projects: 'Projekte',
		language: 'Sprache'
	},
	epochs: {
		// The timeline below the opening screen, in order. The last one is the open question.
		stages: [
			{ year: '−10 000', label: 'Acker', text: 'Arbeit ist Handarbeit.' },
			{ year: '1800', label: 'Fabrik', text: 'Maschinen übernehmen die Kraft.' },
			{ year: '1970', label: 'Büro', text: 'Die Arbeit wandert in den Kopf.' },
			{ year: '2022', label: 'Modell', text: 'Sprachmodelle übernehmen erste Kopfarbeit.' },
			{ year: '20??', label: 'Offen', text: 'Und was macht dann der Mensch?' }
		]
	},
	mission: {
		label: 'Auftrag',
		title: 'Wir untersuchen, was Sprachmodelle mit der Schweiz machen.',
		paragraphs: [
			'Avantiris ist ein unabhängiger, gemeinnütziger Think Tank. Wir erforschen, wie grosse Sprachmodelle Arbeit, Wirtschaft und Zusammenleben in der Schweiz verändern.',
			'Wir erheben Daten, vergleichen Perspektiven und veröffentlichen, was wir herausfinden.'
		]
	},
	programmes: {
		label: 'Programme',
		title: 'Drei Programme, drei Zeithorizonte.',
		items: [
			{
				title: 'Arbeit im Wandel',
				horizon: 'kurz- bis mittelfristig',
				method: 'empirisch',
				text: 'Wir erheben, welche Tätigkeiten Sprachmodelle in der Schweiz übernehmen, welche Berufe sich wandeln und wo neue Aufgaben entstehen.'
			},
			{
				title: 'Szenarien',
				horizon: 'mittel- bis langfristig',
				method: 'empirisch, in Szenarien',
				text: 'Wir entwickeln Szenarien für eine Wirtschaft und Gesellschaft, in der körperliche und geistige Arbeit automatisiert ist.'
			},
			{
				title: 'Mensch und Sinn',
				horizon: 'langfristig',
				method: 'philosophisch',
				text: 'Was tut der Mensch, wenn Maschinen die Arbeit erledigen, und worin findet er Sinn?'
			}
		]
	},
	approach: {
		label: 'Arbeitsweise',
		title: 'So arbeiten wir.',
		items: [
			{ title: 'Forschen', text: 'Analysen, Studien und Lösungsansätze.' },
			{ title: 'Vermitteln', text: 'Veranstaltungen, Vorträge und Kurse.' },
			{
				title: 'Austauschen',
				text: 'Dialog mit Bevölkerung, Bildung, Wissenschaft, Wirtschaft, Politik und Behörden.'
			},
			{ title: 'Zusammenarbeiten', text: 'Mit Organisationen, die ähnliche Ziele verfolgen.' },
			{
				title: 'Stellung nehmen',
				text: 'Sachlich und parteipolitisch unabhängig, etwa in Vernehmlassungen.'
			}
		]
	},
	association: {
		label: 'Verein',
		title: 'Unabhängig und gemeinnützig.',
		facts: [
			{ term: 'Rechtsform', text: 'Verein nach Art. 60 ff. ZGB' },
			{ term: 'Sitz', text: 'Thun' },
			{ term: 'Zweck', text: 'Ausschliesslich gemeinnützig, ohne Gewinnabsicht' },
			{ term: 'Haltung', text: 'Parteipolitisch und konfessionell neutral' },
			{
				term: 'Transparenz',
				text: 'Zuwendungen juristischer Personen über CHF 5’000 pro Jahr stehen im Jahresbericht.'
			}
		],
		membershipTitle: 'Mitglied werden',
		membership:
			'Jede natürliche oder juristische Person, die den Vereinszweck unterstützt, kann Aktivmitglied mit Stimmrecht oder Fördermitglied werden. Gesuche gehen schriftlich an den Vorstand.',
		contact: 'Kontakt',
		statutes: 'Statuten (PDF)'
	},
	// The projects page. The projects themselves come from GitHub (src/lib/server/github.ts).
	projects: {
		meta: {
			title: 'Projekte | Avantiris',
			description:
				'Wir lassen Sprachmodelle vollständige Software bauen, um ihre Grenzen zu finden. Die Ergebnisse sind frei verfügbar, als Versuche und ohne Gewähr.'
		},
		label: 'Projekte',
		title: 'Wir testen, wo die Grenze liegt.',
		lead: 'Um über KI zu diskutieren, muss man wissen, was sie heute kann. Deshalb lassen wir Sprachmodelle vollständige Software bauen. Menschen geben die Spezifikation vor, den Code schreiben die Modelle. Das nennt man auch «Vibe Coding».',
		principlesLabel: 'Einordnung',
		principlesTitle: 'Was diese Projekte sind.',
		principles: [
			{
				title: 'Keine Empfehlung',
				text: 'Wir empfehlen nicht, Software so zu entwickeln, und sehen darin weder die Zukunft noch das Richtige. Die Projekte zeigen, wie weit heutige Modelle kommen und wo sie scheitern.'
			},
			{
				title: 'Keine klassische Open Source',
				text: 'Der Code ist frei lizenziert, damit alle ihn prüfen, nutzen und kritisieren können. Er ist nicht vergleichbar mit Projekten, in denen jahrelange Arbeit von Menschen steckt.'
			},
			{
				title: 'Ohne Gewähr',
				text: 'Der Code stammt von Sprachmodellen und wurde nicht Zeile für Zeile geprüft. Er kann Fehler enthalten oder Daten verlieren. Nutzung auf eigene Verantwortung.'
			}
		],
		listLabel: 'Versuche',
		listTitle: 'Die Projekte.',
		open: 'Öffnen',
		source: 'Quellcode',
		empty: 'Zurzeit sind keine Projekte veröffentlicht.',
		note: 'Diese Liste wird beim Bau der Website von GitHub gelesen.',
		all: 'Alle Repositories auf GitHub'
	},
	footer: {
		top: 'Nach oben'
	}
};
