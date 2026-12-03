import type { INodeProperties } from 'n8n-workflow';
import { dataOutput, getManyFields } from '../shared';

export const paidSubscriptionDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['paidSubscription'] } },
		options: [
			{
				name: 'Get Many',
				value: 'getAll',
				action: 'Get many paid subscriptions',
				description: 'Get your active paid subscriptions',
				routing: { request: { method: 'GET', url: '/abonnements-payants', qs: { limite: 50 } }, output: dataOutput },
			},
		],
		default: 'getAll',
	},
	...getManyFields('paidSubscription'),
];
