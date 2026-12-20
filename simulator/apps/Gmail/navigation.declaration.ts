import type { NavigationDeclaration } from './navigation.types';

export const NAVIGATION_DECLARATION = {
  "app": "gmail",
  "routes": [
    {
      "path": "/",
      "component": "InboxPage",
      "params": {},
      "entryPoint": "home",
      "scrollContainers": [],
      "uiStates": [
        {
          "id": "inbox.base",
          "search": {},
          "description": "收件箱(按 currentFolder 过滤)",
          "actions": [
            {
              "id": "inbox.message.star.toggle",
              "label": "邮件行:星标开关",
              "behavior": "toggle",
              "paramsSchema": { "id": "string" }
            }
          ]
        },
        {
          "id": "inbox.drawer",
          "search": {
            "drawer": "open"
          },
          "description": "导航抽屉",
          "actions": [
            {
              "id": "drawer.folder.select",
              "label": "抽屉:选择文件夹(切换过滤并关闭抽屉)",
              "behavior": "other",
              "paramsSchema": { "folder": "string" }
            }
          ]
        }
      ],
      "queryParams": {},
      "description": "Primary 收件箱"
    },
    {
      "path": "/message/:id",
      "component": "MessagePage",
      "params": {
        "id": "string"
      },
      "entryPoint": "none",
      "scrollContainers": [],
      "uiStates": [
        {
          "id": "message.base",
          "search": {},
          "description": "邮件详情",
          "actions": [
            {
              "id": "message.star.toggle",
              "label": "详情:星标开关",
              "behavior": "toggle",
              "paramsSchema": { "id": "string" }
            },
            {
              "id": "message.toolbar.archive",
              "label": "详情:归档并返回",
              "behavior": "modify",
              "paramsSchema": { "id": "string" }
            },
            {
              "id": "message.toolbar.trash",
              "label": "详情:移入回收站并返回",
              "behavior": "modify",
              "paramsSchema": { "id": "string" }
            },
            {
              "id": "message.toolbar.markUnread",
              "label": "详情:标为未读并返回",
              "behavior": "modify",
              "paramsSchema": { "id": "string" }
            }
          ]
        }
      ],
      "queryParams": {},
      "description": "邮件详情"
    },
    {
      "path": "/compose",
      "component": "ComposePage",
      "params": {},
      "entryPoint": "none",
      "scrollContainers": [],
      "uiStates": [
        {
          "id": "compose.base",
          "search": {},
          "description": "写信",
          "actions": [
            {
              "id": "compose.toolbar.send",
              "label": "写信:发送(仅存入 Sent,不真发)",
              "behavior": "submit"
            },
            {
              "id": "compose.toolbar.close",
              "label": "写信:关闭(有内容时自动存草稿,与真机一致)",
              "behavior": "close"
            },
            {
              "id": "compose.toolbar.attach",
              "label": "写信:添加附件(生成假附件 chip)",
              "behavior": "modify"
            },
            {
              "id": "compose.attachment.remove",
              "label": "写信:移除附件 chip",
              "behavior": "modify",
              "paramsSchema": { "index": "number" }
            },
            {
              "id": "compose.suggestion.pick",
              "label": "写信:选择 To 联系人建议",
              "behavior": "other",
              "paramsSchema": { "email": "string" }
            },
            {
              "id": "compose.banner.dismiss",
              "label": "写信:关闭联系人建议提示条",
              "behavior": "close"
            }
          ]
        },
        {
          "id": "compose.menu",
          "search": { "menu": "open" },
          "description": "写信:More actions 菜单",
          "actions": [
            {
              "id": "compose.menu.saveDraft",
              "label": "菜单:存草稿并关闭写信",
              "behavior": "submit"
            },
            {
              "id": "compose.menu.discard",
              "label": "菜单:丢弃草稿并关闭写信",
              "behavior": "modify"
            }
          ]
        },
        {
          "id": "compose.cc",
          "search": { "cc": "open" },
          "description": "写信:展开 Cc/Bcc 行"
        }
      ],
      "queryParams": {},
      "description": "写信"
    },
    {
      "path": "/search",
      "component": "SearchPage",
      "params": {},
      "entryPoint": "none",
      "scrollContainers": [],
      "uiStates": [
        {
          "id": "search.base",
          "search": {},
          "description": "搜索"
        }
      ],
      "queryParams": {},
      "description": "搜索"
    }
  ],
  "transitions": [
    {
      "id": "inbox.drawer.open",
      "from": "/",
      "to": "/",
      "search": {
        "drawer": "open"
      },
      "searchParams": {},
      "mode": "push",
      "params": {},
      "label": "Navigation menu (汉堡)",
      "ui": {
        "placement": "topbar",
        "icon": "menu",
        "gesture": "tap"
      }
    },
    {
      "id": "inbox.message.open",
      "from": "/",
      "to": "/message/:id",
      "search": {},
      "searchParams": {},
      "mode": "push",
      "params": {
        "id": "string"
      },
      "label": "邮件 cell (列表项)",
      "ui": {
        "placement": "content",
        "icon": "mail",
        "gesture": "tap"
      }
    },
    {
      "id": "inbox.compose.open",
      "from": "/",
      "to": "/compose",
      "search": {},
      "searchParams": {},
      "mode": "push",
      "params": {},
      "label": "Compose (右下 FAB)",
      "ui": {
        "placement": "fab",
        "icon": "edit",
        "gesture": "tap"
      }
    },
    {
      "id": "inbox.search.open",
      "from": "/",
      "to": "/search",
      "search": {},
      "searchParams": {},
      "mode": "push",
      "params": {},
      "label": "Search in mail (搜索栏)",
      "ui": {
        "placement": "topbar",
        "icon": "search",
        "gesture": "tap"
      }
    },
    {
      "id": "search.message.open",
      "from": "/search",
      "to": "/message/:id",
      "search": {},
      "searchParams": {},
      "mode": "push",
      "params": {
        "id": "string"
      },
      "label": "搜索结果项",
      "ui": {
        "placement": "content",
        "icon": "mail",
        "gesture": "tap"
      }
    },
    {
      "id": "message.compose.reply",
      "from": "/message/:id",
      "to": "/compose",
      "search": {},
      "searchParams": {},
      "mode": "push",
      "params": {},
      "label": "详情底部 Reply",
      "ui": {
        "placement": "content",
        "icon": "reply",
        "gesture": "tap"
      }
    },
    {
      "id": "message.compose.forward",
      "from": "/message/:id",
      "to": "/compose",
      "search": {},
      "searchParams": {},
      "mode": "push",
      "params": {},
      "label": "详情底部 Forward",
      "ui": {
        "placement": "content",
        "icon": "forward",
        "gesture": "tap"
      }
    },
    {
      "id": "compose.menu.open",
      "from": "/compose",
      "to": "/compose",
      "search": { "menu": "open" },
      "searchParams": {},
      "mode": "push",
      "params": {},
      "label": "写信顶栏 More actions (⋯)",
      "ui": {
        "placement": "topbar",
        "icon": "more",
        "gesture": "tap"
      }
    },
    {
      "id": "compose.cc.open",
      "from": "/compose",
      "to": "/compose",
      "search": { "cc": "open" },
      "searchParams": {},
      "mode": "replace",
      "params": {},
      "label": "To 行右侧 ⌄ 展开 Cc/Bcc",
      "ui": {
        "placement": "content",
        "icon": "chevron-down",
        "gesture": "tap"
      }
    }
  ],
  "capabilities": {
    "historyBack": true
  }
} as const satisfies NavigationDeclaration;

export type TransitionId = typeof NAVIGATION_DECLARATION.transitions[number]['id'];
