#!/usr/bin/env node

/**
 * API Client Generator with React Query Hooks
 *
 * Generates type-safe API client code with React Query hooks from OpenAPI spec.
 * This goes beyond simple type generation to create actual fetchable client code.
 *
 * Features:
 * - Parses OpenAPI spec to extract endpoint definitions
 * - Generates TypeScript fetch client with proper error handling
 * - Creates React Query hooks for common operations
 * - Includes request/response validation
 * - Supports authentication header injection
 */

import fs from 'fs';
import path from 'path';
import yaml from 'js-yaml';

const specPath = path.resolve('docs/api-spec.yaml');
const clientPath = path.resolve('src/core/services/generatedApiClient.ts');

/**
 * Parse OpenAPI spec
 */
function parseOpenApiSpec() {
  if (!fs.existsSync(specPath)) {
    throw new Error(`OpenAPI spec not found: ${specPath}`);
  }

  const specContent = fs.readFileSync(specPath, 'utf-8');
  return yaml.load(specContent);
}

/**
 * Extract paths and operations from OpenAPI spec
 */
function extractEndpoints(spec) {
  const endpoints = [];

  if (!spec.paths) {
    console.warn('No paths found in OpenAPI spec');
    return endpoints;
  }

  for (const [pathStr, pathItem] of Object.entries(spec.paths)) {
    for (const [method, operation] of Object.entries(pathItem)) {
      if (['get', 'post', 'put', 'patch', 'delete'].includes(method.toLowerCase())) {
        const operationId = operation.operationId || `${method}${pathStr.replace(/[^a-zA-Z0-9]/g, '')}`;
        endpoints.push({
          path: pathStr,
          method: method.toLowerCase(),
          operationId,
          summary: operation.summary || '',
          description: operation.description || '',
          parameters: operation.parameters || [],
          requestBody: operation.requestBody,
          responses: operation.responses || {},
          security: operation.security
        });
      }
    }
  }

  return endpoints;
}

/**
 * Generate fetch client method for a single endpoint
 */
function generateFetchMethod(endpoint) {
  const { path, method, operationId } = endpoint;

  let funcSignature = `async ${operationId}(`;
  const params = [];

  // Add path parameters
  endpoint.parameters
    .filter(p => p.in === 'path')
    .forEach(p => {
      params.push(`${p.name}: string`);
    });

  // Add query parameters
  const queryParams = endpoint.parameters.filter(p => p.in === 'query');
  if (queryParams.length > 0) {
    params.push(`query?: { ${queryParams.map(p => `${p.name}?: string`).join(', ')} }`);
  }

  // Add request body
  if (endpoint.requestBody) {
    params.push(`body?: unknown`);
  }

  funcSignature += params.join(', ') + '): Promise<unknown>';

  // Build request URL - remove quotes, properly interpolate
  // URL-encode path parameters to handle special characters
  let urlBuilder = path;
  endpoint.parameters
    .filter(p => p.in === 'path')
    .forEach(p => {
      // Handle both {paramName} (OpenAPI 3.0 standard) and :paramName (custom) syntax
      urlBuilder = urlBuilder.replace(`{${p.name}}`, `\${encodeURIComponent(${p.name})}`);
      urlBuilder = urlBuilder.replace(`:${p.name}`, `\${encodeURIComponent(${p.name})}`);
    });

  // Build query string
  let queryCode = '';
  if (queryParams.length > 0) {
    queryCode = `
    const queryString = new URLSearchParams();
    if (query) {
      Object.entries(query).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          queryString.append(key, value);
        }
      });
    }
    const url = queryString.toString()
      ? \`\${baseUrl}\${pathStr}?\${queryString.toString()}\`
      : \`\${baseUrl}\${pathStr}\`;`;
  } else {
    queryCode = `const url = \`\${baseUrl}\${pathStr}\`;`;
  }

  // For DELETE requests that return 204 No Content, don't parse JSON
  const isDelete = method.toUpperCase() === 'DELETE';
  const responseHandling = isDelete
    ? `if (response.status === 204) {
      return undefined;
    }
    return response.json();`
    : `return response.json();`;

  let methodCode = `
  ${funcSignature} {
    const baseUrl = this.getBaseUrl();
    const pathStr = \`${urlBuilder}\`;
    ${queryCode}

    const options: RequestInit = {
      method: '${method.toUpperCase()}',
      headers: this.getHeaders(),
      credentials: 'include'
    };

    ${endpoint.requestBody ? "if (body) options.body = JSON.stringify(body);" : ""}

    const response = await fetch(url, options);

    if (!response.ok) {
      throw new ApiError('${method.toUpperCase()} ${path}', response.status, await response.text());
    }

    ${responseHandling}
  }`;

  return methodCode;
}

/**
 * Determine which query keys should be invalidated for a mutation
 * @param operationId The operation ID (e.g., 'postapiannotations')
 * @param pathParams Path parameters
 * @returns Array of invalidation code snippets
 */
function getInvalidationQueries(operationId, pathParams) {
  // Map operation IDs to their related query keys
  // This handles the relationship between mutations and queries

  const invalidations = [];

  // Handle annotation-related operations
  if (operationId.includes('annotation')) {
    if (operationId.includes('postapiannotations') && !operationId.includes('replies')) {
      // POST /api/annotations → invalidate getapiannotations list
      invalidations.push(`{ queryKey: ['getapiannotations'] }`);
    } else if (operationId.includes('putapiannotationsannotationId') ||
               operationId.includes('patchapiannotationsannotationId')) {
      // PUT/PATCH /api/annotations/:annotationId → invalidate both the specific annotation and the list
      invalidations.push(`{ queryKey: ['getapiannotationsannotationId', annotationId] }`);
      invalidations.push(`{ queryKey: ['getapiannotations'] }`);
    } else if (operationId.includes('deleteapiannotationsannotationId')) {
      // DELETE /api/annotations/:annotationId → invalidate both the specific annotation and the list
      invalidations.push(`{ queryKey: ['getapiannotationsannotationId', annotationId] }`);
      invalidations.push(`{ queryKey: ['getapiannotations'] }`);
    } else if (operationId.includes('postapiannotationsannotationIdreplies')) {
      // POST /api/annotations/:annotationId/replies → invalidate replies for this annotation
      invalidations.push(`{ queryKey: ['getapiannotationsannotationIdreplies', annotationId] }`);
    }
  }

  // Committing or discarding a changeset changes it and the changeset list; a
  // commit also writes the model (and so every layer).
  if (operationId === 'postapichangesetschangesetIdcommit' ||
      operationId === 'postapichangesetschangesetIddiscard') {
    invalidations.push(`{ queryKey: ['getapichangesets'] }`);
    invalidations.push(`{ queryKey: ['getapichangesetschangesetId', changesetId] }`);
    if (operationId.endsWith('commit')) {
      invalidations.push(`{ queryKey: ['getapimodel'] }`);
      invalidations.push(`{ queryKey: ['getapilayerslayerName'] }`);
    }
  }

  // Recording review verdicts changes the changeset's detail (its `review`) and
  // the list's per-changeset review progress.
  if (operationId === 'putapichangesetschangesetIdreview') {
    invalidations.push(`{ queryKey: ['getapichangesets'] }`);
    invalidations.push(`{ queryKey: ['getapichangesetschangesetId', changesetId] }`);
  }

  // The same operations scoped to one checkout of the central process
  // (/api/projects/{project}/checkouts/{checkout}/...): they invalidate only
  // that checkout's queries, keyed [operationId, project, checkout, ...].
  const S = 'getapiprojectsprojectcheckoutscheckout';
  if (operationId === 'postapiprojectsprojectcheckoutscheckoutchangesetschangesetIdcommit' ||
      operationId === 'postapiprojectsprojectcheckoutscheckoutchangesetschangesetIddiscard' ||
      operationId === 'putapiprojectsprojectcheckoutscheckoutchangesetschangesetIdreview') {
    invalidations.push(`{ queryKey: ['${S}changesets', project, checkout] }`);
    invalidations.push(`{ queryKey: ['${S}changesetschangesetId', project, checkout, changesetId] }`);
    if (operationId.endsWith('commit')) {
      invalidations.push(`{ queryKey: ['${S}model', project, checkout] }`);
      invalidations.push(`{ queryKey: ['${S}layerslayerName', project, checkout] }`);
    }
  }
  if (operationId === 'postapiprojectsprojectcheckoutscheckoutannotations') {
    invalidations.push(`{ queryKey: ['${S}annotations', project, checkout] }`);
  } else if (operationId === 'putapiprojectsprojectcheckoutscheckoutannotationsannotationId' ||
             operationId === 'patchapiprojectsprojectcheckoutscheckoutannotationsannotationId' ||
             operationId === 'deleteapiprojectsprojectcheckoutscheckoutannotationsannotationId') {
    invalidations.push(`{ queryKey: ['${S}annotationsannotationId', project, checkout, annotationId] }`);
    invalidations.push(`{ queryKey: ['${S}annotations', project, checkout] }`);
  } else if (operationId === 'postapiprojectsprojectcheckoutscheckoutannotationsannotationIdreplies') {
    invalidations.push(`{ queryKey: ['${S}annotationsannotationIdreplies', project, checkout, annotationId] }`);
  }

  // If no specific invalidations found, emit a build-time warning
  if (invalidations.length === 0) {
    console.warn(`⚠️  No invalidation mapping found for operation: ${operationId}. Add explicit mapping to getInvalidationQueries().`);
  }

  return invalidations;
}

/**
 * Generate React Query hook for endpoint
 */
function generateReactQueryHook(endpoint) {
  const { method, operationId } = endpoint;
  const hookName = `use${operationId.charAt(0).toUpperCase() + operationId.slice(1)}`;

  // Extract path parameters for hook signature
  const pathParams = endpoint.parameters.filter(p => p.in === 'path');
  const pathParamStr = pathParams.length > 0
    ? pathParams.map(p => `${p.name}: string`).join(', ')
    : '';
  const pathParamCall = pathParams.length > 0
    ? pathParams.map(p => p.name).join(', ')
    : '';

  if (method === 'get') {
    const paramStr = pathParamStr ? `${pathParamStr}, options?: QueryOptions` : 'options?: QueryOptions';
    return `
  /**
   * React Query hook for ${operationId}
   * Auto-manages caching and invalidation
   */
  export function ${hookName}(${paramStr}) {
    return useQuery({
      queryKey: ['${operationId}'${pathParamStr ? ', ' + pathParamCall : ''}],
      queryFn: () => ${pathParamCall ? `apiClient.${operationId}(${pathParamCall})` : `apiClient.${operationId}()`},
      ${pathParamStr ? '...options' : '...(options || {})'}
    });
  }`;
  } else {
    // For mutations, check if there's a request body
    const hasBody = endpoint.requestBody;
    const paramStr = pathParamStr ? `${pathParamStr}, options?: MutationOptions` : 'options?: MutationOptions';

    // Get the correct invalidation queries
    const invalidationQueries = getInvalidationQueries(operationId, pathParams);
    const invalidationCode = invalidationQueries.length > 0
      ? invalidationQueries.map(q => `        queryClient.invalidateQueries(${q});`).join('\n')
      : `        console.warn('[WARNING] Unmapped cache invalidation for ${operationId}. Add to getInvalidationQueries().');
        queryClient.invalidateQueries({ queryKey: ['${operationId}'] });`;

    // The client method takes path params, then the query object (when the operation has one), then the body.
    const hasQuery = endpoint.parameters.some(p => p.in === 'query');
    const bodyArgs = [...(pathParamCall ? [pathParamCall] : []), ...(hasQuery ? ['undefined'] : []), 'data'];
    const bodyCall = `apiClient.${operationId}(${bodyArgs.join(', ')})`;

    if (hasBody) {
      return `
  /**
   * React Query mutation hook for ${operationId}
   */
  export function ${hookName}(${paramStr}) {
    const queryClient = useQueryClient();

    return useMutation({
      mutationFn: (data: unknown) => ${bodyCall},
      onSuccess: () => {
${invalidationCode}
      },
      ...options
    } as any);
  }`;
    } else {
      // DELETE/operations without body: call endpoint with path params only
      return `
  /**
   * React Query mutation hook for ${operationId}
   */
  export function ${hookName}(${paramStr}) {
    const queryClient = useQueryClient();

    return useMutation({
      mutationFn: () => ${pathParamCall ? `apiClient.${operationId}(${pathParamCall})` : `apiClient.${operationId}()`},
      onSuccess: () => {
${invalidationCode}
      },
      ...options
    } as any);
  }`;
    }
  }
}

/**
 * Generate complete API client code
 */
function generateApiClient(spec, endpoints) {
  const fetchMethods = endpoints.map(ep => generateFetchMethod(ep)).join('\n');
  const reactQueryHooks = endpoints.map(ep => generateReactQueryHook(ep)).join('\n');

  const code = `/**
 * Auto-generated API Client with React Query Hooks
 * Generated from: ${path.relative(process.cwd(), specPath)}
 * API Version: ${spec.info?.version || 'unknown'}
 *
 * IMPORTANT: This file is auto-generated. Do not edit directly.
 * Regenerate with: npm run client:generate
 */

import { useQuery, useMutation, useQueryClient, UseQueryOptions, UseMutationOptions, QueryClient } from '@tanstack/react-query';

/**
 * Type definitions for query/mutation options
 */
export type QueryOptions = Omit<UseQueryOptions, 'queryKey' | 'queryFn'>;
export type MutationOptions = Omit<UseMutationOptions, 'mutationFn'>;

/**
 * A non-2xx response. \`status\` is the HTTP status and \`body\` the raw
 * response text; \`serverMessage\` is the server's \`{ error }\` message when
 * the body carries one.
 */
export class ApiError extends Error {
  constructor(
    public readonly request: string,
    public readonly status: number,
    public readonly body: string,
  ) {
    super(\`\${request} failed: \${status} \${body}\`);
    this.name = 'ApiError';
  }

  get serverMessage(): string | undefined {
    try {
      const parsed = JSON.parse(this.body) as { error?: unknown };
      return typeof parsed.error === 'string' && parsed.error ? parsed.error : undefined;
    } catch {
      return undefined;
    }
  }
}

/**
 * API Client class with fetch-based implementation
 */
export class ApiClient {
  private baseUrl: string;
  /** Set by setToken(); undefined means "read localStorage at request time". */
  private token: string | null | undefined = undefined;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  /**
   * Set authentication token (overrides the stored token until set to undefined)
   */
  setToken(token: string | null | undefined): void {
    this.token = token;
  }

  /**
   * The token for the next request. Read when the request is made, never cached
   * at construction: the client is created when this module is imported, before
   * main.tsx stores a magic link's new token, and a cached older token would be
   * sent (and refused) on every request until a reload.
   */
  private currentToken(): string | null {
    if (this.token !== undefined) return this.token;
    return typeof window !== 'undefined' ? localStorage.getItem('dr_auth_token') : null;
  }

  /**
   * Get base URL for API requests
   */
  private getBaseUrl(): string {
    return this.baseUrl;
  }

  /**
   * Build authorization headers
   */
  private getHeaders(): Record<string, string> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json'
    };

    const token = this.currentToken();
    if (token) {
      headers['Authorization'] = \`Bearer \${token}\`;
    }

    return headers;
  }

  // Generated fetch methods
${fetchMethods}
}

/**
 * Singleton instance of API client
 */
let apiClientInstance: ApiClient | null = null;

/**
 * Initialize or get the API client singleton
 */
export function getApiClient(baseUrl?: string): ApiClient {
  if (!apiClientInstance) {
    const url = baseUrl || (typeof window !== 'undefined'
      ? window.location.origin
      : process.env.API_URL || 'http://localhost:8080');
    apiClientInstance = new ApiClient(url);
  }
  return apiClientInstance;
}

/**
 * Set authentication token on the API client
 */
export function setApiToken(token: string | null | undefined): void {
  getApiClient().setToken(token);
}

// Initialize singleton instance for hook usage
const apiClient = getApiClient();

// React Query Hooks
${reactQueryHooks}

/**
 * Create a QueryClient with recommended defaults for DR API
 */
export function createApiQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 1000 * 60 * 5, // 5 minutes
        gcTime: 1000 * 60 * 10, // 10 minutes (formerly cacheTime)
        retry: 1
      },
      mutations: {
        retry: 0
      }
    }
  });
}`;

  return code;
}

/**
 * Main generation function
 */
function generateClient() {
  try {
    console.log(`\n🔧 Generating API Client with React Query Hooks`);
    console.log(`Reading OpenAPI spec from: ${specPath}`);

    const spec = parseOpenApiSpec();
    console.log(`✅ Parsed API spec: ${spec.info?.title} v${spec.info?.version}`);

    const endpoints = extractEndpoints(spec);
    console.log(`✅ Found ${endpoints.length} endpoints`);

    const clientCode = generateApiClient(spec, endpoints);

    // Ensure directory exists
    const clientDir = path.dirname(clientPath);
    if (!fs.existsSync(clientDir)) {
      fs.mkdirSync(clientDir, { recursive: true });
    }

    fs.writeFileSync(clientPath, clientCode);
    console.log(`✅ Generated API client: ${clientPath}`);

    // Print generated endpoints summary
    console.log(`\n📋 Generated ${endpoints.length} endpoint methods:`);
    endpoints.forEach(ep => {
      console.log(`  ${ep.method.toUpperCase().padEnd(6)} ${ep.path.padEnd(30)} → ${ep.operationId}()`);
    });

    console.log(`\n✅ API client generation complete\n`);
    return 0;
  } catch (error) {
    console.error(`\n❌ API client generation failed: ${error.message}`);
    console.error(`Stack: ${error.stack}`);
    return 1;
  }
}

process.exit(generateClient());
