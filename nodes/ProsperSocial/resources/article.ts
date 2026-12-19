import type { INodeProperties } from 'n8n-workflow';
import { dataOutput, getManyFields } from '../shared';

const show = { resource: ['article'] };
const showCreate = { resource: ['article'], operation: ['createDraft'] };

export const articleDescription: INodeProperties[] = [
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
				action: 'Create an article draft',
				description: 'Create a draft article that you can review and publish in Prosper Social',
				routing: { request: { method: 'POST', url: '/brouillons' }, output: dataOutput },
			},
			{
				name: 'Get Many',
				value: 'getAll',
				action: 'Get many articles',
				description: 'Get your published articles',
				routing: { request: { method: 'GET', url: '/articles', qs: { limite: 50 } }, output: dataOutput },
			},
		],
		default: 'getAll',
	},
	{
		displayName: 'Title',
		name: 'title',
		type: 'string',
		required: true,
		default: '',
		displayOptions: { show: showCreate },
		description: 'Title of the article',
		routing: { send: { type: 'body', property: 'titre' } },
	},
	{
		displayName: 'Text',
		name: 'text',
		type: 'string',
		typeOptions: { rows: 6 },
		default: '',
		displayOptions: { show: showCreate },
		description: 'Body of the article. Leave an empty line between paragraphs.',
		routing: { send: { type: 'body', property: 'texte' } },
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
				displayName: 'Subtitle',
				name: 'subtitle',
				type: 'string',
				default: '',
				description: 'Subtitle shown under the title',
				routing: { send: { type: 'body', property: 'sous_titre' } },
			},
		],
	},
	...getManyFields('article'),
];
