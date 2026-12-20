import defaults from './defaults.json';
import { manifest } from '../manifest';

// 数据出口:合并 defaults.json + appId。大数据可另加 loader.ts 懒加载(此处从简)。
export const GMAIL_CONFIG = { ...defaults, appId: manifest.id };
