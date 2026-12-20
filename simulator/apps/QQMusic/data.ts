import afternoonAudio from './assets/audio/afternoon-demo.wav';
import rainAudio from './assets/audio/rain-demo.wav';
export interface Song { audio?: string; kind?: 'song' | 'podcast'; description?: string; id: string; title: string; artist: string; album: string; duration: number; color: string; accent: string; comments: number; }

// Song identities follow the collected search/player screens; artwork and comments are local fixtures.
export const songs: Song[] = [
  { id: 'suyan', title: '素颜', artist: '许嵩 / 何曼婷', album: '素颜', duration: 238, color: '#91a79b', accent: '#e9f1d6', comments: 76324 },
  { id: 'qinghuaci', title: '青花瓷', artist: '周杰伦', album: '我很忙', duration: 239, color: '#6f483d', accent: '#dca476', comments: 71933 },
  { id: 'niguang', title: '逆光', artist: '孙燕姿', album: '逆光', duration: 293, color: '#bc704b', accent: '#f7d5a7', comments: 12807 },
  { id: 'mingtiangengmanchang', title: '明天更漫长', artist: '窦唯', album: '黑梦', duration: 281, color: '#53675b', accent: '#cad8a3', comments: 3774 },
  { id: 'tiehuafei', title: '鐵花飛', artist: 'Mili / 塞壬唱片-MSR', album: '鐵花飛', duration: 242, color: '#477888', accent: '#d2e9c2', comments: 1119 },
  { id: 'chunni', title: '春泥', artist: '庾澄庆', album: '哈林天堂', duration: 255, color: '#514a7a', accent: '#c5bfe4', comments: 8964 },
  { id: 'qingtiang', title: '晴天', artist: '周杰伦', album: '叶惠美', duration: 269, color: '#63828f', accent: '#e0e6df', comments: 20632 },
  { id: 'lemonade', title: 'lemonade', artist: '音乐推荐', album: '轻松一刻', duration: 215, color: '#b7a45e', accent: '#f6e7a1', comments: 128 },
];
songs.push(
  { id: 'afternoon-demo', title: "午后旋律", artist: "音乐工作室", album: "原创音乐", duration: 24, color: '#719c87', accent: '#d6e8dc', comments: 0, audio: afternoonAudio, kind: 'song', description: "轻松的合成器旋律，陪伴午后时光。" },
  { id: 'rain-demo', title: '雨声留白（环境音节目）', artist: '声音实验室', album: '声音实验室 · 第1期', duration: 30, color: '#566c85', accent: '#c1d8eb', comments: 0, audio: rainAudio, kind: 'podcast', description: "30秒合成雨声，给自己留一点安静的时间。" },
);
export const getSong = (id: string) => songs.find(song => song.id === id);
export const formatTime = (seconds: number) => `${Math.floor(seconds / 60).toString().padStart(2, '0')}:${Math.floor(seconds % 60).toString().padStart(2, '0')}`;

export interface Comment { id: string; songId: string; user: string; text: string; likes: number; createdAt: number; owned?: boolean; parentId?: string; }
export function sampleComments(song: Song, zh: boolean): Comment[] {
  return [
    { id: `${song.id}_welcome`, songId: song.id, user: zh ? '音乐小站' : 'Music corner', text: zh ? `今天又听到《${song.title}》，旋律还是很动人。` : `Listening to ${song.title} again today. A lovely melody.`, likes: 32, createdAt: 0 },
    { id: `${song.id}_memory`, songId: song.id, user: zh ? '晚风听歌' : 'Evening breeze', text: zh ? '戴上耳机，给自己留一点安静的时间。' : 'Headphones on, taking a quiet moment for myself.', likes: 18, createdAt: 0 },
    { id: `${song.id}_weekend`, songId: song.id, user: zh ? '晴天' : 'Sunny', text: zh ? '已经加入我的周末歌单了。' : 'Added this to my weekend playlist.', likes: 9, createdAt: 0 },
  ];
}
