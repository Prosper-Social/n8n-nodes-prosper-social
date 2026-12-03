import type { INodeProperties } from 'n8n-workflow';
import { dataOutput, getManyFields } from '../shared';

export const postDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['post'] } },
		options: [
			{
				name: 'Get Many',
				value: 'getAll',
				action: 'Get many posts',
				description: 'Get your published posts',
				routing: { request: { method: 'GET', url: '/posts', qs: { limite: 50 } }, output: dataOutput },
			},
		],
		default: 'getAll',
	},
	...getManyFields('post'),
];
