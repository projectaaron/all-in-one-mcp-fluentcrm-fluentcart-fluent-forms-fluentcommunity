import type { ProductModule } from '../../core/types.js';
import { TOOL_ENDPOINTS, TOOL_META } from './endpoints.gen.js';
import { SUMMARY_FIELDS } from './summaries.js';

export const fluentplayer: ProductModule = {
  key: 'fluentplayer',
  title: 'FluentPlayer',
  namespace: 'fluent-player/v2',
  envPrefix: 'FLUENTPLAYER',
  toolPrefix: 'player',
  tools: Object.entries(TOOL_ENDPOINTS).map(([name, actions]) => ({
    name,
    description: TOOL_META[name].description,
    note: TOOL_META[name].note,
    actions,
  })),
  summaryFields: SUMMARY_FIELDS,
  verifyRead: { path: '/media', query: { per_page: 1 }, label: 'list media (1)' },
};
