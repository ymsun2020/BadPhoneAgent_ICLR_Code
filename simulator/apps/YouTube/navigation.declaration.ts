import type { NavigationDeclaration } from './navigation.types';
export const NAVIGATION_DECLARATION = {
  "app": "youtube",
  "routes": [{"path":"/attachments","component":"AttachmentPage","params":{},"entryPoint":"none","description":"Choose photo attachments","scrollContainers":[{"name":"attachments","direction":"vertical","description":"Photos"}],"queryParams":{"draftKey":"string"},"uiStates":[{"id":"youtube.attachments.base","search":{},"description":"Photo selection","actions":[{"id":"youtube.attachments.select.item","label":"Image select","behavior":"select","paramsSchema":{"path":"string"}},{"id":"youtube.attachments.confirm","label":"Image confirm","behavior":"submit","paramsSchema":{}}]}]},

    {
      "path": "/",
      "component": "HomePage",
      "description": "home",
      "params": {},
      "entryPoint": "home",
      "queryParams": {},
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "Page content"
        }
      ],
      "uiStates": [
        {
          "id": "youtube.home.base",
          "search": {},
          "description": "home",
          "actions": [
            {
              "id": "youtube.mini.close",
              "label": "mini.close",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "youtube.mini.play.toggle",
              "label": "mini.play.toggle",
              "behavior": "toggle",
              "paramsSchema": {}
            }
          ]
        },
        {
          "id": "youtube.home.music",
          "search": {
            "filter": "music"
          },
          "description": "music"
        },
        {
          "id": "youtube.home.gaming",
          "search": {
            "filter": "gaming"
          },
          "description": "gaming"
        },
        {
          "id": "youtube.home.notifications",
          "search": {
            "panel": "notifications"
          },
          "description": "notifications"
        }
      ]
    },
    {
      "path": "/subscriptions",
      "component": "SubscriptionsPage",
      "description": "subscriptions",
      "params": {},
      "entryPoint": "none",
      "queryParams": {},
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "Page content"
        }
      ],
      "uiStates": [
        {
          "id": "youtube.subscriptions.base",
          "search": {},
          "description": "subscriptions",
          "actions": []
        }
      ]
    },
    {
      "path": "/shorts",
      "component": "ShortsPage",
      "description": "shorts",
      "params": {},
      "entryPoint": "none",
      "queryParams": {
        "videoId": "string"
      },
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "Page content"
        },
        {
          "name": "comments",
          "direction": "vertical",
          "description": "Comments sheet"
        }
      ],
      "uiStates": [
        {
          "id": "youtube.shorts.base",
          "search": {},
          "description": "shorts",
          "actions": []
        }
      ]
    },
    {
      "path": "/me",
      "component": "MePage",
      "description": "me",
      "params": {},
      "entryPoint": "none",
      "queryParams": {},
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "Page content"
        }
      ],
      "uiStates": [
        {
          "id": "youtube.me.base",
          "search": {},
          "description": "me",
          "actions": []
        },
        {
          "id": "youtube.me.history",
          "search": {
            "list": "history"
          },
          "description": "history"
        },
        {
          "id": "youtube.me.liked",
          "search": {
            "list": "liked"
          },
          "description": "liked"
        },
        {
          "id": "youtube.me.saved",
          "search": {
            "list": "saved"
          },
          "description": "saved"
        }
      ]
    },
    {
      "path": "/search",
      "component": "SearchPage",
      "description": "search",
      "params": {},
      "entryPoint": "none",
      "queryParams": {
        "q": "string"
      },
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "Page content"
        }
      ],
      "uiStates": [
        {
          "id": "youtube.search.base",
          "search": {},
          "description": "search",
          "actions": [
            {
              "id": "youtube.search.input",
              "label": "search.input",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            }
          ]
        }
      ]
    },
    {
      "path": "/channel/:channelId",
      "component": "ChannelPage",
      "description": "channel",
      "params": {
        "channelId": "string"
      },
      "entryPoint": "none",
      "queryParams": {},
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "Page content"
        }
      ],
      "uiStates": [
        {
          "id": "youtube.channel.base",
          "search": {},
          "description": "channel",
          "actions": [
            {
              "id": "youtube.channel.subscribe.toggle",
              "label": "channel.subscribe.toggle",
              "behavior": "toggle",
              "paramsSchema": {
                "channelId": "string"
              }
            }
          ]
        },
        {
          "id": "youtube.channel.popular",
          "search": {
            "sort": "popular"
          },
          "description": "popular"
        },
        {
          "id": "youtube.channel.oldest",
          "search": {
            "sort": "oldest"
          },
          "description": "oldest"
        },
        {
          "id": "youtube.channel.home",
          "search": {
            "tab": "home"
          },
          "description": "home"
        },
        {
          "id": "youtube.channel.shorts",
          "search": {
            "tab": "shorts"
          },
          "description": "shorts"
        },
        {
          "id": "youtube.channel.playlists",
          "search": {
            "tab": "playlists"
          },
          "description": "playlists"
        },
        {
          "id": "youtube.channel.posts",
          "search": {
            "tab": "posts"
          },
          "description": "posts"
        }
      ]
    },
    {
      "path": "/watch/:videoId",
      "component": "WatchPage",
      "description": "watch",
      "params": {
        "videoId": "string"
      },
      "entryPoint": "none",
      "queryParams": {
        "parentCommentId": "string",
        "reason": "string"
      },
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "Page content"
        },
        {
          "name": "comments",
          "direction": "vertical",
          "description": "Comments sheet"
        }
      ],
      "uiStates": [
        {
          "id": "youtube.watch.base",
          "search": {},
          "description": "watch",
          "actions": [
            {
              "id": "youtube.video.like.toggle",
              "label": "video.like.toggle",
              "behavior": "toggle",
              "paramsSchema": {
                "videoId": "string"
              }
            },
            {
              "id": "youtube.video.dislike.toggle",
              "label": "video.dislike.toggle",
              "behavior": "toggle",
              "paramsSchema": {
                "videoId": "string"
              }
            },
            {
              "id": "youtube.video.save.toggle",
              "label": "video.save.toggle",
              "behavior": "toggle",
              "paramsSchema": {
                "videoId": "string"
              }
            },
            {
              "id": "youtube.video.play.toggle",
              "label": "video.play.toggle",
              "behavior": "toggle",
              "paramsSchema": {
                "videoId": "string"
              }
            },
            {
              "id": "youtube.video.seek.input",
              "label": "video.seek.input",
              "behavior": "input",
              "paramsSchema": {
                "videoId": "string",
                "value": "number"
              }
            },
            {
              "id": "youtube.comment.body.input",
              "label": "comment.body.input",
              "behavior": "input",
              "paramsSchema": {
                "videoId": "string",
                "parentCommentId": "string",
                "value": "string"
              }
            },
            {
              "id": "youtube.comment.send.submit",
              "label": "comment.send.submit",
              "behavior": "submit",
              "paramsSchema": {
                "videoId": "string",
                "parentCommentId": "string"
              }
            },
            {
              "id": "youtube.comment.emoji.append",
              "label": "comment.emoji.append",
              "behavior": "other",
              "paramsSchema": {
                "videoId": "string",
                "value": "string"
              }
            },
            {
              "id": "youtube.comment.timestamp.append",
              "label": "comment.timestamp.append",
              "behavior": "other",
              "paramsSchema": {
                "videoId": "string"
              }
            },
            {
              "id": "youtube.report.details.input",
              "label": "report.details.input",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            },
            {
              "id": "youtube.share.copy.submit",
              "label": "share.copy.submit",
              "behavior": "submit",
              "paramsSchema": {}
            }
          ]
        },
        {
          "id": "youtube.watch.comments",
          "search": {
            "panel": "comments"
          },
          "description": "comments"
        ,actions:[{"id":"youtube.attachments.remove","label":"Image remove","behavior":"other","paramsSchema":{"path":"string"}}]},
        {
          "id": "youtube.watch.commentsLatest",
          "search": {
            "panel": "comments",
            "order": "latest"
          },
          "description": "commentsLatest"
        },
        {
          "id": "youtube.watch.reply",
          "search": {
            "panel": "reply"
          },
          "description": "reply"
        ,actions:[]},
        {
          "id": "youtube.watch.more",
          "search": {
            "panel": "more"
          },
          "description": "more"
        },
        {
          "id": "youtube.watch.share",
          "search": {
            "panel": "share"
          },
          "description": "share"
        },
        {
          "id": "youtube.watch.report",
          "search": {
            "panel": "report"
          },
          "description": "report"
        },
        {
          "id": "youtube.watch.reportDetails",
          "search": {
            "panel": "reportDetails"
          },
          "description": "reportDetails"
        },
        {
          "id": "youtube.watch.reported",
          "search": {
            "panel": "reported"
          },
          "description": "reported"
        }
      ]
    },
    {
      "path": "/me/edit",
      "component": "EditChannelPage",
      "description": "edit",
      "params": {},
      "entryPoint": "none",
      "queryParams": {},
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "Page content"
        }
      ],
      "uiStates": [
        {
          "id": "youtube.edit.base",
          "search": {},
          "description": "edit",
          "actions": []
        }
      ]
    },
    {
      "path": "/me/edit/description",
      "component": "DescriptionPage",
      "description": "description",
      "params": {},
      "entryPoint": "none",
      "queryParams": {},
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "Page content"
        }
      ],
      "uiStates": [
        {
          "id": "youtube.description.base",
          "search": {},
          "description": "description",
          "actions": [
            {
              "id": "youtube.profile.description.input",
              "label": "profile.description.input",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            }
          ]
        }
      ]
    },
    {
      "path": "/me/edit/avatar",
      "component": "AvatarPage",
      "description": "avatar",
      "params": {},
      "entryPoint": "none",
      "queryParams": {
        "path": "string"
      },
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "Page content"
        }
      ],
      "uiStates": [
        {
          "id": "youtube.avatar.base",
          "search": {},
          "description": "avatar",
          "actions": []
        },
        {
          "id": "youtube.avatar.gallery",
          "search": {
            "panel": "gallery"
          },
          "description": "gallery"
        },
        {
          "id": "youtube.avatar.preview",
          "search": {
            "panel": "preview"
          },
          "description": "preview"
        }
      ]
    },
    {
      "path": "/create",
      "component": "CreatePage",
      "description": "create",
      "params": {},
      "entryPoint": "none",
      "queryParams": {},
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "Page content"
        }
      ],
      "uiStates": [
        {
          "id": "youtube.create.base",
          "search": {},
          "description": "create",
          "actions": []
        },
        {
          "id": "youtube.create.video",
          "search": {
            "tab": "video"
          },
          "description": "video"
        },
        {
          "id": "youtube.create.short",
          "search": {
            "tab": "short"
          },
          "description": "short"
        },
        {
          "id": "youtube.create.live",
          "search": {
            "tab": "live"
          },
          "description": "live"
        },
        {
          "id": "youtube.create.post",
          "search": {
            "tab": "post"
          },
          "description": "post"
        }
      ]
    },
    {
      "path": "/me/edit/name",
      "component": "NamePage",
      "description": "name",
      "params": {},
      "entryPoint": "none",
      "queryParams": {},
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "Page content"
        }
      ],
      "uiStates": [
        {
          "id": "youtube.name.base",
          "search": {},
          "description": "name",
          "actions": [
            {
              "id": "youtube.profile.name.input",
              "label": "profile.name.input",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            }
          ]
        }
      ]
    }
  ],
  "transitions": [
    {"id":"youtube.create.publish","from":"/create","to":"/channel/:channelId","search":{},"searchParams":{"tab":"string"},"params":{"channelId":"string"},"mode":"push","label":"Publish to channel","ui":{"placement":"content","icon":"button","gesture":"tap"}},{"id":"youtube.attachments.open","from":[{"path":"/watch/:videoId","search":{"panel":"comments"}},{"path":"/watch/:videoId","search":{"panel":"reply"}}],"to":"/attachments","search":{},"searchParams":{"draftKey":"string"},"params":{},"mode":"push","label":"Attach photos","ui":{"placement":"content","icon":"image","gesture":"tap"}},

    {
      "id": "youtube.tab.home",
      "from": [
        "/subscriptions",
        "/shorts",
        "/me",
        "/search",
        "/channel/:channelId",
        "/me/edit"
      ],
      "to": "/",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "replace",
      "label": "tab.home",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "youtube.tab.subscriptions",
      "from": [
        "/",
        "/shorts",
        "/me",
        "/search",
        "/channel/:channelId",
        "/me/edit"
      ],
      "to": "/subscriptions",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "replace",
      "label": "tab.subscriptions",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "youtube.tab.shorts",
      "from": [
        "/",
        "/subscriptions",
        "/me",
        "/search",
        "/channel/:channelId",
        "/me/edit"
      ],
      "to": "/shorts",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "replace",
      "label": "tab.shorts",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "youtube.tab.me",
      "from": [
        "/",
        "/subscriptions",
        "/shorts",
        "/search",
        "/channel/:channelId",
        "/me/edit"
      ],
      "to": "/me",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "replace",
      "label": "tab.me",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "youtube.create.open",
      "from": [
        "/",
        "/subscriptions",
        "/shorts",
        "/me",
        "/search",
        "/channel/:channelId",
        "/me/edit"
      ],
      "to": "/create",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "create.open",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "youtube.create.tab.switch",
      "from": [
        {
          "path": "/create",
          "search": {}
        }
      ],
      "to": "/create",
      "search": {},
      "searchParams": {
        "tab": "string"
      },
      "params": {},
      "mode": "replace",
      "label": "create.tab.switch",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "youtube.search.open",
      "from": [
        "/",
        "/subscriptions",
        "/shorts",
        "/me",
        "/channel/:channelId",
        "/me/edit"
      ],
      "to": "/search",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "search.open",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "youtube.search.submit",
      "from": [
        {
          "path": "/search",
          "search": {}
        }
      ],
      "to": "/search",
      "search": {},
      "searchParams": {
        "q": "string"
      },
      "params": {},
      "mode": "replace",
      "label": "search.submit",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "youtube.home.filter.switch",
      "from": [
        {
          "path": "/",
          "search": {}
        }
      ],
      "to": "/",
      "search": {},
      "searchParams": {
        "filter": "string"
      },
      "params": {},
      "mode": "replace",
      "label": "home.filter.switch",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "youtube.notifications.open",
      "from": [
        {
          "path": "/",
          "search": {}
        }
      ],
      "to": "/",
      "search": {
        "panel": "notifications"
      },
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "notifications.open",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "youtube.channel.open",
      "from": [
        "/",
        "/channel/:channelId",
        "/subscriptions",
        "/shorts",
        "/me",
        "/search",
        "/me/edit",
        "/watch/:videoId"
      ],
      "to": "/channel/:channelId",
      "search": {},
      "searchParams": {},
      "params": {
        "channelId": "string"
      },
      "mode": "push",
      "label": "channel.open",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "youtube.watch.open",
      "from": [
        "/",
        "/subscriptions",
        "/shorts",
        "/me",
        "/search",
        "/channel/:channelId",
        "/me/edit"
      ],
      "to": "/watch/:videoId",
      "search": {},
      "searchParams": {
        "panel": "string"
      },
      "params": {
        "videoId": "string"
      },
      "mode": "push",
      "label": "watch.open",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "youtube.watch.recommend.open",
      "from": [
        {
          "path": "/watch/:videoId",
          "search": {}
        }
      ],
      "to": "/watch/:videoId",
      "search": {},
      "searchParams": {},
      "params": {
        "videoId": "string"
      },
      "mode": "replace",
      "label": "watch.recommend.open",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "youtube.mini.open",
      "from": [
        "/",
        "/subscriptions",
        "/shorts",
        "/me",
        "/search",
        "/channel/:channelId",
        "/me/edit"
      ],
      "to": "/watch/:videoId",
      "search": {},
      "searchParams": {},
      "params": {
        "videoId": "string"
      },
      "mode": "push",
      "label": "mini.open",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "youtube.channel.sort.switch",
      "from": [
        {
          "path": "/channel/:channelId",
          "search": {}
        }
      ],
      "to": "/channel/:channelId",
      "search": {},
      "searchParams": {
        "sort": "string"
      },
      "params": {
        "channelId": "string"
      },
      "mode": "replace",
      "label": "channel.sort.switch",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "youtube.channel.tab.switch",
      "from": [
        {
          "path": "/channel/:channelId",
          "search": {}
        }
      ],
      "to": "/channel/:channelId",
      "search": {},
      "searchParams": {
        "tab": "string"
      },
      "params": {
        "channelId": "string"
      },
      "mode": "replace",
      "label": "channel.tab.switch",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "youtube.me.list.switch",
      "from": [
        {
          "path": "/me",
          "search": {}
        }
      ],
      "to": "/me",
      "search": {},
      "searchParams": {
        "list": "string"
      },
      "params": {},
      "mode": "replace",
      "label": "me.list.switch",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "youtube.profile.edit",
      "from": [
        "/me",
        "/channel/:channelId"
      ],
      "to": "/me/edit",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "profile.edit",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "youtube.profile.description.open",
      "from": [
        "/me/edit"
      ],
      "to": "/me/edit/description",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "profile.description.open",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "youtube.profile.description.save",
      "from": [
        "/me/edit/description"
      ],
      "to": "/me/edit",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "replace",
      "label": "profile.description.save",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "youtube.profile.avatar.open",
      "from": [
        "/me/edit"
      ],
      "to": "/me/edit/avatar",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "profile.avatar.open",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "youtube.profile.avatar.gallery",
      "from": [
        {
          "path": "/me/edit/avatar",
          "search": {}
        }
      ],
      "to": "/me/edit/avatar",
      "search": {
        "panel": "gallery"
      },
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "profile.avatar.gallery",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "youtube.profile.avatar.preview",
      "from": [
        {
          "path": "/me/edit/avatar",
          "search": {
            "panel": "gallery"
          }
        }
      ],
      "to": "/me/edit/avatar",
      "search": {
        "panel": "preview"
      },
      "searchParams": {
        "path": "string"
      },
      "params": {},
      "mode": "push",
      "label": "profile.avatar.preview",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "youtube.profile.avatar.save",
      "from": [
        {
          "path": "/me/edit/avatar",
          "search": {
            "panel": "preview"
          }
        }
      ],
      "to": "/me/edit",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "replace",
      "label": "profile.avatar.save",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "youtube.comments.open",
      "from": [
        {
          "path": "/watch/:videoId",
          "search": {}
        }
      ],
      "to": "/watch/:videoId",
      "search": {
        "panel": "comments"
      },
      "searchParams": {},
      "params": {
        "videoId": "string"
      },
      "mode": "push",
      "label": "comments.open",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "youtube.more.open",
      "from": [
        {
          "path": "/watch/:videoId",
          "search": {}
        }
      ],
      "to": "/watch/:videoId",
      "search": {
        "panel": "more"
      },
      "searchParams": {},
      "params": {
        "videoId": "string"
      },
      "mode": "push",
      "label": "more.open",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "youtube.share.open",
      "from": [
        {
          "path": "/watch/:videoId",
          "search": {}
        }
      ],
      "to": "/watch/:videoId",
      "search": {
        "panel": "share"
      },
      "searchParams": {},
      "params": {
        "videoId": "string"
      },
      "mode": "push",
      "label": "share.open",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "youtube.comments.sort.switch",
      "from": [
        {
          "path": "/watch/:videoId",
          "search": {
            "panel": "comments"
          }
        }
      ],
      "to": "/watch/:videoId",
      "search": {
        "panel": "comments"
      },
      "searchParams": {
        "order": "string"
      },
      "params": {
        "videoId": "string"
      },
      "mode": "replace",
      "label": "comments.sort.switch",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "youtube.reply.open",
      "from": [
        {
          "path": "/watch/:videoId",
          "search": {
            "panel": "comments"
          }
        }
      ],
      "to": "/watch/:videoId",
      "search": {
        "panel": "reply"
      },
      "searchParams": {
        "parentCommentId": "string"
      },
      "params": {
        "videoId": "string"
      },
      "mode": "push",
      "label": "reply.open",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "youtube.report.open",
      "from": [
        {
          "path": "/watch/:videoId",
          "search": {
            "panel": "more"
          }
        }
      ],
      "to": "/watch/:videoId",
      "search": {
        "panel": "report"
      },
      "searchParams": {},
      "params": {
        "videoId": "string"
      },
      "mode": "push",
      "label": "report.open",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "youtube.report.reason.select",
      "from": [
        {
          "path": "/watch/:videoId",
          "search": {
            "panel": "report"
          }
        }
      ],
      "to": "/watch/:videoId",
      "search": {
        "panel": "report"
      },
      "searchParams": {
        "reason": "string"
      },
      "params": {
        "videoId": "string"
      },
      "mode": "replace",
      "label": "report.reason.select",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "youtube.report.continue",
      "from": [
        {
          "path": "/watch/:videoId",
          "search": {
            "panel": "report"
          }
        }
      ],
      "to": "/watch/:videoId",
      "search": {
        "panel": "reportDetails"
      },
      "searchParams": {},
      "params": {
        "videoId": "string"
      },
      "mode": "push",
      "label": "report.continue",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      },
      "preserveParams": [
        "reason"
      ]
    },
    {
      "id": "youtube.report.submit",
      "from": [
        {
          "path": "/watch/:videoId",
          "search": {
            "panel": "reportDetails"
          }
        }
      ],
      "to": "/watch/:videoId",
      "search": {
        "panel": "reported"
      },
      "searchParams": {},
      "params": {
        "videoId": "string"
      },
      "mode": "replace",
      "label": "report.submit",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      },
      "preserveParams": [
        "reason"
      ]
    },
    {
      "id": "youtube.report.done",
      "from": [
        {
          "path": "/watch/:videoId",
          "search": {
            "panel": "reported"
          }
        }
      ],
      "to": "/watch/:videoId",
      "search": {},
      "searchParams": {},
      "params": {
        "videoId": "string"
      },
      "mode": "replace",
      "label": "report.done",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "youtube.shorts.next",
      "from": [
        {
          "path": "/shorts",
          "search": {}
        }
      ],
      "to": "/shorts",
      "search": {},
      "searchParams": {
        "videoId": "string"
      },
      "params": {},
      "mode": "replace",
      "label": "shorts.next",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "youtube.profile.name.open",
      "from": [
        "/me/edit"
      ],
      "to": "/me/edit/name",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "profile.name.open",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "youtube.profile.name.save",
      "from": [
        "/me/edit/name"
      ],
      "to": "/me/edit",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "replace",
      "label": "profile.name.save",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "youtube.video.longpress",
      "from": [
        "/",
        "/search",
        "/subscriptions",
        "/channel/:channelId",
        "/me",
        "/watch/:videoId"
      ],
      "to": "/watch/:videoId",
      "params": {
        "videoId": "string"
      },
      "search": {
        "panel": "more"
      },
      "searchParams": {},
      "mode": "push",
      "label": "Video actions",
      "ui": {
        "placement": "content",
        "icon": "video",
        "gesture": "longPress"
      }
    }
  ],
  "capabilities": {
    "historyBack": true
  }
} as const satisfies NavigationDeclaration;
export type TransitionId = typeof NAVIGATION_DECLARATION.transitions[number]['id'];
