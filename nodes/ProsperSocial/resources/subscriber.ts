import type { INodeProperties } from 'n8n-workflow';
import { dataOutput, getManyFields } from '../shared';

const show = { resource: ['subscriber'] };
const showCreate = { resource: ['subscriber'], operation: ['create'] };

export const subscriberDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show },
		options: [
			{
				name: 'Create',
				value: 'create',
				action: 'Add a subscriber',
				description: 'Add a person to your subscribers',
				routing: { request: { method: 'POST', url: '/abonnes' }, output: dataOutput },
			},
			{
				name: 'Get Many',
				value: 'getAll',
				action: 'Get many subscribers',
				description: 'Get your subscribers',
				routing: { request: { method: 'GET', url: '/abonnes', qs: { limite: 50 } }, output: dataOutput },
			},
		],
		default: 'getAll',
	},
	{
		displayName: 'Email',
		name: 'email',
		type: 'string',
		placeholder: 'name@email.com',
		required: true,
		default: '',
		displayOptions: { show: showCreate },
		description: 'Email address of the subscriber',
		routing: { send: { type: 'body', property: 'email' } },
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
				displayName: 'First Name',
				name: 'firstName',
				type: 'string',
				default: '',
				description: 'First name of the subscriber',
				routing: { send: { type: 'body', property: 'prenom' } },
			},
		],
	},
	...getManyFields('subscriber'),
];
