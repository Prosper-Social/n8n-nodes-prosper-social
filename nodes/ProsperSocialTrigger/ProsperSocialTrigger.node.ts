import {
	NodeConnectionTypes,
	type IDataObject,
	type IHookFunctions,
	type INodeType,
	type INodeTypeDescription,
	type IWebhookFunctions,
	type IWebhookResponseData,
} from 'n8n-workflow';

const BASE = 'https://prosper-social.com/api/v1';

export class ProsperSocialTrigger implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Prosper Social Trigger',
		name: 'prosperSocialTrigger',
		icon: { light: 'file:../ProsperSocial/prosperSocial.svg', dark: 'file:../ProsperSocial/prosperSocial.dark.svg' },
		group: ['trigger'],
		version: 1,
		subtitle: '={{$parameter["event"]}}',
		description: 'Starts the workflow when an event happens in Prosper Social',
		defaults: {
			name: 'Prosper Social Trigger',
		},
		inputs: [],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'prosperSocialApi', required: true }],
		webhooks: [
			{
				name: 'default',
				httpMethod: 'POST',
				responseMode: 'onReceived',
				path: 'webhook',
			},
		],
		properties: [
			{
				displayName: 'Event',
				name: 'event',
				type: 'options',
				required: true,
				default: 'subscriber.created',
				description: 'The event that starts the workflow',
				options: [
					{ name: 'Article Published', value: 'article.published' },
					{ name: 'Comment Created', value: 'comment.created' },
					{ name: 'Paid Subscription Ended', value: 'paid_subscription.ended' },
					{ name: 'Paid Subscription Started', value: 'paid_subscription.created' },
					{ name: 'Post Published', value: 'post.published' },
					{ name: 'Subscriber Added', value: 'subscriber.created' },
					{ name: 'Subscriber Removed', value: 'subscriber.deleted' },
					{ name: 'Tip Received', value: 'tip.received' },
				],
			},
		],
	};

	webhookMethods = {
		default: {
			async checkExists(this: IHookFunctions): Promise<boolean> {
				const data = this.getWorkflowStaticData('node');
				if (!data.webhookId) return false;
				const res = (await this.helpers.httpRequestWithAuthentication.call(this, 'prosperSocialApi', {
					method: 'GET',
					url: `${BASE}/webhooks`,
					json: true,
				})) as { data?: Array<{ id: string }> };
				if (res.data?.some((w) => w.id === data.webhookId)) return true;
				delete data.webhookId;
				return false;
			},
			async create(this: IHookFunctions): Promise<boolean> {
				const data = this.getWorkflowStaticData('node');
				const res = (await this.helpers.httpRequestWithAuthentication.call(this, 'prosperSocialApi', {
					method: 'POST',
					url: `${BASE}/webhooks`,
					body: { url: this.getNodeWebhookUrl('default'), events: [this.getNodeParameter('event') as string] },
					json: true,
				})) as { data?: { id?: string } };
				if (!res.data?.id) return false;
				data.webhookId = res.data.id;
				return true;
			},
			async delete(this: IHookFunctions): Promise<boolean> {
				const data = this.getWorkflowStaticData('node');
				if (!data.webhookId) return true;
				try {
					await this.helpers.httpRequestWithAuthentication.call(this, 'prosperSocialApi', {
						method: 'DELETE',
						url: `${BASE}/webhooks/${data.webhookId as string}`,
						json: true,
					});
				} catch (error) {
					this.logger.warn(`Prosper Social: could not delete webhook ${data.webhookId as string}: ${(error as Error).message}`);
					return false;
				}
				delete data.webhookId;
				return true;
			},
		},
	};

	async webhook(this: IWebhookFunctions): Promise<IWebhookResponseData> {
		const body = this.getBodyData() as IDataObject;
		return { workflowData: [this.helpers.returnJsonArray(body)] };
	}
}
