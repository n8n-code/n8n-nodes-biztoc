import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Get News",
					"value": "Get News",
					"action": "Retrieves the latest news whose content contains the query string.",
					"description": "Retrieves the latest news whose content contains the query string.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/ai/news"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /ai/news",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get News"
					]
				}
			}
		},
		{
			"displayName": "Query",
			"name": "query",
			"description": "Used to query news articles on their title and body. For example, ?query=apple will return news stories that have 'apple' in their title or body.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "query",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get News"
					]
				}
			}
		},
];
