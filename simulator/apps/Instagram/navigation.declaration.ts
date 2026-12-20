import type { NavigationDeclaration } from './navigation.types';
export const NAVIGATION_DECLARATION = {
  "app": "instagram",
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
          "id": "instagram.attachments.base",
          "search": {},
          "description": "Photo selection",
          "actions": [
            {
              "id": "instagram.attachments.select.item",
              "label": "Image select",
              "behavior": "select",
              "paramsSchema": {
                "path": "string"
              }
            },
            {
              "id": "instagram.attachments.confirm",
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
          "id": "instagram.home.base",
          "search": {},
          "description": "home",
          "actions": [
            {
              "id": "instagram.post.like.toggle",
              "label": "post.like.toggle",
              "behavior": "toggle",
              "paramsSchema": {
                "postId": "string"
              }
            },
            {
              "id": "instagram.post.save.toggle",
              "label": "post.save.toggle",
              "behavior": "toggle",
              "paramsSchema": {
                "postId": "string"
              }
            }
          ]
        },
        {
          "id": "instagram.home.comments",
          "search": {
            "panel": "comments"
          },
          "description": "comments",
          "actions": [
            {
              "id": "instagram.comment.emoji.insert",
              "label": "Insert emoji",
              "behavior": "submit",
              "paramsSchema": {
                "postId": "string",
                "emoji": "string"
              }
            },
            {
              "id": "instagram.comment.replies.toggle",
              "label": "Expand replies",
              "behavior": "toggle",
              "paramsSchema": {}
            }
          ]
        },
        {
          "id": "instagram.home.reply",
          "search": {
            "panel": "reply"
          },
          "description": "reply",
          "actions": [
            {
              "id": "instagram.comment.emoji.insert",
              "label": "Insert emoji",
              "behavior": "submit",
              "paramsSchema": {
                "postId": "string",
                "emoji": "string"
              }
            },
            {
              "id": "instagram.comment.replies.toggle",
              "label": "Expand replies",
              "behavior": "toggle",
              "paramsSchema": {}
            }
          ]
        },
        {
          "id": "instagram.HomePage.share",
          "search": {
            "panel": "share"
          },
          "description": "share",
          "actions": [
            {
              "id": "instagram.post.copy",
              "label": "Copy content",
              "behavior": "submit",
              "paramsSchema": {
                "postId": "string"
              }
            }
          ]
        },
        {
          "id": "instagram.HomePage.options",
          "search": {
            "panel": "options"
          },
          "description": "options",
          "actions": [
            {
              "id": "instagram.post.copy",
              "label": "Copy content",
              "behavior": "submit",
              "paramsSchema": {
                "postId": "string"
              }
            }
          ]
        }
      ],
      "queryParams": {
        "postId": "string",
        "parentCommentId": "string",
        "panel": "string"
      },
      "description": "home"
    },
    {
      "path": "/reels",
      "component": "ReelsPage",
      "params": {},
      "entryPoint": "none",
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
          "id": "instagram.reels.base",
          "search": {},
          "description": "reels",
          "actions": [
            {
              "id": "instagram.reel.play.toggle",
              "label": "reel.play.toggle",
              "behavior": "toggle",
              "paramsSchema": {
                "postId": "string"
              }
            }
          ]
        },
        {
          "id": "instagram.reels.comments",
          "search": {
            "panel": "comments"
          },
          "description": "comments",
          "actions": [
            {
              "id": "instagram.comment.emoji.insert",
              "label": "Insert emoji",
              "behavior": "submit",
              "paramsSchema": {
                "postId": "string",
                "emoji": "string"
              }
            },
            {
              "id": "instagram.comment.replies.toggle",
              "label": "Expand replies",
              "behavior": "toggle",
              "paramsSchema": {}
            }
          ]
        },
        {
          "id": "instagram.reels.reply",
          "search": {
            "panel": "reply"
          },
          "description": "reply",
          "actions": [
            {
              "id": "instagram.comment.emoji.insert",
              "label": "Insert emoji",
              "behavior": "submit",
              "paramsSchema": {
                "postId": "string",
                "emoji": "string"
              }
            },
            {
              "id": "instagram.comment.replies.toggle",
              "label": "Expand replies",
              "behavior": "toggle",
              "paramsSchema": {}
            }
          ]
        },
        {
          "id": "instagram.ReelsPage.share",
          "search": {
            "panel": "share"
          },
          "description": "share",
          "actions": [
            {
              "id": "instagram.post.copy",
              "label": "Copy content",
              "behavior": "submit",
              "paramsSchema": {
                "postId": "string"
              }
            }
          ]
        },
        {
          "id": "instagram.ReelsPage.options",
          "search": {
            "panel": "options"
          },
          "description": "options",
          "actions": [
            {
              "id": "instagram.post.copy",
              "label": "Copy content",
              "behavior": "submit",
              "paramsSchema": {
                "postId": "string"
              }
            }
          ]
        }
      ],
      "queryParams": {
        "postId": "string",
        "parentCommentId": "string",
        "panel": "string"
      },
      "description": "reels"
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
          "description": "Page content"
        }
      ],
      "uiStates": [
        {
          "id": "instagram.messages.base",
          "search": {},
          "description": "messages",
          "actions": [
            {
              "id": "instagram.chat.search.input",
              "label": "chat.search.input",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            }
          ]
        }
      ],
      "queryParams": {},
      "description": "messages"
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
          "description": "Page content"
        }
      ],
      "uiStates": [
        {
          "id": "instagram.explore.base",
          "search": {},
          "description": "explore",
          "actions": [
            {
              "id": "instagram.search.input",
              "label": "search.input",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            }
          ]
        }
      ],
      "queryParams": {},
      "description": "explore"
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
          "description": "Page content"
        }
      ],
      "uiStates": [
        {
          "id": "instagram.me.base",
          "search": {},
          "description": "me",
          "actions": [
            {
              "id": "instagram.profile.grid.select",
              "label": "Profile grid",
              "behavior": "select",
              "paramsSchema": {
                "tab": "string"
              }
            },
            {
              "id": "instagram.profile.copy",
              "label": "Copy profile link",
              "behavior": "submit",
              "paramsSchema": {
                "userId": "string"
              }
            }
          ]
        }
      ],
      "queryParams": {
        "tab": "string"
      },
      "description": "me"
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
          "description": "Page content"
        }
      ],
      "uiStates": [
        {
          "id": "instagram.profile.base",
          "search": {},
          "description": "profile",
          "actions": [
            {
              "id": "instagram.user.follow.toggle",
              "label": "user.follow.toggle",
              "behavior": "toggle",
              "paramsSchema": {
                "userId": "string"
              }
            },
            {
              "id": "instagram.profile.grid.select",
              "label": "Profile grid",
              "behavior": "select",
              "paramsSchema": {
                "tab": "string"
              }
            },
            {
              "id": "instagram.profile.copy",
              "label": "Copy profile link",
              "behavior": "submit",
              "paramsSchema": {
                "userId": "string"
              }
            }
          ]
        }
      ],
      "queryParams": {
        "tab": "string"
      },
      "description": "profile"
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
          "id": "instagram.post.base",
          "search": {},
          "description": "post",
          "actions": []
        },
        {
          "id": "instagram.post.comments",
          "search": {
            "panel": "comments"
          },
          "description": "comments",
          "actions": [
            {
              "id": "instagram.comment.body.input",
              "label": "comment.body.input",
              "behavior": "input",
              "paramsSchema": {
                "postId": "string",
                "parentCommentId": "string",
                "value": "string"
              }
            },
            {
              "id": "instagram.comment.send.submit",
              "label": "comment.send.submit",
              "behavior": "submit",
              "paramsSchema": {
                "postId": "string",
                "parentCommentId": "string"
              }
            },
            {
              "id": "instagram.comment.emoji.insert",
              "label": "Insert emoji",
              "behavior": "submit",
              "paramsSchema": {
                "postId": "string",
                "emoji": "string"
              }
            },
            {
              "id": "instagram.comment.replies.toggle",
              "label": "Expand replies",
              "behavior": "toggle",
              "paramsSchema": {}
            }
          ]
        },
        {
          "id": "instagram.post.reply",
          "search": {
            "panel": "reply"
          },
          "description": "reply",
          "actions": [
            {
              "id": "instagram.comment.emoji.insert",
              "label": "Insert emoji",
              "behavior": "submit",
              "paramsSchema": {
                "postId": "string",
                "emoji": "string"
              }
            },
            {
              "id": "instagram.comment.replies.toggle",
              "label": "Expand replies",
              "behavior": "toggle",
              "paramsSchema": {}
            }
          ]
        },
        {
          "id": "instagram.PostPage.share",
          "search": {
            "panel": "share"
          },
          "description": "share",
          "actions": [
            {
              "id": "instagram.post.copy",
              "label": "Copy content",
              "behavior": "submit",
              "paramsSchema": {
                "postId": "string"
              }
            }
          ]
        },
        {
          "id": "instagram.PostPage.options",
          "search": {
            "panel": "options"
          },
          "description": "options",
          "actions": [
            {
              "id": "instagram.post.copy",
              "label": "Copy content",
              "behavior": "submit",
              "paramsSchema": {
                "postId": "string"
              }
            }
          ]
        }
      ],
      "queryParams": {
        "postId": "string",
        "parentCommentId": "string",
        "panel": "string"
      },
      "description": "post"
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
          "description": "Page content"
        }
      ],
      "uiStates": [
        {
          "id": "instagram.chat.base",
          "search": {},
          "description": "chat",
          "actions": [
            {
              "id": "instagram.chat.body.input",
              "label": "chat.body.input",
              "behavior": "input",
              "paramsSchema": {
                "chatId": "string",
                "value": "string"
              }
            },
            {
              "id": "instagram.chat.send.submit",
              "label": "chat.send.submit",
              "behavior": "submit",
              "paramsSchema": {
                "chatId": "string"
              }
            },
            {
              "id": "instagram.attachments.remove",
              "label": "Remove photo",
              "behavior": "other",
              "paramsSchema": {
                "path": "string"
              }
            }
          ]
        }
      ],
      "queryParams": {},
      "description": "chat"
    },
    {
      "path": "/create",
      "component": "GalleryPage",
      "params": {},
      "entryPoint": "none",
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "Page content"
        }
      ],
      "uiStates": [
        {
          "id": "instagram.create.base",
          "search": {},
          "description": "create",
          "actions": [
            {
              "id": "instagram.media.select.photo",
              "label": "media.select",
              "behavior": "select",
              "paramsSchema": {
                "path": "string"
              }
            }
          ]
        }
      ],
      "queryParams": {},
      "description": "create"
    },
    {
      "path": "/create/edit",
      "component": "PreviewPage",
      "params": {},
      "entryPoint": "none",
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "Page content"
        }
      ],
      "uiStates": [
        {
          "id": "instagram.preview.base",
          "search": {},
          "description": "preview",
          "actions": []
        }
      ],
      "queryParams": {},
      "description": "preview"
    },
    {
      "path": "/create/caption",
      "component": "CaptionPage",
      "params": {},
      "entryPoint": "none",
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "Page content"
        }
      ],
      "uiStates": [
        {
          "id": "instagram.caption.base",
          "search": {},
          "description": "caption",
          "actions": [
            {
              "id": "instagram.post.caption.input",
              "label": "post.caption.input",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            }
          ]
        }
      ],
      "queryParams": {},
      "description": "caption"
    },
    {
      "path": "/me/edit",
      "component": "EditProfilePage",
      "params": {},
      "entryPoint": "none",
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
          "id": "instagram.edit.base",
          "search": {},
          "description": "edit",
          "actions": []
        },
        {
          "id": "instagram.edit.avatar",
          "search": {
            "panel": "avatar"
          },
          "description": "avatar"
        }
      ],
      "queryParams": {
        "postId": "string",
        "parentCommentId": "string"
      },
      "description": "edit"
    },
    {
      "path": "/me/edit/name",
      "component": "NamePage",
      "params": {},
      "entryPoint": "none",
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "Page content"
        }
      ],
      "uiStates": [
        {
          "id": "instagram.name.base",
          "search": {},
          "description": "name",
          "actions": [
            {
              "id": "instagram.profile.name.input",
              "label": "profile.name.input",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            }
          ]
        }
      ],
      "queryParams": {},
      "description": "name"
    },
    {
      "path": "/me/edit/bio",
      "component": "BioPage",
      "params": {},
      "entryPoint": "none",
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "Page content"
        }
      ],
      "uiStates": [
        {
          "id": "instagram.bio.base",
          "search": {},
          "description": "bio",
          "actions": [
            {
              "id": "instagram.profile.bio.input",
              "label": "profile.bio.input",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            }
          ]
        }
      ],
      "queryParams": {},
      "description": "bio"
    },
    {
      "path": "/me/edit/photo",
      "component": "AvatarPage",
      "params": {},
      "entryPoint": "none",
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "Page content"
        }
      ],
      "uiStates": [
        {
          "id": "instagram.photo.base",
          "search": {},
          "description": "photo",
          "actions": [
            {
              "id": "instagram.avatar.select.photo",
              "label": "avatar.select",
              "behavior": "select",
              "paramsSchema": {
                "path": "string"
              }
            }
          ]
        }
      ],
      "queryParams": {},
      "description": "photo"
    }
  ],
  "transitions": [
    {
      "id": "instagram.attachments.open",
      "from": [
        {
          "path": "/messages/:chatId",
          "search": {}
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
      "id": "instagram.tab.home",
      "from": [
        "/",
        "/reels",
        "/messages",
        "/explore",
        "/me"
      ],
      "to": "/",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "replace",
      "label": "tab.home",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "instagram.tab.reels",
      "from": [
        "/",
        "/reels",
        "/messages",
        "/explore",
        "/me"
      ],
      "to": "/reels",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "replace",
      "label": "tab.reels",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "instagram.tab.messages",
      "from": [
        "/",
        "/reels",
        "/messages",
        "/explore",
        "/me"
      ],
      "to": "/messages",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "replace",
      "label": "tab.messages",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "instagram.tab.explore",
      "from": [
        "/",
        "/reels",
        "/messages",
        "/explore",
        "/me"
      ],
      "to": "/explore",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "replace",
      "label": "tab.explore",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "instagram.tab.me",
      "from": [
        "/",
        "/reels",
        "/messages",
        "/explore",
        "/me"
      ],
      "to": "/me",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "replace",
      "label": "tab.me",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "instagram.create.open",
      "from": [
        "/",
        "/me"
      ],
      "to": "/create",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "create.open",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "instagram.post.open",
      "from": [
        "/",
        "/explore",
        "/me",
        "/profile/:userId"
      ],
      "to": "/post/:postId",
      "search": {},
      "searchParams": {},
      "params": {
        "postId": "string"
      },
      "mode": "push",
      "label": "post.open",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "instagram.profile.open",
      "from": [
        "/",
        "/reels",
        "/post/:postId",
        "/explore"
      ],
      "to": "/profile/:userId",
      "search": {},
      "searchParams": {},
      "params": {
        "userId": "string"
      },
      "mode": "push",
      "label": "profile.open",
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
              "key": "userId"
            },
            "right": "me"
          },
          "to": "/me",
          "search": {}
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
      "id": "instagram.comment.open",
      "from": [
        "/",
        "/reels",
        "/post/:postId"
      ],
      "to": "/post/:postId",
      "search": {
        "panel": "comments"
      },
      "searchParams": {
        "postId": "string",
        "parentCommentId": "string"
      },
      "params": {
        "postId": "string"
      },
      "mode": "push",
      "label": "comment.open",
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
              "key": "origin"
            },
            "right": "home"
          },
          "to": "/",
          "search": {
            "panel": "comments"
          }
        },
        {
          "when": {
            "op": "eq",
            "left": {
              "ref": "param",
              "key": "origin"
            },
            "right": "reels"
          },
          "to": "/reels",
          "search": {
            "panel": "comments"
          }
        },
        {
          "when": {
            "op": "always"
          },
          "to": "/post/:postId",
          "search": {
            "panel": "comments"
          }
        }
      ]
    },
    {
      "id": "instagram.reply.open",
      "from": [
        "/",
        "/reels",
        "/post/:postId"
      ],
      "to": "/post/:postId",
      "search": {
        "panel": "reply"
      },
      "searchParams": {
        "postId": "string",
        "parentCommentId": "string"
      },
      "params": {
        "postId": "string"
      },
      "mode": "push",
      "label": "reply.open",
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
              "key": "origin"
            },
            "right": "home"
          },
          "to": "/",
          "search": {
            "panel": "reply"
          }
        },
        {
          "when": {
            "op": "eq",
            "left": {
              "ref": "param",
              "key": "origin"
            },
            "right": "reels"
          },
          "to": "/reels",
          "search": {
            "panel": "reply"
          }
        },
        {
          "when": {
            "op": "always"
          },
          "to": "/post/:postId",
          "search": {
            "panel": "reply"
          }
        }
      ]
    },
    {
      "id": "instagram.chat.open",
      "from": "/messages",
      "to": "/messages/:chatId",
      "search": {},
      "searchParams": {},
      "params": {
        "chatId": "string"
      },
      "mode": "push",
      "label": "chat.open",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "instagram.create.preview",
      "from": "/create",
      "to": "/create/edit",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "create.preview",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "instagram.create.caption",
      "from": "/create/edit",
      "to": "/create/caption",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "create.caption",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "instagram.post.publish",
      "from": "/create/caption",
      "to": "/",
      "search": {},
      "searchParams": {},
      "params": {
        "postId": "string"
      },
      "mode": "push",
      "label": "post.publish",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "instagram.profile.edit",
      "from": "/me",
      "to": "/me/edit",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "profile.edit",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "instagram.profile.name.open",
      "from": "/me/edit",
      "to": "/me/edit/name",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "profile.name.open",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "instagram.profile.bio.open",
      "from": "/me/edit",
      "to": "/me/edit/bio",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "profile.bio.open",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "instagram.profile.avatar.open",
      "from": "/me/edit",
      "to": "/me/edit",
      "search": {
        "panel": "avatar"
      },
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "profile.avatar.open",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "instagram.profile.avatar.gallery",
      "from": "/me/edit",
      "to": "/me/edit/photo",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "profile.avatar.gallery",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "instagram.profile.name.save",
      "from": "/me/edit/name",
      "to": "/me/edit",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "profile.name.save",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "instagram.profile.bio.save",
      "from": "/me/edit/bio",
      "to": "/me/edit",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "profile.bio.save",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "instagram.profile.avatar.save",
      "from": "/me/edit/photo",
      "to": "/me/edit",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "profile.avatar.save",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "instagram.share.open",
      "from": [
        "/",
        "/reels",
        "/post/:postId"
      ],
      "to": "/post/:postId",
      "search": {
        "panel": "share"
      },
      "searchParams": {
        "postId": "string"
      },
      "params": {
        "postId": "string"
      },
      "mode": "push",
      "label": "share.open",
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
              "key": "origin"
            },
            "right": "home"
          },
          "to": "/",
          "search": {
            "panel": "share"
          }
        },
        {
          "when": {
            "op": "eq",
            "left": {
              "ref": "param",
              "key": "origin"
            },
            "right": "reels"
          },
          "to": "/reels",
          "search": {
            "panel": "share"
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
      "id": "instagram.options.open",
      "from": [
        "/",
        "/reels",
        "/post/:postId"
      ],
      "to": "/post/:postId",
      "search": {
        "panel": "options"
      },
      "searchParams": {
        "postId": "string"
      },
      "params": {
        "postId": "string"
      },
      "mode": "push",
      "label": "options.open",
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
              "key": "origin"
            },
            "right": "home"
          },
          "to": "/",
          "search": {
            "panel": "options"
          }
        },
        {
          "when": {
            "op": "eq",
            "left": {
              "ref": "param",
              "key": "origin"
            },
            "right": "reels"
          },
          "to": "/reels",
          "search": {
            "panel": "options"
          }
        },
        {
          "when": {
            "op": "always"
          },
          "to": "/post/:postId",
          "search": {
            "panel": "options"
          }
        }
      ]
    }
  ],
  "capabilities": {
    "historyBack": true
  }
} as const satisfies NavigationDeclaration;
export type TransitionId = (typeof NAVIGATION_DECLARATION.transitions)[number]['id'];
