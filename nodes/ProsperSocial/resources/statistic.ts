import type { INodeProperties } from 'n8n-workflow';
import { dataOutput } from '../shared';

export const statisticDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['statistic'] } },
		options: [
			{
				name: 'Get',
				value: 'get',
				action: 'Get statistics',
				description: 'Get your key statistics for the last 7 or 30 days',
				routing: { request: { method: 'GET', url: '/statistiques' }, output: dataOutput },
			},
		],
		default: 'get',
	},
	{
		displayName: 'Period',
		name: 'period',
		type: 'options',
		displayOptions: { show: { resource: ['statistic'], operation: ['get'] } },
		options: [
			{ name: 'Last 7 Days', value: '7' },
			{ name: 'Last 30 Days', value: '30' },
		],
		default: '30',
		description: 'Period covered by the statistics',
		routing: { send: { type: 'query', property: 'periode' } },
	},
];
