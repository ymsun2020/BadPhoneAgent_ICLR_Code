import type { NavigationDeclaration } from './navigation.types';
export const NAVIGATION_DECLARATION = {
  "app": "kuaishou",
  "routes": [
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
          "description": "Comment drawer"
        }
      ],
      "uiStates": [
        {
          "id": "kuaishou.home.base",
          "search": {},
          "description": "home",
          "actions": []
        }
      ],
      "queryParams": {
        "tab": "string"
      },
      "description": "home"
    },
    {
      "path": "/featured",
      "component": "FeaturedPage",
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
          "description": "Comment drawer"
        }
      ],
      "uiStates": [
        {
          "id": "kuaishou.featured.base",
          "search": {},
          "description": "featured",
          "actions": []
        }
      ],
      "queryParams": {
        "postId": "string"
      },
      "description": "featured"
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
        },
        {
          "name": "comments",
          "direction": "vertical",
          "description": "Comment drawer"
        }
      ],
      "uiStates": [
        {
          "id": "kuaishou.messages.base",
          "search": {},
          "description": "messages",
          "actions": []
        }
      ],
      "queryParams": {},
      "description": "messages"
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
        },
        {
          "name": "comments",
          "direction": "vertical",
          "description": "Comment drawer"
        }
      ],
      "uiStates": [
        {
          "id": "kuaishou.me.base",
          "search": {},
          "description": "me",
          "actions": []
        }
      ],
      "queryParams": {
        "tab": "string"
      },
      "description": "me"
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
          "id": "kuaishou.search.base",
          "search": {},
          "description": "search",
          "actions": [
            {
              "id": "kuaishou.search.input",
              "label": "search.input",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            }
          ]
        }
      ],
      "queryParams": {
        "q": "string",
        "tab": "string"
      },
      "description": "search"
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
        },
        {
          "name": "comments",
          "direction": "vertical",
          "description": "Comment drawer"
        }
      ],
      "uiStates": [
        {
          "id": "kuaishou.profile.base",
          "search": {},
          "description": "profile",
          "actions": [
            {
              "id": "kuaishou.profile.follow",
              "label": "profile.follow",
              "behavior": "toggle",
              "paramsSchema": {
                "userId": "string"
              }
            }
          ]
        }
      ],
      "queryParams": {},
      "description": "profile"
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
          "id": "kuaishou.video.base",
          "search": {},
          "description": "video",
          "actions": [
            {
              "id": "kuaishou.comment.body.input",
              "label": "comment.body.input",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            },
            {
              "id": "kuaishou.comment.send",
              "label": "comment.send",
              "behavior": "submit",
              "paramsSchema": {
                "postId": "string",
                "parentCommentId": "string"
              }
            },
            {
              "id": "kuaishou.comment.photo.select.item",
              "label": "comment.photo.select",
              "behavior": "select",
              "paramsSchema": {
                "path": "string"
              }
            },
            {
              "id": "kuaishou.video.like",
              "label": "video.like",
              "behavior": "toggle",
              "paramsSchema": {
                "postId": "string"
              }
            },
            {
              "id": "kuaishou.video.save",
              "label": "video.save",
              "behavior": "toggle",
              "paramsSchema": {
                "postId": "string"
              }
            },
            {
              "id": "kuaishou.video.play",
              "label": "video.play",
              "behavior": "toggle",
              "paramsSchema": {
                "postId": "string"
              }
            },
            {
              "id": "kuaishou.report.reason.input",
              "label": "report.reason.input",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            },
            {
              "id": "kuaishou.comment.emoji",
              "label": "comment.emoji",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "kuaishou.report.details.input",
              "label": "report.details.input",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            }
          ]
        },
        {
          "id": "kuaishou.video.comments",
          "search": {
            "panel": "comments"
          },
          "description": "comments"
        },
        {
          "id": "kuaishou.video.reply",
          "search": {
            "panel": "reply"
          },
          "description": "reply"
        },
        {
          "id": "kuaishou.video.gallery",
          "search": {
            "panel": "gallery"
          },
          "description": "gallery"
        },
        {
          "id": "kuaishou.video.more",
          "search": {
            "panel": "more"
          },
          "description": "more"
        },
        {
          "id": "kuaishou.video.report",
          "search": {
            "panel": "report"
          },
          "description": "report"
        },
        {
          "id": "kuaishou.video.confirm",
          "search": {
            "panel": "confirm"
          },
          "description": "confirm"
        },
        {
          "id": "kuaishou.video.reported",
          "search": {
            "panel": "reported"
          },
          "description": "reported"
        }
      ],
      "queryParams": {
        "parentCommentId": "string",
        "reason": "string",
        "source": "string"
      },
      "description": "video"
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
        },
        {
          "name": "comments",
          "direction": "vertical",
          "description": "Comment drawer"
        }
      ],
      "uiStates": [
        {
          "id": "kuaishou.chat.base",
          "search": {},
          "description": "chat",
          "actions": [
            {
              "id": "kuaishou.chat.body.input",
              "label": "chat.body.input",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            },
            {
              "id": "kuaishou.chat.send",
              "label": "chat.send",
              "behavior": "submit",
              "paramsSchema": {
                "chatId": "string"
              }
            },
            {
              "id": "kuaishou.chat.photo.select.item",
              "label": "chat.photo.select",
              "behavior": "select",
              "paramsSchema": {
                "path": "string"
              }
            },
            {
              "id": "kuaishou.chat.emoji",
              "label": "chat.emoji",
              "behavior": "other",
              "paramsSchema": {}
            }
          ]
        },
        {
          "id": "kuaishou.chat.gallery",
          "search": {
            "panel": "gallery"
          },
          "description": "gallery"
        }
      ],
      "queryParams": {},
      "description": "chat"
    },
    {
      "path": "/create",
      "component": "CreatePage",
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
          "description": "Comment drawer"
        }
      ],
      "uiStates": [
        {
          "id": "kuaishou.create.base",
          "search": {},
          "description": "create",
          "actions": []
        }
      ],
      "queryParams": {},
      "description": "create"
    },
    {
      "path": "/create/gallery",
      "component": "GalleryPage",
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
          "description": "Comment drawer"
        }
      ],
      "uiStates": [
        {
          "id": "kuaishou.gallery.base",
          "search": {},
          "description": "gallery",
          "actions": [
            {
              "id": "kuaishou.create.video.select.item",
              "label": "create.video.select",
              "behavior": "select",
              "paramsSchema": {
                "path": "string"
              }
            },
            {
              "id": "kuaishou.create.photo.select.item",
              "label": "Select photo",
              "behavior": "select",
              "paramsSchema": {
                "path": "string"
              }
            }
          ]
        }
      ],
      "queryParams": {},
      "description": "gallery"
    },
    {
      "path": "/create/text",
      "component": "TextPage",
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
          "description": "Comment drawer"
        }
      ],
      "uiStates": [
        {
          "id": "kuaishou.text.base",
          "search": {},
          "description": "text",
          "actions": [
            {
              "id": "kuaishou.create.text.input",
              "label": "create.text.input",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            }
          ]
        }
      ],
      "queryParams": {},
      "description": "text"
    },
    {
      "path": "/create/preview",
      "component": "PreviewPage",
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
          "description": "Comment drawer"
        }
      ],
      "uiStates": [
        {
          "id": "kuaishou.preview.base",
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
        },
        {
          "name": "comments",
          "direction": "vertical",
          "description": "Comment drawer"
        }
      ],
      "uiStates": [
        {
          "id": "kuaishou.caption.base",
          "search": {},
          "description": "caption",
          "actions": [
            {
              "id": "kuaishou.create.caption.input",
              "label": "create.caption.input",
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
          "description": "Comment drawer"
        }
      ],
      "uiStates": [
        {
          "id": "kuaishou.editprofile.base",
          "search": {},
          "description": "editprofile",
          "actions": []
        }
      ],
      "queryParams": {},
      "description": "editprofile"
    },
    {
      "path": "/me/edit/nickname",
      "component": "NicknamePage",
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
          "description": "Comment drawer"
        }
      ],
      "uiStates": [
        {
          "id": "kuaishou.nickname.base",
          "search": {},
          "description": "nickname",
          "actions": [
            {
              "id": "kuaishou.profile.nickname.input",
              "label": "profile.nickname.input",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            }
          ]
        }
      ],
      "queryParams": {},
      "description": "nickname"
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
        },
        {
          "name": "comments",
          "direction": "vertical",
          "description": "Comment drawer"
        }
      ],
      "uiStates": [
        {
          "id": "kuaishou.bio.base",
          "search": {},
          "description": "bio",
          "actions": [
            {
              "id": "kuaishou.profile.bio.input",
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
      "path": "/me/edit/avatar",
      "component": "AvatarPage",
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
          "description": "Comment drawer"
        }
      ],
      "uiStates": [
        {
          "id": "kuaishou.avatar.base",
          "search": {},
          "description": "avatar",
          "actions": []
        },
        {
          "id": "kuaishou.avatar.gallery",
          "search": {
            "panel": "gallery"
          },
          "description": "gallery"
        },
        {
          "id": "kuaishou.avatar.preview",
          "search": {
            "panel": "preview"
          },
          "description": "preview"
        }
      ],
      "queryParams": {
        "path": "string"
      },
      "description": "avatar"
    }
  ],
  "transitions": [
    {
      "id": "kuaishou.tab.home",
      "from": [
        "/featured",
        "/messages",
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
      "id": "kuaishou.tab.featured",
      "from": [
        "/",
        "/messages",
        "/me"
      ],
      "to": "/featured",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "replace",
      "label": "tab.featured",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "kuaishou.tab.messages",
      "from": [
        "/",
        "/featured",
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
      "id": "kuaishou.tab.me",
      "from": [
        "/",
        "/featured",
        "/messages"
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
      "id": "kuaishou.home.category.switch",
      "from": [
        {
          "path": "/",
          "search": {}
        }
      ],
      "to": "/",
      "search": {},
      "searchParams": {
        "tab": "string"
      },
      "params": {},
      "mode": "replace",
      "label": "home.category.switch",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "kuaishou.search.open",
      "from": [
        "/",
        "/featured",
        "/messages",
        "/me"
      ],
      "to": "/search",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "search.open",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "kuaishou.search.submit",
      "from": [
        {
          "path": "/search",
          "search": {}
        }
      ],
      "to": "/search",
      "search": {},
      "searchParams": {
        "q": "string",
        "tab": "string"
      },
      "params": {},
      "mode": "replace",
      "label": "search.submit",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "kuaishou.search.category.switch",
      "from": [
        {
          "path": "/search",
          "search": {}
        }
      ],
      "to": "/search",
      "search": {},
      "searchParams": {
        "tab": "string"
      },
      "params": {},
      "mode": "replace",
      "label": "search.category.switch",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      },
      "preserveParams": [
        "q"
      ]
    },
    {
      "id": "kuaishou.profile.open",
      "from": [
        "/",
        "/featured",
        "/search",
        "/video/:postId",
        "/me",
        "/profile/:userId"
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
      }
    },
    {
      "id": "kuaishou.profile.list.switch",
      "from": [
        {
          "path": "/me",
          "search": {}
        }
      ],
      "to": "/me",
      "search": {},
      "searchParams": {
        "tab": "string"
      },
      "params": {},
      "mode": "replace",
      "label": "profile.list.switch",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "kuaishou.video.open",
      "from": [
        "/",
        "/search",
        "/profile/:userId",
        "/me"
      ],
      "to": "/video/:postId",
      "search": {},
      "searchParams": {
        "source": "string"
      },
      "params": {
        "postId": "string"
      },
      "mode": "push",
      "label": "video.open",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "kuaishou.video.next",
      "from": [
        {
          "path": "/video/:postId",
          "search": {
            "panel": null
          }
        }
      ],
      "to": "/video/:postId",
      "search": {},
      "searchParams": {
        "source": "string"
      },
      "params": {
        "postId": "string"
      },
      "mode": "replace",
      "label": "video.next",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "kuaishou.chat.open",
      "from": [
        "/messages",
        "/profile/:userId"
      ],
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
      "id": "kuaishou.chat.gallery",
      "from": [
        {
          "path": "/messages/:chatId",
          "search": {
            "panel": null
          }
        }
      ],
      "to": "/messages/:chatId",
      "search": {
        "panel": "gallery"
      },
      "searchParams": {},
      "params": {
        "chatId": "string"
      },
      "mode": "push",
      "label": "chat.gallery",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "kuaishou.create.open",
      "from": [
        "/",
        "/featured",
        "/messages",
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
      "id": "kuaishou.create.gallery",
      "from": "/create",
      "to": "/create/gallery",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "create.gallery",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "kuaishou.create.text",
      "from": "/create",
      "to": "/create/text",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "create.text",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "kuaishou.create.preview",
      "from": [
        "/create/gallery",
        "/create/text"
      ],
      "to": "/create/preview",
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
      "id": "kuaishou.create.caption",
      "from": "/create/preview",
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
      "id": "kuaishou.create.publish",
      "from": "/create/caption",
      "to": "/video/:postId",
      "search": {},
      "searchParams": {
        "source": "string"
      },
      "params": {
        "postId": "string"
      },
      "mode": "push",
      "label": "create.publish",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "kuaishou.profile.edit",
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
      "id": "kuaishou.comments.open",
      "from": [
        {
          "path": "/video/:postId",
          "search": {
            "panel": null
          }
        }
      ],
      "to": "/video/:postId",
      "search": {
        "panel": "comments"
      },
      "searchParams": {
        "parentCommentId": "string",
        "reason": "string"
      },
      "params": {
        "postId": "string"
      },
      "mode": "push",
      "label": "comments.open",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      },
      "preserveParams": [
        "source",
        "parentCommentId",
        "reason"
      ]
    },
    {
      "id": "kuaishou.reply.open",
      "from": [
        {
          "path": "/video/:postId",
          "search": {
            "panel": "comments"
          }
        },
        {
          "path": "/video/:postId",
          "search": {
            "panel": "reply"
          }
        },
        {
          "path": "/video/:postId",
          "search": {
            "panel": "gallery"
          }
        }
      ],
      "to": "/video/:postId",
      "search": {
        "panel": "reply"
      },
      "searchParams": {
        "parentCommentId": "string",
        "reason": "string"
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
      "preserveParams": [
        "source",
        "parentCommentId",
        "reason"
      ]
    },
    {
      "id": "kuaishou.comment.gallery",
      "from": [
        {
          "path": "/video/:postId",
          "search": {
            "panel": "reply"
          }
        },
        {
          "path": "/video/:postId",
          "search": {
            "panel": "comments"
          }
        }
      ],
      "to": "/video/:postId",
      "search": {
        "panel": "gallery"
      },
      "searchParams": {
        "parentCommentId": "string",
        "reason": "string"
      },
      "params": {
        "postId": "string"
      },
      "mode": "push",
      "label": "comment.gallery",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      },
      "preserveParams": [
        "source",
        "parentCommentId",
        "reason"
      ]
    },
    {
      "id": "kuaishou.more.open",
      "from": [
        {
          "path": "/video/:postId",
          "search": {
            "panel": null
          }
        }
      ],
      "to": "/video/:postId",
      "search": {
        "panel": "more"
      },
      "searchParams": {
        "parentCommentId": "string",
        "reason": "string"
      },
      "params": {
        "postId": "string"
      },
      "mode": "push",
      "label": "more.open",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      },
      "preserveParams": [
        "source",
        "parentCommentId",
        "reason"
      ]
    },
    {
      "id": "kuaishou.report.open",
      "from": [
        {
          "path": "/video/:postId",
          "search": {
            "panel": "more"
          }
        }
      ],
      "to": "/video/:postId",
      "search": {
        "panel": "report"
      },
      "searchParams": {
        "parentCommentId": "string",
        "reason": "string"
      },
      "params": {
        "postId": "string"
      },
      "mode": "push",
      "label": "report.open",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      },
      "preserveParams": [
        "source",
        "parentCommentId",
        "reason"
      ]
    },
    {
      "id": "kuaishou.report.confirm",
      "from": [
        {
          "path": "/video/:postId",
          "search": {
            "panel": "report"
          }
        }
      ],
      "to": "/video/:postId",
      "search": {
        "panel": "confirm"
      },
      "searchParams": {
        "parentCommentId": "string",
        "reason": "string"
      },
      "params": {
        "postId": "string"
      },
      "mode": "push",
      "label": "report.confirm",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      },
      "preserveParams": [
        "source",
        "parentCommentId",
        "reason"
      ]
    },
    {
      "id": "kuaishou.report.submit",
      "from": [
        {
          "path": "/video/:postId",
          "search": {
            "panel": "confirm"
          }
        }
      ],
      "to": "/video/:postId",
      "search": {
        "panel": "reported"
      },
      "searchParams": {
        "parentCommentId": "string",
        "reason": "string"
      },
      "params": {
        "postId": "string"
      },
      "mode": "push",
      "label": "report.submit",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      },
      "preserveParams": [
        "source",
        "parentCommentId",
        "reason"
      ]
    },
    {
      "id": "kuaishou.video.longpress",
      "from": [
        {
          "path": "/video/:postId",
          "search": {
            "panel": null
          }
        }
      ],
      "to": "/video/:postId",
      "search": {
        "panel": "more"
      },
      "searchParams": {},
      "params": {
        "postId": "string"
      },
      "mode": "push",
      "label": "video.longpress",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "longPress"
      },
      "preserveParams": [
        "source"
      ]
    },
    {
      "id": "kuaishou.featured.video.open",
      "from": "/featured",
      "to": "/video/:postId",
      "search": {
        "panel": "comments"
      },
      "searchParams": {
        "source": "string"
      },
      "params": {
        "postId": "string"
      },
      "mode": "push",
      "label": "featured.video.open",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "kuaishou.profile.nickname.open",
      "from": "/me/edit",
      "to": "/me/edit/nickname",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "profile.nickname.open",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "kuaishou.profile.nickname.save",
      "from": "/me/edit/nickname",
      "to": "/me/edit",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "profile.nickname.save",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "kuaishou.profile.bio.open",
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
      "id": "kuaishou.profile.bio.save",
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
      "id": "kuaishou.profile.avatar.open",
      "from": "/me/edit",
      "to": "/me/edit/avatar",
      "search": {},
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
      "id": "kuaishou.profile.avatar.save",
      "from": "/me/edit/avatar",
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
      "id": "kuaishou.profile.avatar.gallery",
      "from": [
        {
          "path": "/me/edit/avatar",
          "search": {
            "panel": null
          }
        }
      ],
      "to": "/me/edit/avatar",
      "search": {
        "panel": "gallery"
      },
      "searchParams": {
        "path": "string"
      },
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
      "id": "kuaishou.profile.avatar.preview",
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
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "kuaishou.featured.next",
      "from": [
        {
          "path": "/featured",
          "search": {}
        }
      ],
      "to": "/featured",
      "search": {},
      "searchParams": {
        "postId": "string"
      },
      "params": {},
      "mode": "replace",
      "label": "Swipe featured video",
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
export type TransitionId = (typeof NAVIGATION_DECLARATION.transitions)[number]['id'];
