import type { Messages } from './index.ts';

// French punctuation needs a space before ? ! ; : and inside « ». They are
// written as   (narrow) and   so that a line never breaks there.
export const fr: Messages = {
	meta: {
		title: 'Avantiris – Think tank pour l’IA et l’avenir de la société',
		description:
			'Avantiris est un think tank suisse indépendant et d’utilité publique. Nous étudions comment les grands modèles de langage transforment le travail et la vie en société en Suisse.',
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
		title: 'Nous étudions ce que les grands modèles de langage font à la Suisse.',
		paragraphs: [
			'Avantiris est un think tank suisse indépendant et d’utilité publique. Nous étudions comment l’intelligence artificielle – en premier lieu les grands modèles de langage (LLM) – transforme le travail, l’économie et la vie en société en Suisse.',
			'Pour cela, nous collectons des données, confrontons différents points de vue et pensons les évolutions possibles jusqu’au bout : des changements des prochaines années à la question de ce que fait l’être humain dans un monde largement automatisé. Ce que nous découvrons, nous le publions.'
		]
	},
	programmes: {
		label: 'Programmes',
		title: 'Trois programmes, trois horizons temporels.',
		items: [
			{
				title: 'Le travail en mutation',
				horizon: 'court à moyen terme',
				method: 'empirique',
				text: 'Nous relevons comment le travail rémunéré évolue en Suisse, aujourd’hui et dans les années à venir : quelles tâches les modèles de langage assument déjà, quels métiers se transforment et où de nouvelles tâches apparaissent.'
			},
			{
				title: 'Scénarios',
				horizon: 'moyen à long terme',
				method: 'empirique, par scénarios',
				text: 'Que se passe-t-il lorsque le travail physique et intellectuel est automatisé ? Sur une base empirique, nous élaborons des scénarios d’avenir possibles pour l’économie et la société et examinons ce qu’ils signifieraient pour la Suisse.'
			},
			{
				title: 'L’humain et le sens',
				horizon: 'long terme',
				method: 'philosophique',
				text: 'Que fait l’être humain lorsque les machines accomplissent le travail ? Où trouve-t-il du sens ? Et comment devons-nous changer en tant que société ? Ce programme quitte le terrain empirique et pose les questions de fond.'
			}
		]
	},
	approach: {
		label: 'Méthode',
		title: 'Rechercher, transmettre, prendre position.',
		items: [
			{
				title: 'Rechercher',
				text: 'Nous élaborons et publions des analyses, des études et des pistes de solution.'
			},
			{
				title: 'Transmettre',
				text: 'Nous organisons des événements, des conférences, des cours et d’autres offres de formation.'
			},
			{
				title: 'Échanger',
				text: 'Nous cherchons le dialogue avec la population, la formation, la science, l’économie, la politique et les autorités.'
			},
			{
				title: 'Collaborer',
				text: 'Nous collaborons avec des organisations qui poursuivent des buts similaires.'
			},
			{
				title: 'Prendre position',
				text: 'Nous nous exprimons de manière factuelle et indépendante des partis, par exemple lors de procédures de consultation et par des prises de position.'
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
				text: 'Les contributions de personnes morales supérieures à CHF 5’000 par an sont publiées dans le rapport annuel.'
			}
		],
		membershipTitle: 'Devenir membre',
		membership:
			'Toute personne physique ou morale qui soutient le but de l’association peut devenir membre – comme membre actif avec droit de vote ou comme membre de soutien. Les demandes d’admission sont adressées par écrit au comité.',
		contact: 'Contact',
		statutes: 'Statuts (PDF, en allemand)'
	},
	projects: {
		meta: {
			title: 'Projets – Avantiris',
			description:
				'Avantiris fait construire des logiciels complets par les modèles de langage actuels pour voir où se situe leur limite. Les résultats sont librement disponibles – comme expériences, non comme recommandation.'
		},
		label: 'Projets',
		title: 'Nous testons où se situe la limite.',
		lead: 'Pour débattre sérieusement de l’IA, il faut savoir ce dont elle est réellement capable aujourd’hui. Nous l’essayons donc : nous faisons construire des logiciels complets par les modèles de langage actuels. Des personnes fixent la spécification et les garde-fous, les modèles écrivent le code – une démarche souvent appelée « vibe coding ».',
		principlesLabel: 'Mise en contexte',
		principlesTitle: 'Ce que sont ces projets – et ce qu’ils ne sont pas.',
		principles: [
			{
				title: 'Une expérience, pas une recommandation',
				text: 'Nous ne recommandons pas de développer des logiciels de cette manière. Nous n’affirmons ni que c’est l’avenir, ni que c’est juste. Les projets sont des mesures : ils montrent jusqu’où vont les modèles actuels – et où ils échouent.'
			},
			{
				title: 'Pas la même chose que l’open source fait main',
				text: 'Nous publions les résultats sous licences libres afin que chacun puisse les examiner, les utiliser et les critiquer. Ils ne sont toutefois pas comparables aux projets open source qui renferment des années de travail humain minutieux – et ne doivent pas être confondus avec eux.'
			},
			{
				title: 'Sans garantie',
				text: 'Le code a été écrit par des modèles de langage et n’a pas été relu ligne par ligne par des personnes. Le logiciel peut contenir des erreurs, se comporter de manière inattendue ou perdre des données. Nous ne donnons aucune garantie ; l’utilisation se fait à vos propres risques.'
			}
		],
		listLabel: 'Expériences',
		listTitle: 'Ce qui en est sorti.',
		open: 'Ouvrir',
		source: 'Code source',
		empty: 'Aucun projet n’est publié pour le moment.',
		note: 'Cette liste est lue directement sur GitHub à chaque construction du site.',
		all: 'Tous les dépôts sur GitHub'
	},
	footer: {
		top: 'Haut de page'
	}
};
