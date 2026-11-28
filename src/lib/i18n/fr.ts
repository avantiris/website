import type { Messages } from './index.ts';

// French punctuation needs a space before ? ! ; : and inside « ». They are
// written as   (narrow) and   so that a line never breaks there.
export const fr: Messages = {
	meta: {
		title: 'Avantiris | Think tank pour l’IA et l’avenir de la société',
		description:
			'Think tank suisse indépendant et d’utilité publique. Nous étudions comment les grands modèles de langage transforment le travail et la vie en Suisse.',
		locale: 'fr_CH',
		keywords: [
			'Avantiris',
			'think tank',
			'laboratoire d’idées',
			'intelligence artificielle',
			'IA',
			'grands modèles de langage',
			'LLM',
			'avenir du travail',
			'automatisation',
			'société',
			'Suisse',
			'Thoune'
		]
	},
	slogan: 'Think tank pour l’IA et l’avenir de la société',
	nav: {
		programmes: 'Programmes',
		approach: 'Méthode',
		association: 'Association',
		projects: 'Projets',
		language: 'Langue'
	},
	epochs: {
		stages: [
			{ year: '−10 000', label: 'Champ', text: 'Le travail se fait à la main.' },
			{ year: '1800', label: 'Usine', text: 'Les machines fournissent la force.' },
			{ year: '1970', label: 'Bureau', text: 'Le travail passe dans la tête.' },
			{
				year: '2022',
				label: 'Modèle',
				text: 'Les modèles de langage assument les premières tâches intellectuelles.'
			},
			{ year: '20??', label: 'Ouvert', text: 'Et que fait alors l’être humain ?' }
		]
	},
	mission: {
		label: 'Mission',
		title: 'Nous étudions ce que les modèles de langage font à la Suisse.',
		paragraphs: [
			'Avantiris est un think tank indépendant et d’utilité publique. Nous étudions comment les grands modèles de langage transforment le travail, l’économie et la vie en Suisse.',
			'Nous collectons des données, comparons les points de vue et publions ce que nous découvrons.'
		]
	},
	programmes: {
		label: 'Programmes',
		title: 'Trois programmes, trois horizons.',
		items: [
			{
				title: 'Le travail en mutation',
				horizon: 'court à moyen terme',
				method: 'empirique',
				text: 'Nous relevons quelles tâches les modèles de langage assument en Suisse, quels métiers se transforment et où de nouvelles tâches apparaissent.'
			},
			{
				title: 'Scénarios',
				horizon: 'moyen à long terme',
				method: 'empirique, par scénarios',
				text: 'Nous élaborons des scénarios pour une économie et une société où le travail physique et intellectuel est automatisé.'
			},
			{
				title: 'L’humain et le sens',
				horizon: 'long terme',
				method: 'philosophique',
				text: 'Que fait l’être humain lorsque les machines accomplissent le travail, et où trouve-t-il du sens ?'
			}
		]
	},
	approach: {
		label: 'Méthode',
		title: 'Notre façon de travailler.',
		items: [
			{ title: 'Rechercher', text: 'Analyses, études et pistes de solution.' },
			{ title: 'Transmettre', text: 'Événements, conférences et cours.' },
			{
				title: 'Échanger',
				text: 'Dialogue avec la population, la formation, la science, l’économie, la politique et les autorités.'
			},
			{ title: 'Collaborer', text: 'Avec des organisations qui poursuivent des buts similaires.' },
			{
				title: 'Prendre position',
				text: 'De manière factuelle et indépendante des partis, par exemple lors de consultations.'
			}
		]
	},
	association: {
		label: 'Association',
		title: 'Indépendante et d’utilité publique.',
		facts: [
			{ term: 'Forme juridique', text: 'Association au sens des art. 60 ss CC' },
			{ term: 'Siège', text: 'Thoune, Suisse' },
			{ term: 'But', text: 'Exclusivement d’utilité publique, sans but lucratif' },
			{ term: 'Position', text: 'Neutre sur les plans politique et confessionnel' },
			{
				term: 'Transparence',
				text: 'Les contributions de personnes morales supérieures à CHF 5’000 par an figurent dans le rapport annuel.'
			}
		],
		membershipTitle: 'Devenir membre',
		membership:
			'Toute personne physique ou morale qui soutient le but de l’association peut devenir membre actif avec droit de vote ou membre de soutien. Les demandes sont adressées par écrit au comité.',
		contact: 'Contact',
		statutes: 'Statuts (PDF, en allemand)'
	},
	projects: {
		meta: {
			title: 'Projets | Avantiris',
			description:
				'Nous faisons construire des logiciels complets par des modèles de langage pour trouver leurs limites. Les résultats sont librement disponibles, comme expériences et sans garantie.'
		},
		label: 'Projets',
		title: 'Nous testons où se situe la limite.',
		lead: 'Pour débattre de l’IA, il faut savoir ce dont elle est capable aujourd’hui. Nous faisons donc construire des logiciels complets par des modèles de langage. Des personnes fixent la spécification, les modèles écrivent le code. On appelle aussi cela le « vibe coding ».',
		principlesLabel: 'Mise en contexte',
		principlesTitle: 'Ce que sont ces projets.',
		principles: [
			{
				title: 'Pas une recommandation',
				text: 'Nous ne recommandons pas de développer des logiciels ainsi et n’y voyons ni l’avenir ni la bonne voie. Les projets montrent jusqu’où vont les modèles actuels et où ils échouent.'
			},
			{
				title: 'Pas de l’open source classique',
				text: 'Le code est sous licence libre afin que chacun puisse l’examiner, l’utiliser et le critiquer. Il n’est pas comparable aux projets qui renferment des années de travail humain.'
			},
			{
				title: 'Sans garantie',
				text: 'Le code a été écrit par des modèles de langage et n’a pas été relu ligne par ligne. Il peut contenir des erreurs ou perdre des données. Utilisation à vos propres risques.'
			}
		],
		listLabel: 'Expériences',
		listTitle: 'Les projets.',
		open: 'Ouvrir',
		source: 'Code source',
		empty: 'Aucun projet n’est publié pour le moment.',
		note: 'Cette liste est lue sur GitHub lors de la construction du site.',
		all: 'Tous les dépôts sur GitHub'
	},
	footer: {
		top: 'Haut de page'
	}
};
