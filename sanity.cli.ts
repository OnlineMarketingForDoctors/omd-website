import { defineCliConfig } from 'sanity/cli';
import { dataset, projectId } from './cms/env';

export default defineCliConfig({
  api: { projectId, dataset },
  // The Studio is embedded in the Astro site at /studio (see astro.config.mjs).
});
