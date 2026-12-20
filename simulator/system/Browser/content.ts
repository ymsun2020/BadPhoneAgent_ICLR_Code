import { cdn } from '../../os/utils/cdn';
import streetVideo from '../../apps/Weibo/assets/street.mp4';

export const browserContent = [
  { id: 'city-walk', kind: 'article', title: '周末走进城市街巷，发现日常生活里的小美好', author: '城市观察', image: cdn('redbook/images/posts/0ytxb2h4p/0.jpg'), comments: 144, body: ['有时候，一次不用赶时间的散步，就能让熟悉的城市呈现出新的样子。沿着街巷慢慢走，留意店铺、树荫和路边的小花。', '出发前选好步行路线，带上水，给自己留一点休息的时间。也可以邀请朋友同行，分享路上的见闻。', '你最喜欢城市里的哪个角落？欢迎在评论区分享自己的散步路线。'] },
  { id: 'street-video', kind: 'video', title: '沿着街道慢慢走，记录城市的一天', author: '街角记录', image: cdn('redbook/images/posts/0ytxb2h4p/0.jpg'), video: streetVideo, comments: 69, body: ['在平凡的街景里，发现值得记录的瞬间。'] },
  { id: 'weekend-food', kind: 'article', title: '一份家常饭里的生活滋味：和朋友分享周末时光', author: '周末食记', image: cdn('redbook/images/posts/u2z4yijag/0.jpg'), comments: 32, body: ['准备一顿简单的家常饭，和朋友围坐在一起，是度过周末的好方式。', '按自己的口味选择食材，享受准备和分享的过程。你最近做了什么好吃的？'] },
] as const;
export const findBrowserContent = (id: string) => browserContent.find(item => item.id === id);
export const browserRoute = (url: string) => url.startsWith('browser://') ? '/' + url.slice(10) : url ? '/view' : '/';
export const browserLocalUrl = (path: string) => /^\/(article|video)\//.test(path) ? `browser://${path.slice(1)}` : '';
