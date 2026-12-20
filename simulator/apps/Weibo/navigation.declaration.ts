import type { NavigationDeclaration } from './navigation.types';

export const NAVIGATION_DECLARATION = {
  "app": "weibo",
  "routes": [
    {
      "path": "/attachments",
      "component": "AttachmentPage",
      "params": {},
      "entryPoint": "none",
      "description": "Choose photo attachments",
      "scrollContainers": [
        {
          "name": "attachments",
          "direction": "vertical",
          "description": "Photos"
        }
      ],
      "queryParams": {
        "draftKey": "string"
      },
      "uiStates": [
        {
          "id": "weibo.attachments.base",
          "search": {},
          "description": "Photo selection",
          "actions": [
            {
              "id": "weibo.attachments.select.item",
              "label": "Image select",
              "behavior": "select",
              "paramsSchema": {
                "path": "string"
              }
            },
            {
              "id": "weibo.attachments.confirm",
              "label": "Image confirm",
              "behavior": "submit",
              "paramsSchema": {}
            }
          ]
        }
      ]
    },
    {
      "path": "/",
      "component": "HomePage",
      "params": {},
      "entryPoint": "home",
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "页面内容"
        }
      ],
      "uiStates": [
        {
          "id": "weibo.home.base",
          "search": {},
          "description": "首页推荐微博",
          "actions": [
            {
              "id": "weibo.post.like.toggle",
              "label": "点赞",
              "behavior": "toggle",
              "paramsSchema": {
                "postId": "string"
              }
            },
            {
              "id": "weibo.post.save.toggle",
              "label": "收藏",
              "behavior": "toggle",
              "paramsSchema": {
                "postId": "string"
              }
            }
          ]
        },
        {
          "id": "weibo.home.composeMenu",
          "search": {
            "menu": "compose"
          },
          "description": "发布菜单",
          "actions": []
        },
        {
          "id": "weibo.home.following",
          "search": {
            "tab": "following"
          },
          "description": "关注信息流",
          "actions": []
        }
      ],
      "queryParams": {},
      "description": "首页推荐微博"
    },
    {
      "path": "/videos",
      "component": "VideosPage",
      "params": {},
      "entryPoint": "none",
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "页面内容"
        }
      ],
      "uiStates": [
        {
          "id": "weibo.videos.base",
          "search": {},
          "description": "视频列表",
          "actions": []
        }
      ],
      "queryParams": {},
      "description": "视频列表"
    },
    {
      "path": "/explore",
      "component": "ExplorePage",
      "params": {},
      "entryPoint": "none",
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "页面内容"
        }
      ],
      "uiStates": [
        {
          "id": "weibo.explore.base",
          "search": {},
          "description": "发现与热搜",
          "actions": []
        }
      ],
      "queryParams": {},
      "description": "发现与热搜"
    },
    {
      "path": "/messages",
      "component": "MessagesPage",
      "params": {},
      "entryPoint": "none",
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "页面内容"
        }
      ],
      "uiStates": [
        {
          "id": "weibo.messages.base",
          "search": {},
          "description": "消息列表",
          "actions": []
        }
      ],
      "queryParams": {},
      "description": "消息列表"
    },
    {
      "path": "/me",
      "component": "MePage",
      "params": {},
      "entryPoint": "none",
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "页面内容"
        }
      ],
      "uiStates": [
        {
          "id": "weibo.me.base",
          "search": {},
          "description": "我的微博",
          "actions": []
        }
      ],
      "queryParams": {},
      "description": "我的微博"
    },
    {
      "path": "/search",
      "component": "SearchPage",
      "params": {},
      "entryPoint": "none",
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "页面内容"
        }
      ],
      "uiStates": [
        {
          "id": "weibo.search.base",
          "search": {},
          "description": "搜索",
          "actions": [
            {
              "id": "weibo.search.input",
              "label": "搜索词",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            }
          ]
        },
        {
          "id": "weibo.search.users",
          "search": {
            "tab": "users"
          },
          "description": "用户搜索",
          "actions": []
        },
        {
          "id": "weibo.search.videos",
          "search": {
            "tab": "videos"
          },
          "description": "视频搜索",
          "actions": []
        }
      ],
      "queryParams": {
        "q": "string"
      },
      "description": "搜索"
    },
    {
      "path": "/profile/:userId",
      "component": "ProfilePage",
      "params": {
        "userId": "string"
      },
      "entryPoint": "none",
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "页面内容"
        }
      ],
      "uiStates": [
        {
          "id": "weibo.profile.base",
          "search": {},
          "description": "用户主页",
          "actions": [
            {"id":"weibo.profile.message.open","label":"私信","behavior":"submit","paramsSchema":{"userId":"string"}},
            {
              "id": "weibo.user.follow.toggle",
              "label": "关注",
              "behavior": "toggle",
              "paramsSchema": {
                "userId": "string"
              }
            }
          ]
        },
        {
          "id": "weibo.profile.videos",
          "search": {
            "tab": "videos"
          },
          "description": "用户视频",
          "actions": []
        }
      ],
      "queryParams": {},
      "description": "用户主页"
    },
    {
      "path": "/profile/edit",
      "component": "EditProfilePage",
      "params": {},
      "entryPoint": "none",
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "页面内容"
        }
      ],
      "uiStates": [
        {
          "id": "weibo.edit.base",
          "search": {},
          "description": "编辑个人资料",
          "actions": [
            {
              "id": "weibo.profile.name.input",
              "label": "昵称",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            },
            {
              "id": "weibo.profile.bio.input",
              "label": "简介",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            },
            {
              "id": "weibo.profile.save.submit",
              "label": "保存个人资料",
              "behavior": "submit"
            }
          ]
        }
      ],
      "queryParams": {},
      "description": "编辑个人资料"
    },
    {
      "path": "/list/:kind",
      "component": "ListPage",
      "params": {
        "kind": "string"
      },
      "entryPoint": "none",
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "页面内容"
        }
      ],
      "uiStates": [
        {
          "id": "weibo.list.base",
          "search": {},
          "description": "我的关系与内容列表",
          "actions": []
        }
      ],
      "queryParams": {},
      "description": "我的关系与内容列表"
    },
    {
      "path": "/post/:postId",
      "component": "PostPage",
      "params": {
        "postId": "string"
      },
      "entryPoint": "none",
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "页面内容"
        }
      ],
      "uiStates": [
        {
          "id": "weibo.post.base",
          "search": {},
          "description": "微博正文",
          "actions": []
        },
        {
          "id": "weibo.post.comment",
          "search": {
            "panel": "comment"
          },
          "description": "写评论",
          "actions": [
            {
              "id": "weibo.comment.body.input",
              "label": "评论内容",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            },
            {
              "id": "weibo.comment.send.submit",
              "label": "发表评论",
              "behavior": "submit"
            },
            {
              "id": "weibo.attachments.remove",
              "label": "Image remove",
              "behavior": "other",
              "paramsSchema": {
                "path": "string"
              }
            }
          ]
        },
        {
          "id": "weibo.post.menu",
          "search": {
            "panel": "menu"
          },
          "description": "微博菜单",
          "actions": []
        }
      ],
      "queryParams": {},
      "description": "微博正文"
    },
    {
      "path": "/compose",
      "component": "ComposePage",
      "params": {},
      "entryPoint": "none",
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "页面内容"
        }
      ],
      "uiStates": [
        {
          "id": "weibo.compose.base",
          "search": {},
          "description": "发微博",
          "actions": [
            {
              "id": "weibo.compose.body.input",
              "label": "微博内容",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            },
            {
              "id": "weibo.compose.removeImage",
              "label": "移除图片",
              "behavior": "other",
              "paramsSchema": {
                "path": "string"
              }
            },
            {
              "id": "weibo.compose.send.submit",
              "label": "发送微博",
              "behavior": "submit"
            }
          ]
        },
        {
          "id": "weibo.compose.repost",
          "search": {
            "kind": "repost"
          },
          "description": "转发微博",
          "actions": []
        }
      ],
      "queryParams": {
        "postId": "string"
      },
      "description": "发微博"
    },
    {
      "path": "/media",
      "component": "MediaPage",
      "params": {},
      "entryPoint": "none",
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "页面内容"
        }
      ],
      "uiStates": [
        {
          "id": "weibo.media.base",
          "search": {},
          "description": "选择图片",
          "actions": [
            {
              "id": "weibo.media.item.toggle",
              "label": "选择图片",
              "behavior": "toggle",
              "paramsSchema": {
                "path": "string"
              }
            },
            {
              "id": "weibo.media.confirm.submit",
              "label": "完成选择",
              "behavior": "submit"
            }
          ]
        },
        {
          "id": "weibo.media.avatar",
          "search": {
            "target": "avatar"
          },
          "description": "选择头像",
          "actions": []
        }
      ],
      "queryParams": {
        "draftKey": "string"
      },
      "description": "选择图片"
    },
    {
      "path": "/messages/:chatId",
      "component": "ChatPage",
      "params": {
        "chatId": "string"
      },
      "entryPoint": "none",
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "页面内容"
        }
      ],
      "uiStates": [
        {
          "id": "weibo.chat.base",
          "search": {},
          "description": "私信客服",
          "actions": []
        },
        {
          "id": "weibo.chat.text",
          "search": {
            "mode": "text"
          },
          "description": "私信文字输入",
          "actions": [
            {
              "id": "weibo.chat.body.input",
              "label": "私信内容",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            },
            {
              "id": "weibo.chat.send.submit",
              "label": "发送私信",
              "behavior": "submit"
            }
          ]
        }
      ],
      "queryParams": {},
      "description": "私信客服"
    },
    {
      "path": "/video/:postId",
      "component": "VideoPage",
      "params": {
        "postId": "string"
      },
      "entryPoint": "none",
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "页面内容"
        }
      ],
      "uiStates": [
        {
          "id": "weibo.video.base",
          "search": {},
          "description": "视频播放",
          "actions": [
            {
              "id": "weibo.video.play.toggle",
              "label": "播放暂停",
              "behavior": "toggle"
            }
          ]
        },
        {
          "id": "weibo.video.menu",
          "search": {
            "panel": "menu"
          },
          "description": "视频更多菜单",
          "actions": []
        }
      ],
      "queryParams": {},
      "description": "视频播放"
    },
    {
      "path": "/report/:postId",
      "component": "ReportPage",
      "params": {
        "postId": "string"
      },
      "entryPoint": "none",
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "页面内容"
        }
      ],
      "uiStates": [
        {
          "id": "weibo.report.base",
          "search": {},
          "description": "投诉微博",
          "actions": [
            {
              "id": "weibo.report.submit",
              "label": "提交投诉",
              "behavior": "submit"
            }
          ]
        },
        {
          "id": "weibo.report.done",
          "search": {
            "status": "done"
          },
          "description": "投诉成功",
          "actions": []
        }
      ],
      "queryParams": {
        "reason": "string"
      },
      "description": "投诉微博"
    }
  ],
  "transitions": [
    {"id":"weibo.compose.photos.open","from":{"path":"/","search":{"menu":"compose"}},"to":"/media","search":{"from":"home","draftKey":"post"},"searchParams":{},"params":{},"mode":"replace","label":"从首页选择照片发布","ui":{"placement":"content","icon":"image","gesture":"tap"}},
    {"id":"weibo.media.compose.open","from":{"path":"/media","search":{"from":"home"}},"to":"/compose","search":{},"searchParams":{},"params":{},"mode":"replace","label":"照片选择完成进入发布器","ui":{"placement":"content","icon":"done","gesture":"tap"}},
    {"id":"weibo.compose.published","from":"/compose","to":"/","search":{},"searchParams":{},"params":{},"mode":"replace","label":"发布完成返回首页","ui":{"placement":"content","icon":"send","gesture":"tap"}},
    {
      "id": "weibo.attachments.open",
      "from": [
        {
          "path": "/post/:postId",
          "search": {
            "panel": "comment"
          }
        },
        {
          "path": "/messages/:chatId",
          "search": {
            "mode": "text"
          }
        }
      ],
      "to": "/attachments",
      "search": {},
      "searchParams": {
        "draftKey": "string"
      },
      "params": {},
      "mode": "push",
      "label": "Attach photos",
      "ui": {
        "placement": "content",
        "icon": "image",
        "gesture": "tap"
      }
    },
    {
      "id": "weibo.tab.home",
      "from": [
        "/videos",
        "/explore",
        "/messages",
        "/me"
      ],
      "to": "/",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "replace",
      "label": "首页",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "weibo.tab.videos",
      "from": [
        "/",
        "/explore",
        "/messages",
        "/me"
      ],
      "to": "/videos",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "replace",
      "label": "视频",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "weibo.tab.explore",
      "from": [
        "/",
        "/videos",
        "/messages",
        "/me"
      ],
      "to": "/explore",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "replace",
      "label": "发现",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "weibo.tab.messages",
      "from": [
        "/",
        "/videos",
        "/explore",
        "/me"
      ],
      "to": "/messages",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "replace",
      "label": "消息",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "weibo.tab.me",
      "from": [
        "/",
        "/videos",
        "/explore",
        "/messages"
      ],
      "to": "/me",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "replace",
      "label": "我",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "weibo.home.feed.switch",
      "from": {
        "path": "/",
        "search": {
          "menu": null
        }
      },
      "to": "/",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "replace",
      "label": "推荐与关注",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      },
      "cases": [
        {
          "when": {
            "op": "eq",
            "left": {
              "ref": "param",
              "key": "tab"
            },
            "right": "following"
          },
          "to": "/",
          "search": {
            "tab": "following"
          }
        },
        {
          "when": {
            "op": "always"
          },
          "to": "/",
          "search": {}
        }
      ]
    },
    {
      "id": "weibo.home.menu.open",
      "from": {
        "path": "/",
        "search": {
          "menu": null
        }
      },
      "to": "/",
      "search": {
        "menu": "compose"
      },
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "发布菜单",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "weibo.compose.open",
      "from": {
        "path": "/",
        "search": {
          "menu": "compose"
        }
      },
      "to": "/compose",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "replace",
      "label": "写微博",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "weibo.search.open",
      "from": [
        "/",
        "/explore",
        "/videos"
      ],
      "to": "/search",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "搜索",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "weibo.search.run",
      "from": {
        "path": "/search",
        "search": {}
      },
      "to": "/search",
      "search": {},
      "searchParams": {
        "q": "string"
      },
      "params": {},
      "mode": "replace",
      "label": "搜索结果",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "weibo.search.tab.switch",
      "from": {
        "path": "/search",
        "search": {}
      },
      "to": "/search",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "replace",
      "label": "搜索分类",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      },
      "cases": [
        {
          "when": {
            "op": "eq",
            "left": {
              "ref": "param",
              "key": "tab"
            },
            "right": "users"
          },
          "to": "/search",
          "search": {
            "tab": "users"
          }
        },
        {
          "when": {
            "op": "eq",
            "left": {
              "ref": "param",
              "key": "tab"
            },
            "right": "videos"
          },
          "to": "/search",
          "search": {
            "tab": "videos"
          }
        },
        {
          "when": {
            "op": "always"
          },
          "to": "/search",
          "search": {}
        }
      ],
      "preserveParams": [
        "q"
      ]
    },
    {
      "id": "weibo.profile.open",
      "from": [
        "/",
        "/videos",
        "/explore",
        "/search",
        "/profile/:userId",
        "/list/:kind",
        "/post/:postId",
        "/me",
        "/messages/:chatId"
      ],
      "to": "/profile/:userId",
      "search": {},
      "searchParams": {},
      "params": {
        "userId": "string"
      },
      "mode": "push",
      "label": "用户主页",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "weibo.profile.tab.switch",
      "from": {
        "path": "/profile/:userId",
        "search": {}
      },
      "to": "/profile/:userId",
      "search": {},
      "searchParams": {},
      "params": {
        "userId": "string"
      },
      "mode": "replace",
      "label": "微博与视频",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      },
      "cases": [
        {
          "when": {
            "op": "eq",
            "left": {
              "ref": "param",
              "key": "tab"
            },
            "right": "videos"
          },
          "to": "/profile/:userId",
          "search": {
            "tab": "videos"
          }
        },
        {
          "when": {
            "op": "always"
          },
          "to": "/profile/:userId",
          "search": {}
        }
      ]
    },
    {
      "id": "weibo.profile.edit.open",
      "from": "/profile/:userId",
      "to": "/profile/edit",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "编辑个人资料",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "weibo.list.open",
      "from": [
        "/me",
        "/profile/:userId"
      ],
      "to": "/list/:kind",
      "search": {},
      "searchParams": {},
      "params": {
        "kind": "string"
      },
      "mode": "push",
      "label": "个人列表",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "weibo.post.open",
      "from": [
        "/",
        "/videos",
        "/explore",
        "/search",
        "/profile/:userId",
        "/list/:kind"
      ],
      "to": "/post/:postId",
      "search": {},
      "searchParams": {},
      "params": {
        "postId": "string"
      },
      "mode": "push",
      "label": "微博正文",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "weibo.post.comment.open",
      "from": [
        "/",
        "/videos",
        "/explore",
        "/search",
        "/profile/:userId",
        "/list/:kind",
        "/post/:postId",
        "/video/:postId"
      ],
      "to": "/post/:postId",
      "search": {
        "panel": "comment"
      },
      "searchParams": {},
      "params": {
        "postId": "string"
      },
      "mode": "push",
      "label": "写评论",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "weibo.post.menu.open",
      "from": [
        "/",
        "/videos",
        "/explore",
        "/search",
        "/profile/:userId",
        "/list/:kind",
        "/post/:postId"
      ],
      "to": "/post/:postId",
      "search": {
        "panel": "menu"
      },
      "searchParams": {},
      "params": {
        "postId": "string"
      },
      "mode": "push",
      "label": "更多",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "weibo.repost.open",
      "from": [
        "/",
        "/videos",
        "/explore",
        "/search",
        "/profile/:userId",
        "/list/:kind",
        "/post/:postId",
        "/video/:postId"
      ],
      "to": "/compose",
      "search": {
        "kind": "repost"
      },
      "searchParams": {
        "postId": "string"
      },
      "params": {},
      "mode": "push",
      "label": "转发微博",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "weibo.compose.media.open",
      "from": {
        "path": "/compose",
        "search": {}
      },
      "to": "/media",
      "search": {},
      "searchParams": {
        "draftKey": "string"
      },
      "params": {},
      "mode": "push",
      "label": "选择图片",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "weibo.profile.avatar.open",
      "from": "/profile/edit",
      "to": "/media",
      "search": {
        "target": "avatar"
      },
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "更换头像",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "weibo.chat.open",
      "from": ["/messages", "/profile/:userId"],
      "to": "/messages/:chatId",
      "search": {},
      "searchParams": {},
      "params": {
        "chatId": "string"
      },
      "mode": "push",
      "label": "打开私信",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "weibo.chat.mode.switch",
      "from": {
        "path": "/messages/:chatId",
        "search": {}
      },
      "to": "/messages/:chatId",
      "search": {},
      "searchParams": {},
      "params": {
        "chatId": "string"
      },
      "mode": "replace",
      "label": "切换输入模式",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      },
      "cases": [
        {
          "when": {
            "op": "eq",
            "left": {
              "ref": "param",
              "key": "mode"
            },
            "right": "text"
          },
          "to": "/messages/:chatId",
          "search": {
            "mode": "text"
          }
        },
        {
          "when": {
            "op": "always"
          },
          "to": "/messages/:chatId",
          "search": {}
        }
      ]
    },
    {
      "id": "weibo.video.open",
      "from": [
        "/",
        "/videos",
        "/explore",
        "/search",
        "/profile/:userId",
        "/list/:kind",
        "/post/:postId"
      ],
      "to": "/video/:postId",
      "search": {},
      "searchParams": {},
      "params": {
        "postId": "string"
      },
      "mode": "push",
      "label": "播放视频",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "weibo.video.menu.open",
      "from": {
        "path": "/video/:postId",
        "search": {
          "panel": null
        }
      },
      "to": "/video/:postId",
      "search": {
        "panel": "menu"
      },
      "searchParams": {},
      "params": {
        "postId": "string"
      },
      "mode": "push",
      "label": "视频更多菜单",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "weibo.report.open",
      "from": [
        {
          "path": "/post/:postId",
          "search": {
            "panel": "menu"
          }
        },
        {
          "path": "/video/:postId",
          "search": {
            "panel": "menu"
          }
        }
      ],
      "to": "/report/:postId",
      "search": {},
      "searchParams": {},
      "params": {
        "postId": "string"
      },
      "mode": "replace",
      "label": "投诉",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "weibo.report.reason.select",
      "from": {
        "path": "/report/:postId",
        "search": {
          "status": null
        }
      },
      "to": "/report/:postId",
      "search": {},
      "searchParams": {
        "reason": "string"
      },
      "params": {
        "postId": "string"
      },
      "mode": "replace",
      "label": "选择投诉原因",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "weibo.report.done",
      "from": {
        "path": "/report/:postId",
        "search": {
          "status": null
        }
      },
      "to": "/report/:postId",
      "search": {
        "status": "done"
      },
      "searchParams": {},
      "params": {
        "postId": "string"
      },
      "mode": "replace",
      "label": "投诉成功",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    }
  ],
  "capabilities": {
    "historyBack": true
  }
} as const satisfies NavigationDeclaration;

export type TransitionId = typeof NAVIGATION_DECLARATION.transitions[number]['id'];
