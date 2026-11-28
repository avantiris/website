import type { Messages } from './index.ts';

// French punctuation needs a narrow space before ? ! ; and :. It is written
// as   so that a line never breaks there.
export const fr: Messages = {
	meta: {
		title: 'Avantiris | Think tank pour l’IA et l’avenir de la société',
		description:
			'Think tank suisse indépendant et d’utilité publique. Nous étudions comment les modèles de langage transforment la Suisse.',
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
		home: 'Accueil',
		projects: 'Projets',
		language: 'Langue'
	},
	epochs: {
		stages: [
			{ year: '−10 000', label: 'Champ', text: 'Le travail se fait à la main.' },
			{ year: '1800', label: 'Usine', text: 'Les machines fournissent la force.' },
			{ year: '1970', label: 'Bureau', text: 'Le travail passe dans la tête.' },
			{ year: '2022', label: 'Modèle', text: 'Les modèles de langage assument du travail intellectuel.' },
			{ year: '20??', label: 'Ouvert', text: 'Et que fait alors l’être humain ?' }
		]
	},
	mission: {
		label: 'Mission',
		title: 'Que font les modèles de langage à la Suisse ?',
		paragraphs: [
			'Avantiris est un think tank indépendant et d’utilité publique.',
			'Nous collectons des données, comparons les points de vue et publions nos résultats.'
		]
	},
	programmes: {
		label: 'Programmes',
		title: 'Trois programmes.',
		items: [
			{
				title: 'Le travail en mutation',
				horizon: 'court à moyen terme',
				method: 'empirique',
				text: 'Quel travail les modèles de langage reprennent-ils, et lequel apparaît ?'
			},
			{
				title: 'Scénarios',
				horizon: 'moyen à long terme',
				method: 'par scénarios',
				text: 'À quoi ressemble une économie où le travail est automatisé ?'
			},
			{
				title: 'L’humain et le sens',
				horizon: 'long terme',
				method: 'philosophique',
				text: 'Où l’être humain trouve-t-il du sens quand les machines travaillent ?'
			}
		]
	},
	approach: {
		label: 'Méthode',
		title: 'Notre façon de travailler.',
		items: [
			{ title: 'Rechercher', text: 'Analyses et études.' },
			{ title: 'Transmettre', text: 'Conférences et cours.' },
			{ title: 'Échanger', text: 'Avec la population, la science, l’économie et la politique.' },
			{ title: 'Collaborer', text: 'Avec des organisations proches.' },
			{ title: 'Prendre position', text: 'De manière factuelle et indépendante.' }
		]
	},
	association: {
		label: 'Association',
		title: 'Indépendante et d’utilité publique.',
		facts: [
			{ term: 'Forme juridique', text: 'Association au sens des art. 60 ss CC' },
			{ term: 'Siège', text: 'Thoune, Suisse' },
			{ term: 'But', text: 'D’utilité publique, sans but lucratif' },
			{ term: 'Position', text: 'Neutre sur les plans politique et confessionnel' },
			{
				term: 'Transparence',
				text: 'Nous publions les contributions de personnes morales supérieures à CHF 5’000 par an.'
			}
		],
		membershipTitle: 'Devenir membre',
		membership:
			'Quiconque soutient le but de l’association peut devenir membre actif ou membre de soutien. Demande écrite au comité.',
		contact: 'Contact',
		statutes: 'Statuts (PDF, en allemand)'
	},
	projects: {
		meta: {
			title: 'Projets | Avantiris',
			description:
				'Des logiciels entièrement construits par des modèles de langage. Des expériences pour trouver leurs limites. Librement disponibles, sans garantie.'
		},
		label: 'Projets',
		title: 'Où est la limite ?',
		lead: 'Pour savoir ce que l’IA sait faire aujourd’hui, nous faisons construire des logiciels entiers par des modèles de langage.',
		principlesLabel: 'Mise en contexte',
		principlesTitle: 'Ce que sont ces projets.',
		principles: [
			{
				title: 'Pas une recommandation',
				text: 'Nous n’y voyons ni l’avenir ni la bonne voie. Nous cherchons la limite.'
			},
			{
				title: 'Pas de l’open source classique',
				text: 'Sous licence libre, mais sans comparaison avec des années de travail humain.'
			},
			{
				title: 'Sans garantie',
				text: 'Le code peut contenir des erreurs. Utilisation à vos propres risques.'
			}
		],
		listLabel: 'Expériences',
		listTitle: 'Les projets.',
		open: 'Ouvrir',
		source: 'Code source',
		empty: 'Aucun projet n’est publié pour le moment.',
		all: 'Tout sur GitHub'
	}
};
