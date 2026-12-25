import { homePostCount } from '#lib/config.js';
import fetchPosts from '#lib/utils/index.js';

export const load = () => fetchPosts({ limit: homePostCount });
