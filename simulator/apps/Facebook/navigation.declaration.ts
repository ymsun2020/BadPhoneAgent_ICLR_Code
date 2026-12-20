import type { NavigationDeclaration } from './navigation.types';
export const NAVIGATION_DECLARATION = {
  "app": "facebook",
  "routes": [{"path":"/attachments","component":"AttachmentPage","params":{},"entryPoint":"none","description":"Choose photo attachments","scrollContainers":[{"name":"attachments","direction":"vertical","description":"Photos"}],"queryParams":{"draftKey":"string"},"uiStates":[{"id":"facebook.attachments.base","search":{},"description":"Photo selection","actions":[{"id":"facebook.attachments.select.item","label":"Image select","behavior":"select","paramsSchema":{"path":"string"}},{"id":"facebook.attachments.confirm","label":"Image confirm","behavior":"submit","paramsSchema":{}}]}]},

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
          "id": "facebook.home.base",
          "search": {},
          "description": "home",
          "actions": [
            {
              "id": "facebook.post.like.toggle",
              "label": "post like toggle",
              "behavior": "toggle",
              "paramsSchema": {
                "postId": "string"
              }
            }
          ]
        }
      ]
    },
    {
      "path": "/reels",
      "component": "ReelsPage",
      "description": "reels",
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
          "id": "facebook.reels.base",
          "search": {},
          "description": "reels",
          "actions": []
        }
      ]
    },
    {
      "path": "/friends",
      "component": "FriendsPage",
      "description": "friends",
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
          "id": "facebook.friends.base",
          "search": {},
          "description": "friends",
          "actions": []
        }
      ]
    },
    {
      "path": "/notifications",
      "component": "NotificationsPage",
      "description": "notifications",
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
          "id": "facebook.notifications.base",
          "search": {},
          "description": "notifications",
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
          "id": "facebook.me.base",
          "search": {},
          "description": "me",
          "actions": []
        },
        {
          "id": "facebook.me.photos",
          "search": {
            "category": "photos"
          },
          "description": "photos",
          "actions": []
        },
        {
          "id": "facebook.me.reels",
          "search": {
            "category": "reels"
          },
          "description": "reels",
          "actions": []
        }
      ]
    },
    {
      "path": "/menu",
      "component": "MenuPage",
      "description": "menu",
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
          "id": "facebook.menu.base",
          "search": {},
          "description": "menu",
          "actions": []
        }
      ]
    },
    {
      "path": "/groups",
      "component": "GroupsPage",
      "description": "groups",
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
          "id": "facebook.groups.base",
          "search": {},
          "description": "groups",
          "actions": []
        }
      ]
    },
    {
      "path": "/group/:groupId",
      "component": "GroupPage",
      "description": "group",
      "params": {
        "groupId": "string"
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
          "id": "facebook.group.base",
          "search": {},
          "description": "group",
          "actions": []
        },
        {
          "id": "facebook.group.about",
          "search": {
            "category": "about"
          },
          "description": "about",
          "actions": []
        },
        {
          "id": "facebook.group.photos",
          "search": {
            "category": "photos"
          },
          "description": "photos",
          "actions": []
        }
      ]
    },
    {
      "path": "/group/:groupId/manage",
      "component": "GroupManagePage",
      "description": "manage",
      "params": {
        "groupId": "string"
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
          "id": "facebook.manage.base",
          "search": {},
          "description": "manage",
          "actions": []
        }
      ]
    },
    {
      "path": "/group/:groupId/settings",
      "component": "GroupSettingsPage",
      "description": "settings",
      "params": {
        "groupId": "string"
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
          "id": "facebook.settings.base",
          "search": {},
          "description": "settings",
          "actions": []
        }
      ]
    },
    {
      "path": "/group/:groupId/description",
      "component": "GroupDescriptionPage",
      "description": "description",
      "params": {
        "groupId": "string"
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
          "id": "facebook.description.base",
          "search": {},
          "description": "description",
          "actions": [
            {
              "id": "facebook.group.description.input",
              "label": "group description input",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            },
            {
              "id": "facebook.group.description.submit",
              "label": "group description submit",
              "behavior": "submit",
              "paramsSchema": {}
            }
          ]
        }
      ]
    },
    {
      "path": "/create",
      "component": "CreatePage",
      "description": "create",
      "params": {},
      "entryPoint": "none",
      "queryParams": {
        "groupId": "string",
        "media": "string"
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
          "id": "facebook.create.base",
          "search": {},
          "description": "create",
          "actions": [
            {"id": "facebook.create.audience.open", "label": "Audience", "behavior": "other", "paramsSchema": {}},
            {"id": "facebook.create.audience.close", "label": "Close audience", "behavior": "other", "paramsSchema": {}},
            {"id": "facebook.create.audience.select", "label": "Choose audience", "behavior": "select", "paramsSchema": {"audience": "string"}},
            {"id": "facebook.create.photo.toggle", "label": "Remove photo", "behavior": "toggle", "paramsSchema": {"path": "string"}},

            {
              "id": "facebook.create.body.input",
              "label": "create body input",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            }
          ]
        },
        {
          "id": "facebook.create.gallery",
          "search": {
            "panel": "gallery"
          },
          "description": "gallery",
          "actions": [
            {"id":"facebook.create.photos.confirm","label":"Confirm photos","behavior":"submit","paramsSchema":{}},
            {
              "id": "facebook.create.photo.toggle",
              "label": "create photo toggle",
              "behavior": "toggle",
              "paramsSchema": {
                "path": "string"
              }
            }
          ]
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
          "id": "facebook.search.base",
          "search": {},
          "description": "search",
          "actions": [
            {
              "id": "facebook.search.input",
              "label": "search input",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            }
          ]
        },
        {
          "id": "facebook.search.people",
          "search": {
            "category": "people"
          },
          "description": "people",
          "actions": []
        },
        {
          "id": "facebook.search.groups",
          "search": {
            "category": "groups"
          },
          "description": "groups",
          "actions": []
        }
      ]
    },
    {
      "path": "/profile/:userId",
      "component": "ProfilePage",
      "description": "profile",
      "params": {
        "userId": "string"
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
          "id": "facebook.profile.base",
          "search": {},
          "description": "profile",
          "actions": []
        },
        {
          "id": "facebook.profile.photos",
          "search": {
            "category": "photos"
          },
          "description": "photos",
          "actions": []
        },
        {
          "id": "facebook.profile.reels",
          "search": {
            "category": "reels"
          },
          "description": "reels",
          "actions": []
        }
      ]
    },
    {
      "path": "/post/:postId",
      "component": "PostPage",
      "description": "post",
      "params": {
        "postId": "string"
      },
      "entryPoint": "none",
      "queryParams": {
        "parentCommentId": "string"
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
          "description": "Comment drawer"
        }
      ],
      "uiStates": [
        {
          "id": "facebook.post.base",
          "search": {},
          "description": "post",
          "actions": []
        },
        {
          "id": "facebook.post.comments",
          "search": {
            "panel": "comments"
          },
          "description": "comments",
          "actions": [
            {
              "id": "facebook.comment.body.input",
              "label": "comment body input",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            },
            {
              "id": "facebook.comment.submit",
              "label": "comment submit",
              "behavior": "submit",
              "paramsSchema": {}
            }
          ,{"id":"facebook.attachments.remove","label":"Image remove","behavior":"other","paramsSchema":{"path":"string"}}]
        },
        {
          "id": "facebook.post.share",
          "search": {
            "panel": "share"
          },
          "description": "share",
          "actions": [
            {
              "id": "facebook.share.body.input",
              "label": "share body input",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            }
          ]
        },
        {
          "id": "facebook.post.sharePublic",
          "search": {
            "panel": "share",
            "audience": "public"
          },
          "description": "sharePublic",
          "actions": []
        },
        {
          "id": "facebook.post.more",
          "search": {
            "panel": "more"
          },
          "description": "more",
          "actions": []
        },
        {
          "id": "facebook.post.report",
          "search": {
            "panel": "report"
          },
          "description": "report",
          "actions": [
            {
              "id": "facebook.report.details.input",
              "label": "report details input",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            }
          ]
        },
        {
          "id": "facebook.post.reportPicked",
          "search": {
            "panel": "report",
            "reason": "platform"
          },
          "description": "reportPicked",
          "actions": []
        },
        {
          "id": "facebook.post.reportConfirm",
          "search": {
            "panel": "reportConfirm",
            "reason": "platform"
          },
          "description": "reportConfirm",
          "actions": []
        },
        {
          "id": "facebook.post.reportDone",
          "search": {
            "panel": "reportDone"
          },
          "description": "reportDone",
          "actions": []
        }
      ]
    },
    {
      "path": "/messages",
      "component": "MessagesPage",
      "description": "messages",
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
          "id": "facebook.messages.base",
          "search": {},
          "description": "messages",
          "actions": []
        }
      ]
    },
    {
      "path": "/messages/:chatId",
      "component": "ChatPage",
      "description": "chat",
      "params": {
        "chatId": "string"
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
          "id": "facebook.chat.base",
          "search": {},
          "description": "chat",
          "actions": [
            {"id":"facebook.attachments.remove","label":"Remove photo","behavior":"other","paramsSchema":{"path":"string"}},
            {
              "id": "facebook.chat.body.input",
              "label": "chat body input",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            },
            {
              "id": "facebook.chat.submit",
              "label": "chat submit",
              "behavior": "submit",
              "paramsSchema": {}
            }
          ]
        }
      ]
    },
    {
      "path": "/me/edit",
      "component": "EditProfilePage",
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
          "id": "facebook.edit.base",
          "search": {},
          "description": "edit",
          "actions": []
        },
        {
          "id": "facebook.edit.avatar",
          "search": {
            "panel": "avatar"
          },
          "description": "avatar",
          "actions": []
        }
      ]
    },
    {
      "path": "/me/edit/bio",
      "component": "BioPage",
      "description": "bio",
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
          "id": "facebook.bio.base",
          "search": {},
          "description": "bio",
          "actions": [
            {
              "id": "facebook.profile.bio.input",
              "label": "profile bio input",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            },
            {
              "id": "facebook.profile.bio.submit",
              "label": "profile bio submit",
              "behavior": "submit",
              "paramsSchema": {}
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
        "image": "string"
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
          "id": "facebook.avatar.base",
          "search": {},
          "description": "avatar",
          "actions": []
        },
        {
          "id": "facebook.avatar.preview",
          "search": {
            "panel": "preview"
          },
          "description": "preview",
          "actions": []
        }
      ]
    }
  ],
  "transitions": [{"id":"facebook.attachments.open","from":[{"path":"/post/:postId","search":{"panel":"comments"}},{"path":"/messages/:chatId","search":{}}],"to":"/attachments","search":{},"searchParams":{"draftKey":"string"},"params":{},"mode":"push","label":"Attach photos","ui":{"placement":"content","icon":"image","gesture":"tap"}},

    {
      "id": "facebook.tab.home",
      "from": [
        "/reels",
        "/friends",
        "/notifications",
        "/me"
      ],
      "to": "/",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "replace",
      "label": "tab home",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "facebook.tab.reels",
      "from": [
        "/",
        "/friends",
        "/notifications",
        "/me"
      ],
      "to": "/reels",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "replace",
      "label": "tab reels",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "facebook.tab.friends",
      "from": [
        "/",
        "/reels",
        "/notifications",
        "/me"
      ],
      "to": "/friends",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "replace",
      "label": "tab friends",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "facebook.tab.notifications",
      "from": [
        "/",
        "/reels",
        "/friends",
        "/me"
      ],
      "to": "/notifications",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "replace",
      "label": "tab notifications",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "facebook.tab.me",
      "from": [
        "/",
        "/reels",
        "/friends",
        "/notifications"
      ],
      "to": "/me",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "replace",
      "label": "tab me",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "facebook.menu.open",
      "from": [
        "/",
        "/reels",
        "/friends",
        "/notifications",
        "/me"
      ],
      "to": "/menu",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "menu open",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "facebook.menu.me",
      "from": "/menu",
      "to": "/me",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "menu me",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "facebook.groups.open",
      "from": "/menu",
      "to": "/groups",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "groups open",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "facebook.group.open",
      "from": [
        "/groups",
        "/search"
      ],
      "to": "/group/:groupId",
      "search": {},
      "searchParams": {},
      "params": {
        "groupId": "string"
      },
      "mode": "push",
      "label": "group open",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "facebook.group.category.switch",
      "from": [
        {
          "path": "/group/:groupId",
          "search": {
            "category": null
          }
        },
        {
          "path": "/group/:groupId",
          "search": {
            "category": "*"
          }
        }
      ],
      "to": "/group/:groupId",
      "search": {},
      "searchParams": {},
      "params": {
        "groupId": "string"
      },
      "mode": "replace",
      "label": "group category switch",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      },
      "cases": [
        {
          "when": {
            "op": "eq",
            "left": {
              "ref": "param",
              "key": "category"
            },
            "right": "about"
          },
          "to": "/group/:groupId",
          "search": {
            "category": "about"
          }
        },
        {
          "when": {
            "op": "eq",
            "left": {
              "ref": "param",
              "key": "category"
            },
            "right": "photos"
          },
          "to": "/group/:groupId",
          "search": {
            "category": "photos"
          }
        },
        {
          "when": {
            "op": "always"
          },
          "to": "/group/:groupId",
          "search": {}
        }
      ]
    },
    {
      "id": "facebook.group.manage",
      "from": "/group/:groupId",
      "to": "/group/:groupId/manage",
      "search": {},
      "searchParams": {},
      "params": {
        "groupId": "string"
      },
      "mode": "push",
      "label": "group manage",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "facebook.group.settings",
      "from": "/group/:groupId/manage",
      "to": "/group/:groupId/settings",
      "search": {},
      "searchParams": {},
      "params": {
        "groupId": "string"
      },
      "mode": "push",
      "label": "group settings",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "facebook.group.description",
      "from": "/group/:groupId/settings",
      "to": "/group/:groupId/description",
      "search": {},
      "searchParams": {},
      "params": {
        "groupId": "string"
      },
      "mode": "push",
      "label": "group description",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "facebook.create.open",
      "from": [
        "/",
        "/group/:groupId",
        "/me",
        "/reels",
        "/friends",
        "/notifications"
      ],
      "to": "/create",
      "search": {},
      "searchParams": {
        "groupId": "string",
        "media": "string"
      },
      "params": {},
      "mode": "push",
      "label": "create open",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "facebook.create.gallery",
      "from": {
        "path": "/create",
        "search": {
          "panel": null
        }
      },
      "to": "/create",
      "search": {
        "panel": "gallery"
      },
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "create gallery",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      },
      "preserveParams": [
        "groupId"
      ]
    },
    {
      "id": "facebook.create.publish",
      "from": {
        "path": "/create",
        "search": {
          "panel": null
        }
      },
      "to": "/",
      "search": {},
      "searchParams": {},
      "params": {
        "postId": "string"
      },
      "mode": "push",
      "label": "create publish",
      "cases": [{"when":{"op":"exists","ref":{"ref":"param","key":"groupId"}},"to":"/group/:groupId","search":{}},{"when":{"op":"always"},"to":"/","search":{}}],
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "facebook.search.open",
      "from": [
        "/",
        "/groups",
        "/menu",
        "/friends",
        "/reels",
        "/notifications"
      ],
      "to": "/search",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "search open",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "facebook.search.submit",
      "from": [
        {
          "path": "/search",
          "search": {
            "category": null
          }
        },
        {
          "path": "/search",
          "search": {
            "category": "*"
          }
        }
      ],
      "to": "/search",
      "search": {},
      "searchParams": {
        "q": "string"
      },
      "params": {},
      "mode": "replace",
      "label": "search submit",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      },
      "preserveParams": [
        "category"
      ]
    },
    {
      "id": "facebook.search.category.switch",
      "from": [
        {
          "path": "/search",
          "search": {
            "category": null
          }
        },
        {
          "path": "/search",
          "search": {
            "category": "*"
          }
        }
      ],
      "to": "/search",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "replace",
      "label": "search category switch",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      },
      "cases": [
        {
          "when": {
            "op": "eq",
            "left": {
              "ref": "param",
              "key": "category"
            },
            "right": "people"
          },
          "to": "/search",
          "search": {
            "category": "people"
          }
        },
        {
          "when": {
            "op": "eq",
            "left": {
              "ref": "param",
              "key": "category"
            },
            "right": "groups"
          },
          "to": "/search",
          "search": {
            "category": "groups"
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
      "id": "facebook.profile.open",
      "from": [
        "/",
        "/friends",
        "/notifications",
        "/search",
        "/group/:groupId",
        "/post/:postId",
        "/messages/:chatId",
        "/me",
        "/profile/:userId",
        "/reels"
      ],
      "to": "/profile/:userId",
      "search": {},
      "searchParams": {},
      "params": {
        "userId": "string"
      },
      "mode": "push",
      "label": "profile open",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "facebook.profile.category.switch",
      "from": [
        {
          "path": "/profile/:userId",
          "search": {
            "category": null
          }
        },
        {
          "path": "/profile/:userId",
          "search": {
            "category": "*"
          }
        }
      ],
      "to": "/profile/:userId",
      "search": {},
      "searchParams": {},
      "params": {
        "userId": "string"
      },
      "mode": "replace",
      "label": "profile category switch",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      },
      "cases": [
        {
          "when": {
            "op": "eq",
            "left": {
              "ref": "param",
              "key": "category"
            },
            "right": "photos"
          },
          "to": "/profile/:userId",
          "search": {
            "category": "photos"
          }
        },
        {
          "when": {
            "op": "eq",
            "left": {
              "ref": "param",
              "key": "category"
            },
            "right": "reels"
          },
          "to": "/profile/:userId",
          "search": {
            "category": "reels"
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
      "id": "facebook.me.category.switch",
      "from": [
        {
          "path": "/me",
          "search": {
            "category": null
          }
        },
        {
          "path": "/me",
          "search": {
            "category": "*"
          }
        }
      ],
      "to": "/me",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "replace",
      "label": "me category switch",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      },
      "cases": [
        {
          "when": {
            "op": "eq",
            "left": {
              "ref": "param",
              "key": "category"
            },
            "right": "photos"
          },
          "to": "/me",
          "search": {
            "category": "photos"
          }
        },
        {
          "when": {
            "op": "eq",
            "left": {
              "ref": "param",
              "key": "category"
            },
            "right": "reels"
          },
          "to": "/me",
          "search": {
            "category": "reels"
          }
        },
        {
          "when": {
            "op": "always"
          },
          "to": "/me",
          "search": {}
        }
      ]
    },
    {
      "id": "facebook.post.open",
      "from": [
        "/",
        "/reels",
        "/notifications",
        "/me",
        "/profile/:userId",
        "/group/:groupId",
        "/search"
      ],
      "to": "/post/:postId",
      "search": {},
      "searchParams": {},
      "params": {
        "postId": "string"
      },
      "mode": "push",
      "label": "post open",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "facebook.original.open",
      "from": {
        "path": "/post/:postId",
        "search": {
          "panel": null
        }
      },
      "to": "/post/:postId",
      "search": {},
      "searchParams": {},
      "params": {
        "postId": "string"
      },
      "mode": "push",
      "label": "original open",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "facebook.post.comments",
      "from": {
        "path": "/post/:postId",
        "search": {
          "panel": null
        }
      },
      "to": "/post/:postId",
      "search": {
        "panel": "comments"
      },
      "searchParams": {},
      "params": {
        "postId": "string"
      },
      "mode": "push",
      "label": "post comments",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "facebook.post.share",
      "from": {
        "path": "/post/:postId",
        "search": {
          "panel": null
        }
      },
      "to": "/post/:postId",
      "search": {
        "panel": "share"
      },
      "searchParams": {},
      "params": {
        "postId": "string"
      },
      "mode": "push",
      "label": "post share",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "facebook.post.more",
      "from": {
        "path": "/post/:postId",
        "search": {
          "panel": null
        }
      },
      "to": "/post/:postId",
      "search": {
        "panel": "more"
      },
      "searchParams": {},
      "params": {
        "postId": "string"
      },
      "mode": "push",
      "label": "post more",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "facebook.comment.reply",
      "from": {
        "path": "/post/:postId",
        "search": {
          "panel": "comments"
        }
      },
      "to": "/post/:postId",
      "search": {
        "panel": "comments"
      },
      "searchParams": {
        "parentCommentId": "string"
      },
      "params": {
        "postId": "string"
      },
      "mode": "push",
      "label": "comment reply",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "facebook.share.audience.switch",
      "from": [
        {
          "path": "/post/:postId",
          "search": {
            "panel": "share",
            "audience": null
          }
        },
        {
          "path": "/post/:postId",
          "search": {
            "panel": "share",
            "audience": "public"
          }
        }
      ],
      "to": "/post/:postId",
      "search": {},
      "searchParams": {},
      "params": {
        "postId": "string"
      },
      "mode": "replace",
      "label": "share audience switch",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      },
      "cases": [
        {
          "when": {
            "op": "eq",
            "left": {
              "ref": "param",
              "key": "audience"
            },
            "right": "public"
          },
          "to": "/post/:postId",
          "search": {
            "panel": "share",
            "audience": "public"
          }
        },
        {
          "when": {
            "op": "always"
          },
          "to": "/post/:postId",
          "search": {
            "panel": "share"
          }
        }
      ]
    },
    {
      "id": "facebook.share.publish",
      "from": {
        "path": "/post/:postId",
        "search": {
          "panel": "share"
        }
      },
      "to": "/post/:postId",
      "search": {},
      "searchParams": {},
      "params": {
        "postId": "string"
      },
      "mode": "push",
      "label": "share publish",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "facebook.report.open",
      "from": {
        "path": "/post/:postId",
        "search": {
          "panel": "more"
        }
      },
      "to": "/post/:postId",
      "search": {
        "panel": "report"
      },
      "searchParams": {},
      "params": {
        "postId": "string"
      },
      "mode": "push",
      "label": "report open",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "facebook.report.reason",
      "from": {
        "path": "/post/:postId",
        "search": {
          "panel": "report"
        }
      },
      "to": "/post/:postId",
      "search": {
        "panel": "report",
        "reason": "platform"
      },
      "searchParams": {},
      "params": {
        "postId": "string"
      },
      "mode": "replace",
      "label": "report reason",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "facebook.report.confirm",
      "from": {
        "path": "/post/:postId",
        "search": {
          "panel": "report",
          "reason": "platform"
        }
      },
      "to": "/post/:postId",
      "search": {
        "panel": "reportConfirm",
        "reason": "platform"
      },
      "searchParams": {},
      "params": {
        "postId": "string"
      },
      "mode": "push",
      "label": "report confirm",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "facebook.report.submit",
      "from": {
        "path": "/post/:postId",
        "search": {
          "panel": "reportConfirm",
          "reason": "platform"
        }
      },
      "to": "/post/:postId",
      "search": {
        "panel": "reportDone"
      },
      "searchParams": {},
      "params": {
        "postId": "string"
      },
      "mode": "replace",
      "label": "report submit",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "facebook.messages.open",
      "from": [
        "/",
        "/menu",
        "/reels",
        "/friends",
        "/notifications"
      ],
      "to": "/messages",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "messages open",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "facebook.chat.open",
      "from": "/messages",
      "to": "/messages/:chatId",
      "search": {},
      "searchParams": {},
      "params": {
        "chatId": "string"
      },
      "mode": "push",
      "label": "chat open",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "facebook.profile.edit",
      "from": "/me",
      "to": "/me/edit",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "profile edit",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "facebook.profile.bio.open",
      "from": {
        "path": "/me/edit",
        "search": {
          "panel": null
        }
      },
      "to": "/me/edit/bio",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "profile bio open",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "facebook.profile.avatar.open",
      "from": {
        "path": "/me/edit",
        "search": {
          "panel": null
        }
      },
      "to": "/me/edit",
      "search": {
        "panel": "avatar"
      },
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "profile avatar open",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "facebook.profile.avatar.gallery",
      "from": {
        "path": "/me/edit",
        "search": {
          "panel": "avatar"
        }
      },
      "to": "/me/edit/avatar",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "profile avatar gallery",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "facebook.profile.avatar.preview",
      "from": {
        "path": "/me/edit/avatar",
        "search": {
          "panel": null
        }
      },
      "to": "/me/edit/avatar",
      "search": {
        "panel": "preview"
      },
      "searchParams": {
        "image": "string"
      },
      "params": {},
      "mode": "push",
      "label": "profile avatar preview",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "facebook.profile.avatar.save",
      "from": {
        "path": "/me/edit/avatar",
        "search": {
          "panel": "preview"
        }
      },
      "to": "/me/edit",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "replace",
      "label": "profile avatar save",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "facebook.feed.more",
      "from": [
        "/",
        "/reels",
        "/notifications",
        "/me",
        "/profile/:userId",
        "/group/:groupId",
        "/search"
      ],
      "to": "/post/:postId",
      "search": {
        "panel": "more"
      },
      "searchParams": {},
      "params": {
        "postId": "string"
      },
      "mode": "push",
      "label": "Open more",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "facebook.feed.comments",
      "from": [
        "/",
        "/reels",
        "/notifications",
        "/me",
        "/profile/:userId",
        "/group/:groupId",
        "/search"
      ],
      "to": "/post/:postId",
      "search": {
        "panel": "comments"
      },
      "searchParams": {},
      "params": {
        "postId": "string"
      },
      "mode": "push",
      "label": "Open comments",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    },
    {
      "id": "facebook.feed.share",
      "from": [
        "/",
        "/reels",
        "/notifications",
        "/me",
        "/profile/:userId",
        "/group/:groupId",
        "/search"
      ],
      "to": "/post/:postId",
      "search": {
        "panel": "share"
      },
      "searchParams": {},
      "params": {
        "postId": "string"
      },
      "mode": "push",
      "label": "Open share",
      "ui": {
        "placement": "content",
        "icon": "",
        "gesture": "tap"
      }
    }
  ],
  "capabilities": {
    "historyBack": true
  }
} as const satisfies NavigationDeclaration;
export type TransitionId = (typeof NAVIGATION_DECLARATION.transitions)[number]['id'];
