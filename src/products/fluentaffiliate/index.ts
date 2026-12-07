import type { ProductModule } from '../../core/types.js';
import { TOOL_ENDPOINTS, TOOL_META } from './endpoints.gen.js';
import { SUMMARY_FIELDS } from './summaries.js';

export const fluentaffiliate: ProductModule = {
  key: 'fluentaffiliate',
  title: 'FluentAffiliate',
  namespace: 'fluent-affiliate/v2',
  envPrefix: 'FLUENTAFFILIATE',
  toolPrefix: 'affiliate',
  tools: Object.entries(TOOL_ENDPOINTS).map(([name, actions]) => ({
    name,
    description: TOOL_META[name].description,
    note: TOOL_META[name].note,
    actions,
  })),
  summaryFields: SUMMARY_FIELDS,
  verifyRead: { path: '/affiliates', query: { per_page: 1 }, label: 'list affiliates (1)' },
};
