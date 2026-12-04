import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { accountDescription } from './resources/account';
import { articleDescription } from './resources/article';
import { episodeDescription } from './resources/episode';
import { paidSubscriptionDescription } from './resources/paidSubscription';
import { postDescription } from './resources/post';
import { statisticDescription } from './resources/statistic';
import { subscriberDescription } from './resources/subscriber';

export class ProsperSocial implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Prosper Social',
		name: 'prosperSocial',
		icon: { light: 'file:prosperSocial.svg', dark: 'file:prosperSocial.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Manage your Prosper Social subscribers, articles, podcast episodes, posts and statistics',
		defaults: {
			name: 'Prosper Social',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'prosperSocialApi', required: true }],
		requestDefaults: {
			baseURL: 'https://prosper-social.com/api/v1',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{ name: 'Account', value: 'account' },
					{ name: 'Article', value: 'article' },
					{ name: 'Episode', value: 'episode' },
					{ name: 'Paid Subscription', value: 'paidSubscription' },
					{ name: 'Post', value: 'post' },
					{ name: 'Statistic', value: 'statistic' },
					{ name: 'Subscriber', value: 'subscriber' },
				],
				default: 'subscriber',
			},
			...accountDescription,
			...articleDescription,
			...episodeDescription,
			...paidSubscriptionDescription,
			...postDescription,
			...statisticDescription,
			...subscriberDescription,
		],
	};
}
