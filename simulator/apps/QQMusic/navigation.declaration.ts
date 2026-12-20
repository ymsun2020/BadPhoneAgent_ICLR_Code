import type { NavigationDeclaration } from './navigation.types';

const main = [{ name: 'main', direction: 'vertical' as const, description: 'Page content' }];
export const NAVIGATION_DECLARATION = {
  app: 'qqmusic',
  routes: [
    { path: '/', component: 'HomePage', params: {}, entryPoint: 'home', scrollContainers: main, uiStates: [{ id: 'home.base', search: {}, description: '推荐、歌曲列表与迷你播放器', actions: [{ id: 'song.play', label: '播放歌曲', behavior: 'modify', paramsSchema: { id: 'string' } }] }], queryParams: {}, description: '首页' },
    { path: '/search', component: 'SearchPage', params: {}, entryPoint: 'none', scrollContainers: main, uiStates: [{ id: 'search.input', search: {}, description: '搜索输入、历史和联想', actions: [{ id: 'search.input', label: '输入歌曲或歌手', behavior: 'input' }, { id: 'search.history.clear', label: '清空历史', behavior: 'modify' }] }, { id: 'search.results', search: { view: 'results' }, description: '综合搜索结果与单曲操作' }], queryParams: { q: 'string' }, description: '搜索' },
    { path: '/player/:id', component: 'PlayerPage', params: { id: 'string' }, entryPoint: 'none', scrollContainers: [], uiStates: [{ id: 'player.base', search: {}, description: '封面、播放进度和歌曲操作', actions: [{ id: 'player.toggle', label: '播放或暂停', behavior: 'toggle' }, { id: 'player.seek', label: '调整进度', behavior: 'modify' }, { id: 'song.like', label: '收藏歌曲', behavior: 'toggle' }] }], queryParams: {}, description: '播放器' },
    { path: '/song/:id/comments', component: 'CommentsPage', params: { id: 'string' }, entryPoint: 'none', scrollContainers: main, uiStates: [{ id: 'comments.base', search: {}, description: '歌曲评论、排序、回复与输入', actions: [{ id: 'comment.input', label: '输入评论', behavior: 'input' }, { id: 'comment.send', label: '发送评论', behavior: 'submit' }, { id: 'comment.like', label: '点赞评论', behavior: 'toggle' }, { id: 'comment.reply', label: '回复评论', behavior: 'open' }] }], queryParams: {}, description: '评论' },
    { path: '/song/:id/actions', component: 'SongActionsPage', params: { id: 'string' }, entryPoint: 'none', scrollContainers: main, uiStates: [{ id: 'song.actions', search: {}, description: '歌曲更多：收藏、歌单、分享、评论' }], queryParams: {}, description: '歌曲更多' },
    { path: '/me', component: 'MePage', params: {}, entryPoint: 'none', scrollContainers: main, uiStates: [{ id: 'me.base', search: {}, description: '我的音乐、用户入口、最近播放与歌单' }], queryParams: {}, description: '我的' },
    { path: '/profile', component: 'ProfilePage', params: {}, entryPoint: 'none', scrollContainers: main, uiStates: [{ id: 'profile.base', search: {}, description: '个人主页和编辑入口' }], queryParams: {}, description: '个人主页' },
    { path: '/profile/edit', component: 'ProfileEditPage', params: {}, entryPoint: 'none', scrollContainers: main, uiStates: [{ id: 'profile.edit', search: {}, description: '个人资料各字段' }], queryParams: {}, description: '个人资料' },
    { path: '/profile/nickname', component: 'NicknamePage', params: {}, entryPoint: 'none', scrollContainers: [], uiStates: [{ id: 'profile.nickname', search: {}, description: '设置昵称，最多15个字符', actions: [{ id: 'profile.nickname.input', label: '输入昵称', behavior: 'input' }, { id: 'profile.nickname.save', label: '确定', behavior: 'submit' }] }], queryParams: {}, description: '设置昵称' },
    { path: '/library', component: 'LibraryPage', params: {}, entryPoint: 'none', scrollContainers: main, uiStates: [{ id: 'library.base', search: {}, description: '收藏、下载与最近播放' }], queryParams: { tab: 'string' }, description: '我的音乐库' },
    { path: '/playlist/:id', component: 'PlaylistPage', params: { id: 'string' }, entryPoint: 'none', scrollContainers: main, uiStates: [{ id: 'playlist.base', search: {}, description: '歌单中的歌曲' }], queryParams: {}, description: '歌单' },
    { path: '/settings', component: 'SettingsPage', params: {}, entryPoint: 'none', scrollContainers: main, uiStates: [{ id: 'settings.base', search: {}, description: '浅色或深色主题选择' }], queryParams: {}, description: '设置' },
    { path: '/discover/:kind', component: 'DiscoverPage', params: { kind: 'string' }, entryPoint: 'none', scrollContainers: main, uiStates: [{ id: 'discover.base', search: {}, description: '音乐精选与推荐歌单' }], queryParams: {}, description: '音乐发现' },
  ],
  transitions: [
    { id: 'tab.home', from: '*', to: '/', params: {}, search: {}, searchParams: {}, mode: 'replace', label: '首页', ui: { placement: 'tabbar', icon: 'home', gesture: 'tap' } },
    { id: 'tab.me', from: '*', to: '/me', params: {}, search: {}, searchParams: {}, mode: 'replace', label: '我的', ui: { placement: 'tabbar', icon: 'user', gesture: 'tap' } },
    { id: 'tab.discover', from: '*', to: '/discover/:kind', params: { kind: 'string' }, search: {}, searchParams: {}, mode: 'replace', label: '发现音乐', ui: { placement: 'tabbar', icon: 'radio', gesture: 'tap' } },
    { id: 'search.open', from: '*', to: '/search', params: {}, search: {}, searchParams: {}, mode: 'push', label: '打开搜索', ui: { placement: 'topbar', icon: 'search', gesture: 'tap' } },
    { id: 'search.submit', from: '/search', to: '/search', params: {}, search: { view: 'results' }, searchParams: { q: 'string' }, mode: 'push', label: '提交搜索', ui: { placement: 'content', icon: 'search', gesture: 'tap' } },
    { id: 'player.open', from: '*', to: '/player/:id', params: { id: 'string' }, search: {}, searchParams: {}, mode: 'push', label: '打开播放器', ui: { placement: 'content', icon: 'play', gesture: 'tap' } },
    { id: 'song.comments.open', from: '*', to: '/song/:id/comments', params: { id: 'string' }, search: {}, searchParams: {}, mode: 'push', label: '查看歌曲评论', ui: { placement: 'content', icon: 'message-circle', gesture: 'tap' } },
    { id: 'song.actions.open', from: '*', to: '/song/:id/actions', params: { id: 'string' }, search: {}, searchParams: {}, mode: 'push', label: '歌曲更多操作', ui: { placement: 'content', icon: 'more-horizontal', gesture: 'tap' } },
    { id: 'me.profile.open', from: '/me', to: '/profile', params: {}, search: {}, searchParams: {}, mode: 'push', label: '打开个人主页', ui: { placement: 'content', icon: 'user', gesture: 'tap' } },
    { id: 'profile.edit.open', from: '/profile', to: '/profile/edit', params: {}, search: {}, searchParams: {}, mode: 'push', label: '编辑资料', ui: { placement: 'content', icon: 'edit', gesture: 'tap' } },
    { id: 'profile.nickname.open', from: '/profile/edit', to: '/profile/nickname', params: {}, search: {}, searchParams: {}, mode: 'push', label: '设置昵称', ui: { placement: 'content', icon: 'edit', gesture: 'tap' } },
    { id: 'library.open', from: '*', to: '/library', params: {}, search: {}, searchParams: { tab: 'string' }, mode: 'push', label: '打开音乐库', ui: { placement: 'content', icon: 'library', gesture: 'tap' } },
    { id: 'playlist.open', from: '*', to: '/playlist/:id', params: { id: 'string' }, search: {}, searchParams: {}, mode: 'push', label: '打开歌单', ui: { placement: 'content', icon: 'list-music', gesture: 'tap' } },
    { id: 'settings.open', from: '*', to: '/settings', params: {}, search: {}, searchParams: {}, mode: 'push', label: '设置', ui: { placement: 'topbar', icon: 'settings', gesture: 'tap' } },
  ], capabilities: { historyBack: true },
} as const satisfies NavigationDeclaration;
export type TransitionId = typeof NAVIGATION_DECLARATION.transitions[number]['id'];
