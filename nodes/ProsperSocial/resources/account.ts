import type { INodeProperties } from 'n8n-workflow';
import { dataOutput } from '../shared';

export const accountDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['account'] } },
		options: [
			{
				name: 'Get',
				value: 'get',
				action: 'Get the connected account',
				description: 'Get the Prosper Social account linked to the API key',
				routing: { request: { method: 'GET', url: '/me' }, output: dataOutput },
			},
		],
		default: 'get',
	},
];
