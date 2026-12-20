import type { NavigationDeclaration, RouteDeclaration, TransitionDeclaration } from './navigation.types';
const route = (path: string, component: string, description: string, actions: string[] = []): RouteDeclaration => ({
  path, component, description, params: path.includes(':id') ? { id: 'string' } : {}, entryPoint: path === '/' ? 'home' : 'none',
  scrollContainers: [{ name: 'main', direction: 'vertical', description: '页面内容' }], queryParams: ['/search', '/results'].includes(path) ? { q: 'string' } : {},
  uiStates: [{ id: `${component}.base`, search: {}, description, actions: actions.map(id => ({ id, label: id, behavior: id.includes('publish') || id.includes('send') ? 'submit' : id.includes('input') ? 'input' : 'modify' })) }],
});
const transition = (id: string, from: string | string[], to: string, label: string): TransitionDeclaration => ({ id, from, to, label, search: {}, searchParams: {}, params: to.includes(':id') ? { id: 'string' } : {}, mode: 'push', ui: { placement: 'content', icon: 'chevron-right', gesture: 'tap' } });
export const NAVIGATION_DECLARATION: NavigationDeclaration = {
  app: 'dianping',
  routes: [
    route('/', 'HomePage', '首页分类、搜索与双列笔记'),
    route('/search', 'SearchPage', '商户搜索及历史', ['search.input', 'search.history.clear']),
    route('/results', 'SearchResultsPage', '商户列表、排序和筛选', ['search.sort', 'search.category']),
    route('/shop/:id', 'ShopPage', '商户详情、推荐菜、评价与收藏', ['shop.favorite', 'shop.checkIn']),
    route('/shop/:id/reviews', 'ReviewsPage', '商户评价列表'),
    route('/review/:id', 'ReviewPage', '评价详情与回复', ['review.helpful', 'comment.input', 'comment.send']),
    route('/shop/:id/write', 'WriteReviewPage', '评分、文字、照片、匿名和草稿', ['review.rating', 'review.text', 'review.anonymous', 'review.draft.save', 'review.publish']),
    route('/note/write', 'WriteNotePage', '图文笔记、地点与草稿', ['note.title', 'note.body', 'note.photos', 'note.publish']),
    route('/note/:id', 'NotePage', '笔记详情、点赞、收藏与评论', ['note.like', 'note.save', 'comment.input', 'comment.send']),
    route('/me', 'MePage', '我的资料、收藏、评价与草稿'),
    route('/profile', 'ProfilePage', '个人资料及昵称暂不可修改提示', ['profile.nickname', 'profile.bio.save']),
    route('/favorites', 'FavoritesPage', '收藏商户'),
    route('/history', 'HistoryPage', '最近浏览的商户'),
    route('/drafts', 'DraftsPage', '已保存的评价草稿'),
    route('/my-reviews', 'MyReviewsPage', '本人发布的评价'),
    route('/messages', 'MessagesPage', '互动消息'),
    route('/map', 'MapPage', '附近商户'),
  ],
  transitions: [
    transition('home.search.open', '/', '/search', '搜索'),
    transition('search.submit', '/search', '/results', '查询商户'),
    transition('shop.open', '*', '/shop/:id', '商户详情'),
    transition('shop.reviews.open', '/shop/:id', '/shop/:id/reviews', '查看评价'),
    transition('review.open', '*', '/review/:id', '评价详情'),
    transition('review.write.open', '*', '/shop/:id/write', '写评价'),
    transition('note.open', '/', '/note/:id', '打开笔记'),
    transition('profile.open', '/me', '/profile', '编辑资料'),
    transition('favorites.open', '*', '/favorites', '收藏'),
    transition('drafts.open', '*', '/drafts', '草稿箱'),
    ...[['home', '/'], ['map', '/map'], ['messages', '/messages'], ['me', '/me']].map(([id, path]) => ({ ...transition(`tab.${id}`, '*', path, `切换${id}`), mode: 'replace' as const })),
  ],
  capabilities: { historyBack: true },
};
