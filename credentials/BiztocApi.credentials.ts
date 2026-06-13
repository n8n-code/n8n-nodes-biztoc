import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class BiztocApi implements ICredentialType {
        name = 'N8nDevBiztocApi';

        displayName = 'Biztoc API';

        icon: Icon = { light: 'file:../nodes/Biztoc/biztoc.png', dark: 'file:../nodes/Biztoc/biztoc.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://ai.biztoc.com',
                        required: true,
                        placeholder: 'https://ai.biztoc.com',
                        description: 'The base URL of your Biztoc API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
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


}
