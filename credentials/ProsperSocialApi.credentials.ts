import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	Icon,
	INodeProperties,
} from 'n8n-workflow';

export class ProsperSocialApi implements ICredentialType {
	name = 'prosperSocialApi';

	displayName = 'Prosper Social API';

	icon: Icon = { light: 'file:../nodes/ProsperSocial/prosperSocial.svg', dark: 'file:../nodes/ProsperSocial/prosperSocial.dark.svg' };

	documentationUrl = 'https://github.com/Prosper-Social/n8n-nodes-prosper-social?tab=readme-ov-file#credentials';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
			description: 'Create a key in Prosper Social › Studio › API',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://prosper-social.com/api/v1',
			url: '/me',
		},
	};
}
