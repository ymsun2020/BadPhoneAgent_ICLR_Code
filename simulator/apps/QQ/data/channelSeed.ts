/** Fictional, local channel fixtures. Images reuse the simulator's bundled assets. */
export interface ChannelPost {
 id: string;
 author: string;
 avatar: string;
 channel: string;
 channelEn: string;
 body: string;
 bodyEn: string;
 images: string[];
 reactions: number[];
 views: number;
 shares: number;
 comments: {author: string; body: string; bodyEn: string}[];
}
export const CHANNEL_REACTIONS = ['❤️', '😍', '🐧', '👍'] as const;
export const CHANNEL_POSTS: readonly ChannelPost[] = [
 {
  id: 'city-walk', author: '沿途有光', avatar: 'street', channel: '城市漫游', channelEn: 'City walks',
  body: '#城市漫游\n傍晚出门走走，路过街角的咖啡店，刚好赶上亮灯的瞬间。把普通的一天，拍成喜欢的样子。',
  bodyEn: '#CityWalk\nAn evening walk, a café on the corner, and the moment the street lights came on. Finding something lovely in an ordinary day.',
  images: ['street', 'cafe', 'tram'], reactions: [2160, 856, 327, 192], views: 38600, shares: 126,
  comments: [{author: '小满', body: '喜欢这种慢慢逛的感觉。', bodyEn: 'I love taking a slow walk like this.'}, {author: '晴天', body: '最后一张很有电影感！', bodyEn: 'The last photo feels like a movie still!'}],
 },
 {
  id: 'basketball-weekend', author: '阿野同学', avatar: 'basketball', channel: '篮球爱好者', channelEn: 'Basketball club',
  body: '#周末球场\n第一次和队友完成整场比赛！虽然还有不少失误，但最后一节的配合真的很开心。继续练习，下周见。',
  bodyEn: '#WeekendBasketball\nFinished my first full game with the team! Plenty to practice, but that last quarter was so much fun. See you next week.',
  images: ['basketball'], reactions: [1380, 268, 119, 647], views: 21900, shares: 58,
  comments: [{author: '七号球衣', body: '一起加油，享受比赛最重要。', bodyEn: 'Keep going! Enjoying the game is what matters.'}],
 },
 {
  id: 'cat-afternoon', author: '橘子汽水', avatar: 'cat', channel: '猫咪观察日记', channelEn: 'Cat diaries',
  body: '#今日份可爱\n本来准备收拾书桌，结果它先占好了位置。好吧，今天的任务改成陪猫晒太阳。',
  bodyEn: '#DailyCuteness\nI was about to tidy my desk, but someone claimed the spot first. New plan: an afternoon in the sun with the cat.',
  images: ['cat', 'desk'], reactions: [3620, 2106, 815, 438], views: 64200, shares: 273,
  comments: [{author: '布丁', body: '这位同学看起来很忙。', bodyEn: 'This little student looks very busy.'}],
 },
 {
  id: 'dinner-notes', author: '晚饭研究员', avatar: 'dinner', channel: '好好吃饭', channelEn: 'Everyday cooking',
  body: '#一人食也要认真\n忙完一天，给自己做一顿热乎的晚饭。你们最近有什么简单又好吃的拿手菜？',
  bodyEn: '#DinnerForOne\nA warm homemade dinner after a busy day. What is your favorite easy meal to cook?',
  images: ['dinner'], reactions: [946, 352, 186, 283], views: 12300, shares: 41,
  comments: [{author: '三月', body: '番茄炒蛋，永远不会出错。', bodyEn: 'Tomatoes and eggs — always a good choice.'}],
 },
];
