import defaults from './defaults.json';
import { manifest } from '../manifest';

export const TAOBAO_CONFIG = {
  ...defaults,
  appId: manifest.id,
};
