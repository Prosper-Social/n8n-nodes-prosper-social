import type { INodeProperties } from 'n8n-workflow';
import { dataOutput } from '../shared';

const show = { resource: ['episode'] };
const showCreate = { resource: ['episode'], operation: ['createDraft'] };

export const episodeDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show },
		options: [
			{
				name: 'Create Draft',
				value: 'createDraft',
				action: 'Create an episode draft',
				description: 'Create a podcast episode draft from an audio file link, then review and publish it in Prosper Social',
				routing: { request: { method: 'POST', url: '/episodes' }, output: dataOutput },
			},
		],
		default: 'createDraft',
	},
	{
		displayName: 'Title',
		name: 'title',
		type: 'string',
		required: true,
		default: '',
		displayOptions: { show: showCreate },
		description: 'Title of the episode',
		routing: { send: { type: 'body', property: 'titre' } },
	},
	{
		displayName: 'Audio File URL',
		name: 'fileUrl',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'https://example.com/episode.mp3',
		displayOptions: { show: showCreate },
		description: 'Public https link to an MP3 or M4A file (800 MB max). The file is copied and hosted in Prosper Social.',
		routing: { send: { type: 'body', property: 'fichier_url' } },
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: { show: showCreate },
		options: [
			{
				displayName: 'Description',
				name: 'description',
				type: 'string',
				typeOptions: { rows: 4 },
				default: '',
				description: 'Short description of the episode',
				routing: { send: { type: 'body', property: 'description' } },
			},
			{
				displayName: 'Episode Number',
				name: 'episodeNumber',
				type: 'number',
				typeOptions: { minValue: 1 },
				default: 1,
				description: 'Number of the episode in its season',
				routing: { send: { type: 'body', property: 'numero' } },
			},
			{
				displayName: 'Season Number',
				name: 'seasonNumber',
				type: 'number',
				typeOptions: { minValue: 1 },
				default: 1,
				description: 'Season of the episode',
				routing: { send: { type: 'body', property: 'saison' } },
			},
			{
				displayName: 'Show',
				name: 'show',
				type: 'string',
				default: '',
				description: 'Show slug, as in its address. Only needed if you have several shows.',
				routing: { send: { type: 'body', property: 'chaine' } },
			},
		],
	},
];
