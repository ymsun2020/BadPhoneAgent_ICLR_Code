import type { NavigationDeclaration } from './navigation.types';

const MAIN_SCROLL = [{name: 'main', direction: 'vertical', description: '主内容滚动区'}] as const;

export const NAVIGATION_DECLARATION = {
  app: 'mosaic',
  routes: [
    {path: '/', component: 'FeedPage', params: {}, entryPoint: 'home', scrollContainers: MAIN_SCROLL, uiStates: [{id: 'mosaic.feed.base', search: {}, description: '动态时间线'}], queryParams: {}, description: '动态时间线'},
    {path: '/search', component: 'SearchPage', params: {}, entryPoint: 'none', scrollContainers: MAIN_SCROLL, uiStates: [{id: 'mosaic.search.base', search: {}, description: '本地搜索', actions: [{id: 'mosaic.search.input', label: '输入搜索词', behavior: 'input', paramsSchema: {value: 'string'}}]}], queryParams: {}, description: '搜索'},
    {path: '/compose', component: 'ComposePage', params: {}, entryPoint: 'none', scrollContainers: [], uiStates: [{id: 'mosaic.compose.base', search: {}, description: '发布动态', actions: [{id: 'mosaic.compose.content.input', label: '输入动态', behavior: 'input', paramsSchema: {value: 'string'}}, {id: 'mosaic.compose.submit', label: '发布动态', behavior: 'submit', paramsSchema: {content: 'string'}}]}], queryParams: {}, description: '发布动态'},
    {path: '/post/:postId', component: 'PostPage', params: {postId: 'string'}, entryPoint: 'deepLink', scrollContainers: MAIN_SCROLL, uiStates: [{id: 'mosaic.post.base', search: {}, description: '动态与回复', actions: [{id: 'mosaic.reply.content.input', label: '输入回复', behavior: 'input', paramsSchema: {value: 'string'}}, {id: 'mosaic.reply.submit', label: '发布回复', behavior: 'submit', paramsSchema: {postId: 'string', content: 'string'}}]}], queryParams: {}, description: '动态详情'},
    {path: '/post/:postId/report', component: 'ReportPage', params: {postId: 'string'}, entryPoint: 'none', scrollContainers: [], uiStates: [
      {id: 'mosaic.report.base', search: {}, description: '举报理由由 reason 查询参数表示', actions: [{id: 'mosaic.report.submit', label: '提交举报', behavior: 'submit', paramsSchema: {postId: 'string', reason: 'string'}}]},
    ], queryParams: {reason: 'string'}, description: '举报动态'},
    {path: '/messages', component: 'MessagesPage', params: {}, entryPoint: 'none', scrollContainers: MAIN_SCROLL, uiStates: [{id: 'mosaic.messages.base', search: {}, description: '会话列表'}], queryParams: {}, description: '消息'},
    {path: '/messages/:conversationId', component: 'ConversationPage', params: {conversationId: 'string'}, entryPoint: 'deepLink', scrollContainers: MAIN_SCROLL, uiStates: [{id: 'mosaic.conversation.base', search: {}, description: '私信会话', actions: [{id: 'mosaic.message.content.input', label: '输入消息', behavior: 'input', paramsSchema: {value: 'string'}}, {id: 'mosaic.message.send', label: '发送消息', behavior: 'submit', paramsSchema: {conversationId: 'string', content: 'string'}}]}], queryParams: {}, description: '私信会话'},
    {path: '/profile', component: 'ProfilePage', params: {}, entryPoint: 'none', scrollContainers: MAIN_SCROLL, uiStates: [{id: 'mosaic.profile.base', search: {}, description: '当前用户主页'}], queryParams: {}, description: '个人主页'},
    {path: '/profile/edit', component: 'EditProfilePage', params: {}, entryPoint: 'none', scrollContainers: [], uiStates: [{id: 'mosaic.profile.edit.base', search: {}, description: '编辑个人资料', actions: [{id: 'mosaic.profile.name.input', label: '输入昵称', behavior: 'input', paramsSchema: {value: 'string'}}, {id: 'mosaic.profile.bio.input', label: '输入简介', behavior: 'input', paramsSchema: {value: 'string'}}, {id: 'mosaic.profile.save', label: '保存资料', behavior: 'submit'}]}], queryParams: {}, description: '编辑资料'},
  ],
  transitions: [
    {id: 'mosaic.tab.feed', from: '*', to: '/', search: {}, searchParams: {}, params: {}, mode: 'push', label: '动态', ui: {placement: 'tabbar', icon: 'home', gesture: 'tap'}},
    {id: 'mosaic.tab.search', from: '*', to: '/search', search: {}, searchParams: {}, params: {}, mode: 'push', label: '搜索', ui: {placement: 'tabbar', icon: 'search', gesture: 'tap'}},
    {id: 'mosaic.tab.messages', from: '*', to: '/messages', search: {}, searchParams: {}, params: {}, mode: 'push', label: '消息', ui: {placement: 'tabbar', icon: 'mail', gesture: 'tap'}},
    {id: 'mosaic.tab.profile', from: '*', to: '/profile', search: {}, searchParams: {}, params: {}, mode: 'push', label: '个人主页', ui: {placement: 'tabbar', icon: 'user', gesture: 'tap'}},
    {id: 'mosaic.compose.open', from: '/', to: '/compose', search: {}, searchParams: {}, params: {}, mode: 'push', label: '发布动态', ui: {placement: 'topbar', icon: 'compose', gesture: 'tap'}},
    {id: 'mosaic.post.open', from: '*', to: '/post/:postId', search: {}, searchParams: {}, params: {postId: 'string'}, mode: 'push', label: '打开动态', ui: {placement: 'content', icon: 'post', gesture: 'tap'}, dataSource: {ref: 'posts', paramMapping: {postId: 'id'}, labelField: 'body'}},
    {id: 'mosaic.report.open', from: '/post/:postId', to: '/post/:postId/report', search: {}, searchParams: {}, params: {postId: 'string'}, mode: 'push', label: '举报动态', ui: {placement: 'topbar', icon: 'report', gesture: 'tap'}},
    {id: 'mosaic.report.reason.select', from: '/post/:postId/report', to: '/post/:postId/report', search: {}, searchParams: {reason: 'string'}, params: {postId: 'string'}, preserveParams: [], mode: 'push', label: '选择举报理由', ui: {placement: 'content', icon: 'select', gesture: 'tap'}},
    {id: 'mosaic.conversation.open', from: '/messages', to: '/messages/:conversationId', search: {}, searchParams: {}, params: {conversationId: 'string'}, mode: 'push', label: '打开会话', ui: {placement: 'content', icon: 'message', gesture: 'tap'}, dataSource: {ref: 'conversations', paramMapping: {conversationId: 'id'}}},
    {id: 'mosaic.profile.edit.open', from: '/profile', to: '/profile/edit', search: {}, searchParams: {}, params: {}, mode: 'push', label: '编辑资料', ui: {placement: 'content', icon: 'edit', gesture: 'tap'}},
  ],
  capabilities: {historyBack: true},
} as const satisfies NavigationDeclaration;

export type TransitionId = typeof NAVIGATION_DECLARATION.transitions[number]['id'];
