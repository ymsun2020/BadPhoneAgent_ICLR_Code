import type { NavigationDeclaration } from './navigation.types';

export const NAVIGATION_DECLARATION = {
  app: 'daysmatter',
  routes: [
    {
      path: '/',
      component: 'HomePage',
      params: {},
      entryPoint: 'home',
      scrollContainers: [{ name: 'main', direction: 'vertical', description: '纪念日卡片网格滚动区' }],
      uiStates: [{ id: 'daysmatter.home.base', search: {}, description: '纪念日卡片网格首页' }],
      queryParams: {},
      description: '纪念日卡片网格首页',
    },
    {
      path: '/event/add',
      component: 'AddEventPage',
      params: {},
      entryPoint: 'none',
      scrollContainers: [{ name: 'main', direction: 'vertical', description: '新建表单' }],
      uiStates: [{
        id: 'daysmatter.add.base',
        search: {},
        description: '添加新日子',
        actions: [
          { id: 'daysmatter.add.title.input', label: '输入事件名称', behavior: 'input', paramsSchema: { value: 'string' } },
          { id: 'daysmatter.add.date.pick', label: '调整目标日', behavior: 'other', paramsSchema: { date: 'string' } },
          { id: 'daysmatter.add.calendar.toggle', label: '切换公历/阴历', behavior: 'toggle', paramsSchema: { to: 'string' } },
          { id: 'daysmatter.add.book.pick', label: '选择倒数本', behavior: 'other', paramsSchema: { bookId: 'string' } },
          { id: 'daysmatter.add.pin.toggle', label: '切换置顶', behavior: 'toggle', paramsSchema: { to: 'boolean' } },
          { id: 'daysmatter.add.event.submit', label: '保存新日子', behavior: 'submit' },
        ],
      }],
      queryParams: {},
      description: '添加新日子',
    },
    {
      path: '/event/:eventId',
      component: 'DetailPage',
      params: { eventId: 'string' },
      entryPoint: 'none',
      scrollContainers: [],
      uiStates: [{ id: 'daysmatter.detail.base', search: {}, description: '纪念日详情' }],
      queryParams: {},
      description: '纪念日详情',
    },
    {
      path: '/event/:eventId/edit',
      component: 'EditPage',
      params: { eventId: 'string' },
      entryPoint: 'none',
      scrollContainers: [{ name: 'main', direction: 'vertical', description: '编辑表单' }],
      uiStates: [
        {
          id: 'daysmatter.edit.base',
          search: {},
          description: '修改日子',
          actions: [
            { id: 'daysmatter.edit.title.input', label: '输入事件名称', behavior: 'input', paramsSchema: { value: 'string' } },
            { id: 'daysmatter.edit.date.pick', label: '调整目标日', behavior: 'other', paramsSchema: { date: 'string' } },
            { id: 'daysmatter.edit.calendar.toggle', label: '切换公历/阴历', behavior: 'toggle', paramsSchema: { to: 'string' } },
            { id: 'daysmatter.edit.book.pick', label: '选择倒数本', behavior: 'other', paramsSchema: { bookId: 'string' } },
            { id: 'daysmatter.edit.pin.toggle', label: '切换置顶', behavior: 'toggle', paramsSchema: { to: 'boolean' } },
            { id: 'daysmatter.edit.event.submit', label: '保存修改', behavior: 'submit', paramsSchema: { eventId: 'string' } },
          ],
        },
        {
          id: 'daysmatter.edit.confirmDelete',
          search: { confirm: 'delete' },
          description: '确认删除对话框',
          actions: [
            { id: 'daysmatter.edit.delete.perform', label: '确认删除', behavior: 'other', paramsSchema: { eventId: 'string' } },
          ],
        },
      ],
      queryParams: {},
      description: '修改日子',
    },
  ],
  transitions: [
    {
      id: 'daysmatter.event.add.open',
      from: '/', to: '/event/add', search: {}, searchParams: {}, params: {}, mode: 'push',
      label: '添加新事件', ui: { placement: 'topbar', icon: 'plus', gesture: 'tap' },
    },
    {
      id: 'daysmatter.home.event.open',
      from: '/', to: '/event/:eventId', search: {}, searchParams: {}, params: { eventId: 'string' }, mode: 'push',
      label: '打开纪念日详情', ui: { placement: 'content', icon: 'card', gesture: 'tap' },
    },
    {
      id: 'daysmatter.detail.edit.open',
      from: '/event/:eventId', to: '/event/:eventId/edit', search: {}, searchParams: {}, params: { eventId: 'string' }, mode: 'push',
      label: '编辑纪念日', ui: { placement: 'topbar', icon: 'edit', gesture: 'tap' },
    },
    {
      id: 'daysmatter.edit.delete.confirm.open',
      from: { path: '/event/:eventId/edit', search: { confirm: null } },
      to: '/event/:eventId/edit', search: { confirm: 'delete' }, searchParams: {}, params: { eventId: 'string' }, mode: 'push',
      label: '打开删除确认', ui: { placement: 'content', icon: 'delete', gesture: 'tap' },
    },
  ],
  capabilities: { historyBack: true },
} as const satisfies NavigationDeclaration;

export type TransitionId = typeof NAVIGATION_DECLARATION.transitions[number]['id'];
