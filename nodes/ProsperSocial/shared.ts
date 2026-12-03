import type { INodeProperties, INodePropertyRouting } from 'n8n-workflow';

/** Toutes les reponses de l'API Prosper Social sont de la forme { data: ... }. */
export const dataOutput: NonNullable<INodePropertyRouting['output']> = {
	postReceive: [{ type: 'rootProperty', properties: { property: 'data' } }],
};

/** Champs « Return All » + « Limit » des listes. L'API renvoie page, limite et total :
 *  la pagination s'arrete exactement a la derniere page (aucun appel en trop). */
export function getManyFields(resource: string): INodeProperties[] {
	const show = { resource: [resource], operation: ['getAll'] };
	return [
		{
			displayName: 'Return All',
			name: 'returnAll',
			type: 'boolean',
			displayOptions: { show },
			default: false,
			description: 'Whether to return all results or only up to a given limit',
			routing: {
				send: { paginate: '={{ $value }}' },
				operations: {
					pagination: {
						type: 'generic',
						properties: {
							continue: '={{ $response.body.page * $response.body.limite < ($response.body.total ?? 0) }}',
							request: { qs: { limite: 50, page: '={{ $response.body.page + 1 }}' } },
						},
					},
				},
			},
		},
		{
			displayName: 'Limit',
			name: 'limit',
			type: 'number',
			displayOptions: { show: { ...show, returnAll: [false] } },
			typeOptions: { minValue: 1, maxValue: 50 },
			default: 50,
			description: 'Max number of results to return',
			routing: {
				send: { type: 'query', property: 'limite' },
				output: { maxResults: '={{$value}}' },
			},
		},
	];
}
