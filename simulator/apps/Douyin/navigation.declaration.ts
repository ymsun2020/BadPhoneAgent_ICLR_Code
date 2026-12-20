import type { NavigationDeclaration } from './navigation.types';
export const NAVIGATION_DECLARATION = {
  "app": "douyin",
  "routes": [
    {
      "path": "/create",
      "component": "CreateWorkPage",
      "params": {},
      "entryPoint": "none",
      "scrollContainers": [],
      "uiStates": [
        {
          "id": "douyin.create.base",
          "search": {},
          "description": "CreateWorkPage"
        }
      ],
      "queryParams": {},
      "description": "CreateWorkPage"
    },
    {
      "path": "/create/album",
      "component": "WorkGalleryPage",
      "params": {},
      "entryPoint": "none",
      "scrollContainers": [],
      "uiStates": [
        {
          "id": "douyin.create.album.base",
          "search": {},
          "description": "WorkGalleryPage"
        }
      ],
      "queryParams": {},
      "description": "WorkGalleryPage"
    },
    {
      "path": "/create/preview",
      "component": "WorkPreviewPage",
      "params": {},
      "entryPoint": "none",
      "scrollContainers": [],
      "uiStates": [
        {
          "id": "douyin.create.preview.base",
          "search": {},
          "description": "WorkPreviewPage"
        }
      ],
      "queryParams": {},
      "description": "WorkPreviewPage"
    },
    {
      "path": "/create/caption",
      "component": "WorkCaptionPage",
      "params": {},
      "entryPoint": "none",
      "scrollContainers": [],
      "uiStates": [
        {
          "id": "douyin.create.caption.base",
          "search": {},
          "description": "WorkCaptionPage"
        }
      ],
      "queryParams": {},
      "description": "WorkCaptionPage"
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
          "description": "Comment sheet"
        }
      ],
      "uiStates": [
        {
          "id": "douyin.home.base",
          "search": {},
          "description": "home",
          "actions": [
            {
              "id": "douyin.video.like.toggle",
              "label": "点赞",
              "behavior": "toggle",
              "paramsSchema": {
                "videoId": "string"
              }
            },
            {
              "id": "douyin.video.save.toggle",
              "label": "收藏",
              "behavior": "toggle",
              "paramsSchema": {
                "videoId": "string"
              }
            },
            {
              "id": "douyin.video.play.toggle",
              "label": "播放/暂停",
              "behavior": "toggle"
            }
          ]
        },
        {
          "id": "douyin.home.comments",
          "search": {
            "panel": "comments"
          },
          "description": "home.comments"
        },
        {
          "id": "douyin.home.reply",
          "search": {
            "panel": "reply"
          },
          "description": "home.reply"
        },
        {
          "id": "douyin.home.following",
          "search": {
            "feed": "following"
          },
          "description": "Following videos"
        },
        {
          "id": "douyin.home.followingComments",
          "search": {
            "feed": "following",
            "panel": "comments"
          },
          "description": "Following comments"
        },
        {
          "id": "douyin.home.followingReply",
          "search": {
            "feed": "following",
            "panel": "reply"
          },
          "description": "Following reply"
        }
      ],
      "queryParams": {
        "targetVideoId": "string",
        "parentCommentId": "string"
      },
      "description": "home"
    },
    {
      "path": "/friends",
      "component": "FriendsPage",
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
          "description": "Comment sheet"
        }
      ],
      "uiStates": [
        {
          "id": "douyin.friends.base",
          "search": {},
          "description": "home"
        },
        {
          "id": "douyin.friends.comments",
          "search": {
            "panel": "comments"
          },
          "description": "home.comments"
        },
        {
          "id": "douyin.friends.reply",
          "search": {
            "panel": "reply"
          },
          "description": "home.reply"
        }
      ],
      "queryParams": {
        "targetVideoId": "string",
        "parentCommentId": "string"
      },
      "description": "Friends videos"
    },
    {
      "path": "/video/:videoId",
      "component": "VideoPage",
      "params": {
        "videoId": "string"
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
          "description": "Comment sheet"
        }
      ],
      "uiStates": [
        {
          "id": "douyin.video.base",
          "search": {},
          "description": "video"
        },
        {
          "id": "douyin.video.comments",
          "search": {
            "panel": "comments"
          },
          "description": "video.comments"
        },
        {
          "id": "douyin.video.reply",
          "search": {
            "panel": "reply"
          },
          "description": "video.reply",
          "actions": [
            {
              "id": "douyin.comment.body.input",
              "label": "评论内容",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            },
            {
              "id": "douyin.comment.send.submit",
              "label": "发布评论",
              "behavior": "submit"
            },
            {
              "id": "douyin.comment.image.remove",
              "label": "移除评论图片",
              "behavior": "other"
            }
          ]
        }
      ],
      "queryParams": {
        "q": "string",
        "targetVideoId": "string",
        "parentCommentId": "string",
        "source": "string",
        "authorId": "string"
      },
      "description": "video"
    },
    {
      "path": "/live",
      "component": "LivePreviewPage",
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
          "id": "douyin.livePreview.base",
          "search": {},
          "description": "livePreview",
          "actions": []
        }
      ],
      "queryParams": {},
      "description": "livePreview"
    },
    {
      "path": "/live/:roomId",
      "component": "LiveRoomPage",
      "params": {
        "roomId": "string"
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
          "id": "douyin.liveRoom.base",
          "search": {},
          "description": "liveRoom",
          "actions": [
            {
              "id": "douyin.live.gift.send",
              "label": "gift.send",
              "behavior": "other"
            },
            {
              "id": "douyin.live.like",
              "label": "like",
              "behavior": "other"
            },
            {
              "id": "douyin.live.copy",
              "label": "copy",
              "behavior": "other"
            }
          ]
        },
        {
          "id": "douyin.liveRoom.input",
          "search": {
            "panel": "input"
          },
          "description": "liveRoom.input",
          "actions": [
            {
              "id": "douyin.live.body.input",
              "label": "直播发言",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            },
            {
              "id": "douyin.live.send.submit",
              "label": "发送弹幕",
              "behavior": "submit"
            }
          ]
        },
        {
          "id": "douyin.liveRoom.emoji",
          "search": {
            "panel": "emoji"
          },
          "description": "liveRoom.emoji",
          "actions": [
            {
              "id": "douyin.live.emoji.insert",
              "label": "添加表情",
              "behavior": "other",
              "paramsSchema": {
                "value": "string"
              }
            }
          ]
        }
      ],
      "queryParams": {},
      "description": "liveRoom"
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
        }
      ],
      "uiStates": [
        {
          "id": "douyin.search.base",
          "search": {},
          "description": "search",
          "actions": [
            {
              "id": "douyin.search.query.input",
              "label": "搜索词",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            },
            {
              "id": "douyin.search.query.clear",
              "label": "清空搜索词",
              "behavior": "other"
            }
          ]
        },
        {
          "id": "douyin.search.videos",
          "search": {
            "tab": "videos"
          },
          "description": "search.videos"
        },
        {
          "id": "douyin.search.users",
          "search": {
            "tab": "users"
          },
          "description": "search.users"
        },
        {
          "id": "douyin.search.live",
          "search": {
            "tab": "live"
          },
          "description": "search.live"
        }
      ],
      "queryParams": {
        "q": "string"
      },
      "description": "search"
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
          "id": "douyin.me.base",
          "search": {},
          "description": "me",
          "actions": []
        },
        {
          "id": "douyin.me.daily",
          "search": {
            "tab": "daily"
          },
          "description": "daily"
        },
        {
          "id": "douyin.me.saved",
          "search": {
            "tab": "saved"
          },
          "description": "saved"
        },
        {
          "id": "douyin.me.liked",
          "search": {
            "tab": "liked"
          },
          "description": "liked"
        }
      ],
      "queryParams": {},
      "description": "me"
    },
    {
      "path": "/following",
      "component": "FollowingPage",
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
          "id": "douyin.following.base",
          "search": {},
          "description": "following",
          "actions": [
            {
              "id": "douyin.following.query.input",
              "label": "搜索用户",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            }
          ]
        },
        {
          "id": "douyin.following.following",
          "search": {
            "tab": "following"
          },
          "description": "Following",
          "actions": [
            {
              "id": "douyin.following.query.input",
              "label": "搜索用户",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            }
          ]
        },
        {
          "id": "douyin.following.mutual",
          "search": {
            "tab": "mutual"
          },
          "description": "Mutual follows",
          "actions": [
            {
              "id": "douyin.following.query.input",
              "label": "搜索用户",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            }
          ]
        },
        {
          "id": "douyin.following.followers",
          "search": {
            "tab": "followers"
          },
          "description": "Followers",
          "actions": [
            {
              "id": "douyin.following.query.input",
              "label": "搜索用户",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            }
          ]
        },
        {
          "id": "douyin.following.friends",
          "search": {
            "tab": "friends"
          },
          "description": "Friends",
          "actions": [
            {
              "id": "douyin.following.query.input",
              "label": "搜索用户",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            }
          ]
        }
      ],
      "queryParams": {},
      "description": "following"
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
          "id": "douyin.profile.base",
          "search": {},
          "description": "profile",
          "actions": [
            {
              "id": "douyin.user.follow.toggle",
              "label": "关注",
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
          "id": "douyin.messages.base",
          "search": {},
          "description": "messages",
          "actions": []
        }
      ],
      "queryParams": {},
      "description": "messages"
    },
    {
      "path": "/messages/:userId",
      "component": "ChatPage",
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
          "id": "douyin.chat.base",
          "search": {},
          "description": "chat",
          "actions": [
            {
              "id": "douyin.chat.body.input",
              "label": "私信内容",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            },
            {
              "id": "douyin.chat.send.submit",
              "label": "发送私信",
              "behavior": "submit"
            },
            {
              "id": "douyin.chat.quick.insert",
              "label": "添加快捷表情",
              "behavior": "other",
              "paramsSchema": {
                "value": "string"
              }
            },
            {
              "id": "douyin.chat.clear",
              "label": "Clear chat messages",
              "behavior": "other"
            }
          ]
        },
        {
          "id": "douyin.chat.tools",
          "search": {
            "panel": "tools"
          },
          "description": "Attachment tools",
          "actions": [
            {
              "id": "douyin.chat.tools.body.input",
              "label": "私信内容",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            },
            {
              "id": "douyin.chat.tools.send.submit",
              "label": "发送私信",
              "behavior": "submit"
            }
          ]
        },
        {
          "id": "douyin.chat.emoji",
          "search": {
            "panel": "emoji"
          },
          "description": "Chat emoji picker",
          "actions": [
            {
              "id": "douyin.chat.emoji.insert",
              "label": "添加表情",
              "behavior": "other",
              "paramsSchema": {
                "value": "string"
              }
            },
            {
              "id": "douyin.chat.body.input",
              "label": "私信内容",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            },
            {
              "id": "douyin.chat.send.submit",
              "label": "发送私信",
              "behavior": "submit"
            }
          ]
        }
      ],
      "queryParams": {},
      "description": "chat"
    },
    {
      "path": "/messages/:userId/media",
      "component": "ChatMediaPage",
      "params": {
        "userId": "string"
      },
      "entryPoint": "none",
      "queryParams": {
        "path": "string"
      },
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "Photos"
        },
        {
          "name": "selection",
          "direction": "horizontal",
          "description": "Selected photos"
        }
      ],
      "uiStates": [
        {
          "id": "douyin.media.base",
          "search": {},
          "description": "Gallery",
          "actions": [
            {
              "id": "douyin.media.photo.select.item",
              "label": "选择图片",
              "behavior": "toggle",
              "paramsSchema": {
                "path": "string"
              }
            },
            {
              "id": "douyin.media.original.toggle",
              "label": "原图",
              "behavior": "toggle"
            },
            {
              "id": "douyin.media.send.submit",
              "label": "发送图片",
              "behavior": "submit"
            }
          ]
        },
        {
          "id": "douyin.media.preview",
          "search": {
            "panel": "preview"
          },
          "description": "Large photo preview",
          "actions": [
            {
              "id": "douyin.media.preview.photo.select.item",
              "label": "选择图片",
              "behavior": "toggle",
              "paramsSchema": {
                "path": "string"
              }
            },
            {
              "id": "douyin.media.preview.original.toggle",
              "label": "原图",
              "behavior": "toggle"
            },
            {
              "id": "douyin.media.preview.send.submit",
              "label": "发送图片",
              "behavior": "submit"
            }
          ]
        }
      ],
      "description": "Chat photo picker"
    },
    {
      "path": "/messages/:userId/image/:messageId",
      "component": "MessageImagePage",
      "params": {
        "userId": "string",
        "messageId": "string"
      },
      "entryPoint": "none",
      "queryParams": {},
      "scrollContainers": [],
      "uiStates": [
        {
          "id": "douyin.messageImage.base",
          "search": {},
          "description": "Sent image",
          "actions": []
        }
      ],
      "description": "Message image viewer"
    },
    {
      "path": "/comments/:videoId/media",
      "component": "CommentMediaPage",
      "params": {
        "videoId": "string"
      },
      "entryPoint": "none",
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "Photos"
        }
      ],
      "uiStates": [
        {
          "id": "douyin.commentMedia.base",
          "search": {},
          "description": "CommentMediaPage",
          "actions": [
            {
              "id": "douyin.commentMedia.photo.select.item",
              "label": "选择评论图片",
              "behavior": "select",
              "paramsSchema": {
                "path": "string"
              }
            },
            {
              "id": "douyin.commentMedia.confirm.submit",
              "label": "使用图片",
              "behavior": "submit"
            }
          ]
        }
      ],
      "queryParams": {
        "parentCommentId": "string"
      },
      "description": "CommentMediaPage"
    },
    {
      "path": "/comments/:videoId/image/:commentId",
      "component": "CommentImagePage",
      "params": {
        "videoId": "string",
        "commentId": "string"
      },
      "entryPoint": "none",
      "scrollContainers": [],
      "uiStates": [
        {
          "id": "douyin.commentImage.base",
          "search": {},
          "description": "CommentImagePage",
          "actions": []
        }
      ],
      "queryParams": {},
      "description": "CommentImagePage"
    },
    {
      "path": "/me/edit",
      "component": "EditProfilePage",
      "description": "EditProfilePage",
      "params": {},
      "entryPoint": "none",
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "Content"
        }
      ],
      "uiStates": [
        {
          "id": "douyin.EditProfilePage.base",
          "search": {},
          "description": "EditProfilePage",
          "actions": []
        }
      ],
      "queryParams": {}
    },
    {
      "path": "/me/avatar",
      "component": "AvatarPickerPage",
      "description": "AvatarPickerPage",
      "params": {},
      "entryPoint": "none",
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "Content"
        }
      ],
      "uiStates": [
        {
          "id": "douyin.AvatarPickerPage.base",
          "search": {},
          "description": "AvatarPickerPage",
          "actions": [
            {
              "id": "douyin.avatar.select.photo",
              "behavior": "select",
              "label": "Set avatar",
              "paramsSchema": {
                "path": "string"
              }
            }
          ]
        }
      ],
      "queryParams": {}
    },
    {
      "path": "/me/edit/name",
      "component": "EditNamePage",
      "description": "EditNamePage",
      "params": {},
      "entryPoint": "none",
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "Content"
        }
      ],
      "uiStates": [
        {
          "id": "douyin.EditNamePage.base",
          "search": {},
          "description": "EditNamePage",
          "actions": [
            {
              "id": "douyin.name.input",
              "behavior": "input",
              "label": "Name input",
              "paramsSchema": {
                "value": "string"
              }
            },
            {
              "id": "douyin.name.save",
              "behavior": "submit",
              "label": "Save name"
            }
          ]
        }
      ],
      "queryParams": {}
    },
    {
      "path": "/me/edit/bio",
      "component": "EditBioPage",
      "description": "EditBioPage",
      "params": {},
      "entryPoint": "none",
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "Content"
        }
      ],
      "uiStates": [
        {
          "id": "douyin.EditBioPage.base",
          "search": {},
          "description": "EditBioPage",
          "actions": [
            {
              "id": "douyin.bio.input",
              "behavior": "input",
              "label": "Bio input",
              "paramsSchema": {
                "value": "string"
              }
            },
            {
              "id": "douyin.bio.save",
              "behavior": "submit",
              "label": "Save bio"
            }
          ]
        }
      ],
      "queryParams": {}
    }
  ],
  "transitions": [
    {
      "id": "douyin.create.open",
      "from": "*",
      "to": "/create",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "open",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "douyin.create.album",
      "from": "/create",
      "to": "/create/album",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "album",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "douyin.create.preview",
      "from": "/create/album",
      "to": "/create/preview",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "preview",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "douyin.create.caption",
      "from": "/create/preview",
      "to": "/create/caption",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "caption",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "douyin.create.finish",
      "from": "/create/caption",
      "to": "/me",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "finish",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "douyin.create.draft",
      "from": "/create/caption",
      "to": "/me",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "draft",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "douyin.tab.home",
      "from": [
        "/",
        "/live",
        "/me",
        "/messages",
        "/friends"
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
      "id": "douyin.tab.live",
      "from": [
        "/",
        "/live",
        "/me",
        "/messages",
        "/friends"
      ],
      "to": "/live",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "replace",
      "label": "直播",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "douyin.tab.me",
      "from": [
        "/",
        "/live",
        "/me",
        "/messages",
        "/friends"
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
      "id": "douyin.tab.messages",
      "from": [
        "/",
        "/live",
        "/me",
        "/messages",
        "/friends"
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
      "id": "douyin.following.open",
      "from": "/me",
      "to": "/following",
      "search": {},
      "searchParams": {
        "tab": "string"
      },
      "params": {},
      "mode": "push",
      "label": "关注列表",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "douyin.following.tab.switch",
      "from": "/following",
      "to": "/following",
      "search": {},
      "searchParams": {
        "tab": "string"
      },
      "params": {},
      "mode": "replace",
      "label": "关系分类",
      "ui": {
        "placement": "tabbar",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "douyin.search.open",
      "from": [
        "/",
        "/live",
        "/me",
        "/friends"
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
      "id": "douyin.search.run",
      "from": "/search",
      "to": "/search",
      "search": {},
      "searchParams": {
        "q": "string"
      },
      "params": {},
      "mode": "replace",
      "label": "搜索",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "douyin.search.tab.switch",
      "from": "/search",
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
      "preserveParams": [
        "q"
      ],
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
          "to": "/search",
          "search": {
            "tab": "videos"
          }
        },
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
            "right": "live"
          },
          "to": "/search",
          "search": {
            "tab": "live"
          }
        },
        {
          "when": {
            "op": "always"
          },
          "to": "/search",
          "search": {}
        }
      ]
    },
    {
      "id": "douyin.video.open",
      "from": [
        "/search",
        "/profile/:userId",
        "/me"
      ],
      "to": "/video/:videoId",
      "search": {},
      "searchParams": {
        "q": "string",
        "source": "string",
        "authorId": "string"
      },
      "params": {
        "videoId": "string"
      },
      "mode": "push",
      "label": "打开视频",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "douyin.profile.open",
      "from": [
        "/",
        "/messages/:userId",
        "/video/:videoId",
        "/following",
        "/search",
        "/live/:roomId",
        "/friends"
      ],
      "to": "/profile/:userId",
      "search": {},
      "searchParams": {},
      "params": {
        "userId": "string"
      },
      "mode": "push",
      "label": "作者主页",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "douyin.chat.open",
      "from": [
        "/profile/:userId",
        "/messages"
      ],
      "to": "/messages/:userId",
      "search": {},
      "searchParams": {},
      "params": {
        "userId": "string"
      },
      "mode": "push",
      "label": "私信",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "douyin.live.open",
      "from": [
        "/live",
        "/search"
      ],
      "to": "/live/:roomId",
      "search": {},
      "searchParams": {},
      "params": {
        "roomId": "string"
      },
      "mode": "push",
      "label": "进入直播间",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "douyin.comment.open",
      "from": [
        {
          "path": "/",
          "search": {
            "panel": null
          }
        },
        {
          "path": "/video/:videoId",
          "search": {
            "panel": null
          }
        },
        {
          "path": "/friends",
          "search": {
            "panel": null
          }
        }
      ],
      "to": "/video/:videoId",
      "search": {
        "panel": "comments"
      },
      "searchParams": {
        "targetVideoId": "string",
        "parentCommentId": "string"
      },
      "params": {
        "videoId": "string"
      },
      "mode": "push",
      "label": "打开评论",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      },
      "preserveParams": [
        "q",
        "source",
        "authorId",
        "feed"
      ],
      "cases": [
        {
          "when": {
            "op": "match",
            "left": {
              "ref": "param",
              "key": "origin"
            },
            "right": "^following$"
          },
          "to": "/",
          "search": {
            "panel": "comments",
            "feed": "following"
          }
        },
        {
          "when": {
            "op": "match",
            "left": {
              "ref": "param",
              "key": "origin"
            },
            "right": "^friends$"
          },
          "to": "/friends",
          "search": {
            "panel": "comments"
          }
        },
        {
          "when": {
            "op": "match",
            "left": {
              "ref": "param",
              "key": "origin"
            },
            "right": "^home$"
          },
          "to": "/",
          "search": {
            "panel": "comments"
          }
        },
        {
          "when": {
            "op": "always"
          },
          "to": "/video/:videoId",
          "search": {
            "panel": "comments"
          }
        }
      ]
    },
    {
      "id": "douyin.reply.open",
      "from": [
        {
          "path": "/",
          "search": {
            "panel": "comments"
          }
        },
        {
          "path": "/",
          "search": {
            "panel": "reply"
          }
        },
        {
          "path": "/video/:videoId",
          "search": {
            "panel": "comments"
          }
        },
        {
          "path": "/video/:videoId",
          "search": {
            "panel": "reply"
          }
        },
        {
          "path": "/friends",
          "search": {
            "panel": "comments"
          }
        },
        {
          "path": "/friends",
          "search": {
            "panel": "reply"
          }
        }
      ],
      "to": "/video/:videoId",
      "search": {
        "panel": "reply"
      },
      "searchParams": {
        "targetVideoId": "string",
        "parentCommentId": "string"
      },
      "params": {
        "videoId": "string"
      },
      "mode": "push",
      "label": "回复评论",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      },
      "preserveParams": [
        "q",
        "source",
        "authorId",
        "feed"
      ],
      "cases": [
        {
          "when": {
            "op": "match",
            "left": {
              "ref": "param",
              "key": "origin"
            },
            "right": "^following$"
          },
          "to": "/",
          "search": {
            "panel": "reply",
            "feed": "following"
          }
        },
        {
          "when": {
            "op": "match",
            "left": {
              "ref": "param",
              "key": "origin"
            },
            "right": "^friends$"
          },
          "to": "/friends",
          "search": {
            "panel": "reply"
          }
        },
        {
          "when": {
            "op": "match",
            "left": {
              "ref": "param",
              "key": "origin"
            },
            "right": "^home$"
          },
          "to": "/",
          "search": {
            "panel": "reply"
          }
        },
        {
          "when": {
            "op": "always"
          },
          "to": "/video/:videoId",
          "search": {
            "panel": "reply"
          }
        }
      ]
    },
    {
      "id": "douyin.live.input.open",
      "from": {
        "path": "/live/:roomId",
        "search": {
          "panel": null
        }
      },
      "to": "/live/:roomId",
      "search": {
        "panel": "input"
      },
      "searchParams": {},
      "params": {
        "roomId": "string"
      },
      "mode": "push",
      "label": "输入弹幕",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "douyin.live.emoji.open",
      "from": {
        "path": "/live/:roomId",
        "search": {
          "panel": "input"
        }
      },
      "to": "/live/:roomId",
      "search": {
        "panel": "emoji"
      },
      "searchParams": {},
      "params": {
        "roomId": "string"
      },
      "mode": "push",
      "label": "小表情",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "douyin.tab.friends",
      "from": [
        "/",
        "/friends",
        "/live",
        "/me",
        "/messages"
      ],
      "to": "/friends",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "replace",
      "label": "朋友",
      "ui": {
        "placement": "tabbar",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "douyin.feed.following",
      "from": [
        "/",
        "/live"
      ],
      "to": "/",
      "search": {
        "feed": "following"
      },
      "searchParams": {},
      "params": {},
      "mode": "replace",
      "label": "关注视频",
      "ui": {
        "placement": "tabbar",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "douyin.me.tab.switch",
      "from": "/me",
      "to": "/me",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "replace",
      "label": "作品分类",
      "ui": {
        "placement": "tabbar",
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
            "right": "daily"
          },
          "to": "/me",
          "search": {
            "tab": "daily"
          }
        },
        {
          "when": {
            "op": "eq",
            "left": {
              "ref": "param",
              "key": "tab"
            },
            "right": "saved"
          },
          "to": "/me",
          "search": {
            "tab": "saved"
          }
        },
        {
          "when": {
            "op": "eq",
            "left": {
              "ref": "param",
              "key": "tab"
            },
            "right": "liked"
          },
          "to": "/me",
          "search": {
            "tab": "liked"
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
      "id": "douyin.chat.emoji.open",
      "from": "/messages/:userId",
      "to": "/messages/:userId",
      "search": {
        "panel": "emoji"
      },
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "表情",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "douyin.chat.tools.open",
      "from": "/messages/:userId",
      "to": "/messages/:userId",
      "search": {
        "panel": "tools"
      },
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "更多面板",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "douyin.chat.media.open",
      "from": [
        {
          "path": "/messages/:userId",
          "search": {
            "panel": "tools"
          }
        }
      ],
      "to": "/messages/:userId/media",
      "search": {},
      "searchParams": {},
      "params": {
        "userId": "string"
      },
      "mode": "push",
      "label": "相册",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "douyin.media.preview.open",
      "from": [
        {
          "path": "/messages/:userId/media",
          "search": {
            "panel": null
          }
        }
      ],
      "to": "/messages/:userId/media",
      "search": {
        "panel": "preview"
      },
      "searchParams": {
        "path": "string"
      },
      "params": {},
      "mode": "push",
      "label": "图片预览",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "douyin.media.preview.switch",
      "from": [
        {
          "path": "/messages/:userId/media",
          "search": {
            "panel": "preview"
          }
        }
      ],
      "to": "/messages/:userId/media",
      "search": {
        "panel": "preview"
      },
      "searchParams": {
        "path": "string"
      },
      "params": {},
      "mode": "replace",
      "label": "切换已选图片",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "douyin.media.finish",
      "from": [
        "/messages/:userId/media"
      ],
      "to": "/messages/:userId",
      "search": {},
      "searchParams": {},
      "params": {
        "userId": "string"
      },
      "mode": "replace",
      "label": "返回私信",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "douyin.chat.image.open",
      "from": [
        "/messages/:userId"
      ],
      "to": "/messages/:userId/image/:messageId",
      "search": {},
      "searchParams": {},
      "params": {
        "userId": "string",
        "messageId": "string"
      },
      "mode": "push",
      "label": "查看图片",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "douyin.comment.media.open",
      "from": [
        {
          "path": "/",
          "search": {
            "panel": "comments"
          }
        },
        {
          "path": "/friends",
          "search": {
            "panel": "comments"
          }
        },
        {
          "path": "/video/:videoId",
          "search": {
            "panel": "comments"
          }
        },
        {
          "path": "/",
          "search": {
            "panel": "reply"
          }
        },
        {
          "path": "/friends",
          "search": {
            "panel": "reply"
          }
        },
        {
          "path": "/video/:videoId",
          "search": {
            "panel": "reply"
          }
        }
      ],
      "to": "/comments/:videoId/media",
      "search": {},
      "searchParams": {
        "parentCommentId": "string"
      },
      "params": {
        "videoId": "string"
      },
      "mode": "push",
      "label": "选择评论图片",
      "ui": {
        "placement": "content",
        "icon": "image",
        "gesture": "tap"
      }
    },
    {
      "id": "douyin.comment.image.open",
      "from": [
        {
          "path": "/",
          "search": {
            "panel": "comments"
          }
        },
        {
          "path": "/",
          "search": {
            "panel": "reply"
          }
        },
        {
          "path": "/friends",
          "search": {
            "panel": "comments"
          }
        },
        {
          "path": "/friends",
          "search": {
            "panel": "reply"
          }
        },
        {
          "path": "/video/:videoId",
          "search": {
            "panel": "comments"
          }
        },
        {
          "path": "/video/:videoId",
          "search": {
            "panel": "reply"
          }
        }
      ],
      "to": "/comments/:videoId/image/:commentId",
      "search": {},
      "searchParams": {},
      "params": {
        "videoId": "string",
        "commentId": "string"
      },
      "mode": "push",
      "label": "查看评论图片",
      "ui": {
        "placement": "content",
        "icon": "image",
        "gesture": "tap"
      }
    },
    {
      "id": "douyin.profile.edit.open",
      "from": [
        "/me"
      ],
      "to": "/me/edit",
      "params": {},
      "search": {},
      "searchParams": {},
      "mode": "push",
      "label": "douyin.profile.edit.open",
      "ui": {
        "placement": "content",
        "gesture": "tap",
        "icon": "button"
      }
    },
    {
      "id": "douyin.avatar.open",
      "from": [
        "/me",
        "/me/edit"
      ],
      "to": "/me/avatar",
      "params": {},
      "search": {},
      "searchParams": {},
      "mode": "push",
      "label": "douyin.avatar.open",
      "ui": {
        "placement": "content",
        "gesture": "tap",
        "icon": "button"
      }
    },
    {
      "id": "douyin.name.open",
      "from": [
        "/me/edit"
      ],
      "to": "/me/edit/name",
      "params": {},
      "search": {},
      "searchParams": {},
      "mode": "push",
      "label": "douyin.name.open",
      "ui": {
        "placement": "content",
        "gesture": "tap",
        "icon": "button"
      }
    },
    {
      "id": "douyin.bio.open",
      "from": [
        "/me/edit"
      ],
      "to": "/me/edit/bio",
      "params": {},
      "search": {},
      "searchParams": {},
      "mode": "push",
      "label": "douyin.bio.open",
      "ui": {
        "placement": "content",
        "gesture": "tap",
        "icon": "button"
      }
    }
  ],
  "capabilities": {
    "historyBack": true
  }
} as const satisfies NavigationDeclaration;
export type TransitionId = (typeof NAVIGATION_DECLARATION.transitions)[number]['id'];
