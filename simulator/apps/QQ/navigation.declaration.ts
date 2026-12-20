import type { NavigationDeclaration } from './navigation.types';
export const NAVIGATION_DECLARATION = {
  "app": "qq",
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
          "id": "qq.attachments.base",
          "search": {},
          "description": "Photo selection",
          "actions": [
            {
              "id": "qq.attachments.select.item",
              "label": "Image select",
              "behavior": "select",
              "paramsSchema": {
                "path": "string"
              }
            },
            {
              "id": "qq.attachments.confirm",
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
      "component": "MessagesPage",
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
          "id": "qq.messages.base",
          "search": {},
          "description": "messages",
          "actions": []
        },
        {
          "id": "qq.messages.account",
          "search": {
            "panel": "account"
          },
          "description": "account"
        }
      ],
      "queryParams": {},
      "description": "messages"
    },
    {
      "path": "/contacts",
      "component": "ContactsPage",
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
          "id": "qq.contacts.base",
          "search": {},
          "description": "contacts",
          "actions": [
            {
              "id": "qq.contacts.category",
              "label": "Contact category",
              "behavior": "select"
            },
            {
              "id": "qq.contacts.expand",
              "label": "Expand contact group",
              "behavior": "toggle"
            }
          ]
        },
        {
          "id": "qq.contacts.account",
          "search": {
            "panel": "account"
          },
          "description": "account"
        }
      ],
      "queryParams": {
        "category": "string",
        "expanded": "string"
      },
      "description": "contacts"
    },
    {
      "path": "/dynamics",
      "component": "DynamicsPage",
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
          "id": "qq.dynamics.base",
          "search": {},
          "description": "dynamics",
          "actions": []
        },
        {
          "id": "qq.dynamics.account",
          "search": {
            "panel": "account"
          },
          "description": "account"
        }
      ],
      "queryParams": {},
      "description": "dynamics"
    },
    {
      "path": "/space",
      "component": "SpacePage",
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
          "id": "qq.space.base",
          "search": {},
          "description": "space",
          "actions": []
        }
      ],
      "queryParams": {},
      "description": "space"
    },
    {
      "path": "/space/:userId",
      "component": "UserSpacePage",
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
          "id": "qq.userspace.base",
          "search": {},
          "description": "userspace",
          "actions": []
        }
      ],
      "queryParams": {},
      "description": "userspace"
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
          "description": "Comment drawer"
        }
      ],
      "uiStates": [
        {
          "id": "qq.post.base",
          "search": {},
          "description": "post",
          "actions": [
            {
              "id": "qq.comment.body.input",
              "label": "comment.body.input",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            },
            {
              "id": "qq.comment.send",
              "label": "comment.send",
              "behavior": "submit",
              "paramsSchema": {
                "postId": "string"
              }
            },
            {
              "id": "qq.repost.body.input",
              "label": "repost.body.input",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            },
            {
              "id": "qq.repost.send",
              "label": "repost.send",
              "behavior": "submit",
              "paramsSchema": {
                "postId": "string"
              }
            },
            {
              "id": "qq.report.reason.input",
              "label": "report.reason.input",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            },
            {
              "id": "qq.post.like",
              "label": "post.like",
              "behavior": "toggle",
              "paramsSchema": {
                "postId": "string"
              }
            },
            {
              "id": "qq.report.details.input",
              "label": "report.details.input",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            }
          ]
        },
        {
          "id": "qq.post.comments",
          "search": {
            "panel": "comments"
          },
          "description": "comments"
        },
        {
          "id": "qq.post.repost",
          "search": {
            "panel": "repost"
          },
          "description": "repost"
        },
        {
          "id": "qq.post.more",
          "search": {
            "panel": "more"
          },
          "description": "more"
        },
        {
          "id": "qq.post.report",
          "search": {
            "panel": "report"
          },
          "description": "report"
        },
        {
          "id": "qq.post.confirm",
          "search": {
            "panel": "confirm"
          },
          "description": "confirm"
        },
        {
          "id": "qq.post.reported",
          "search": {
            "panel": "reported"
          },
          "description": "reported"
        }
      ],
      "queryParams": {
        "sync": "string",
        "reason": "string"
      },
      "description": "post"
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
          "id": "qq.create.base",
          "search": {},
          "description": "create",
          "actions": [
            {
              "id": "qq.create.body.input",
              "label": "create.body.input",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            },
            {
              "id": "qq.create.photo.select.item",
              "label": "create.photo.select",
              "behavior": "select",
              "paramsSchema": {
                "path": "string"
              }
            },
            {
              "id": "qq.create.photo.remove",
              "label": "Remove photo",
              "behavior": "other",
              "paramsSchema": {
                "path": "string"
              }
            }
          ]
        },
        {
          "id": "qq.create.gallery",
          "search": {
            "panel": "gallery"
          },
          "description": "gallery",
          "actions": [
            {
              "id": "qq.create.gallery.confirm",
              "label": "Confirm photos",
              "behavior": "submit",
              "paramsSchema": {}
            }
          ]
        }
      ],
      "queryParams": {},
      "description": "create"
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
          "id": "qq.search.base",
          "search": {},
          "description": "search",
          "actions": [
            {
              "id": "qq.search.input",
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
        },
        {
          "name": "comments",
          "direction": "vertical",
          "description": "Comment drawer"
        }
      ],
      "uiStates": [
        {
          "id": "qq.me.base",
          "search": {},
          "description": "me",
          "actions": [
            {
              "id": "qq.profile.nickname.menu",
              "label": "Modify nickname",
              "behavior": "other"
            },
            {
              "id": "qq.profile.nickname.menu.close",
              "label": "Close nickname menu",
              "behavior": "other"
            }
          ]
        }
      ],
      "queryParams": {},
      "description": "me"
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
          "id": "qq.editprofile.base",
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
          "id": "qq.nickname.base",
          "search": {},
          "description": "nickname",
          "actions": [
            {
              "id": "qq.profile.nickname.clear",
              "label": "Clear nickname",
              "behavior": "other"
            },
            {
              "id": "qq.profile.nickname.input",
              "label": "profile.nickname.input",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            }
          ]
        }
      ],
      "queryParams": {
        "returnTo": "string"
      },
      "description": "nickname"
    },
    {
      "path": "/me/edit/signature",
      "component": "SignaturePage",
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
          "id": "qq.signature.base",
          "search": {},
          "description": "signature",
          "actions": [
            {
              "id": "qq.profile.signature.history",
              "label": "Signature history",
              "behavior": "other"
            },
            {
              "id": "qq.profile.signature.history.select",
              "label": "Use historical signature",
              "behavior": "select",
              "paramsSchema": {
                "index": "number"
              }
            },
            {
              "id": "qq.profile.signature.history.close",
              "label": "Close signature history",
              "behavior": "other"
            },
            {
              "id": "qq.profile.signature.input",
              "label": "profile.signature.input",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            }
          ]
        }
      ],
      "queryParams": {
        "returnTo": "string"
      },
      "description": "signature"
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
          "id": "qq.avatar.base",
          "search": {},
          "description": "avatar",
          "actions": []
        },
        {
          "id": "qq.avatar.gallery",
          "search": {
            "panel": "gallery"
          },
          "description": "gallery"
        },
        {
          "id": "qq.avatar.preview",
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
    },
    {
      "path": "/groups",
      "component": "GroupsPage",
      "description": "Group chats",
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
          "id": "qq.groups.base",
          "search": {},
          "description": "GroupsPage",
          "actions": []
        }
      ],
      "queryParams": {}
    },
    {
      "path": "/chat/:chatId",
      "component": "ChatPage",
      "description": "Chat",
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
          "id": "qq.chat.base",
          "search": {},
          "description": "ChatPage",
          "actions": [
            {
              "id": "qq.chat.body.input",
              "label": "Message",
              "behavior": "input",
              "paramsSchema": {
                "value": "string"
              }
            },
            {
              "id": "qq.chat.send",
              "label": "Send",
              "behavior": "submit",
              "paramsSchema": {
                "chatId": "string"
              }
            },
            {
              "id": "qq.attachments.remove",
              "label": "Image remove",
              "behavior": "other",
              "paramsSchema": {
                "path": "string"
              }
            },
            {
              "id": "qq.chat.back",
              "label": "Back to chats",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.info.open",
              "label": "Chat settings",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.call.open",
              "label": "Voice call",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.voice.open",
              "label": "Voice message",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.camera.open",
              "label": "Camera",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.files.open",
              "label": "Files",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.emoji.open",
              "label": "Emoji panel",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.emoji.insert",
              "label": "Insert emoji",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.emoji.delete",
              "label": "Delete emoji",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.tools.close",
              "label": "Close tools",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.history.open",
              "label": "Search chat history",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.history.input",
              "label": "Search chat messages",
              "behavior": "input",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.image.preview",
              "label": "View image",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.image.close",
              "label": "Close image",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.message.menu",
              "label": "Message menu",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.message.copy",
              "label": "Copy message",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.message.reply",
              "label": "Reply to message",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.reply.cancel",
              "label": "Cancel reply",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.reply.jump",
              "label": "View referenced message",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.notice.close",
              "label": "Close notice",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.videoCall.open",
              "label": "Video call",
              "behavior": "other",
              "paramsSchema": {}
            }
          ]
        },
        {
          "id": "qq.chat.photos",
          "search": {
            "panel": "photos"
          },
          "description": "Expanded chat tools",
          "actions": [
            {
              "id": "qq.chat.back",
              "label": "Back to chats",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.info.open",
              "label": "Chat settings",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.call.open",
              "label": "Voice call",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.voice.open",
              "label": "Voice message",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.camera.open",
              "label": "Camera",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.files.open",
              "label": "Files",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.emoji.open",
              "label": "Emoji panel",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.emoji.insert",
              "label": "Insert emoji",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.emoji.delete",
              "label": "Delete emoji",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.tools.close",
              "label": "Close tools",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.history.open",
              "label": "Search chat history",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.history.input",
              "label": "Search chat messages",
              "behavior": "input",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.image.preview",
              "label": "View image",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.image.close",
              "label": "Close image",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.message.menu",
              "label": "Message menu",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.message.copy",
              "label": "Copy message",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.message.reply",
              "label": "Reply to message",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.reply.cancel",
              "label": "Cancel reply",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.reply.jump",
              "label": "View referenced message",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.notice.close",
              "label": "Close notice",
              "behavior": "other",
              "paramsSchema": {}
            },
            {
              "id": "qq.chat.videoCall.open",
              "label": "Video call",
              "behavior": "other",
              "paramsSchema": {}
            }
          ]
        }
      ],
      "queryParams": {}
    },
    {
      "path": "/groups/new",
      "component": "CreateGroupPage",
      "params": {},
      "entryPoint": "none",
      "description": "Select friends to create or join a group",
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "Main content"
        }
      ],
      "queryParams": {
        "chatId": "string"
      },
      "uiStates": [
        {
          "id": "CreateGroupPage.base",
          "description": "Select friends to create or join a group",
          "search": {},
          "actions": [
            {
              "id": "qq.group.create",
              "label": "qq.group.create",
              "behavior": "other"
            },
            {
              "id": "qq.group.invite",
              "label": "qq.group.invite",
              "behavior": "other"
            }
          ]
        }
      ]
    },
    {
      "path": "/groups/:chatId",
      "component": "GroupInfoPage",
      "params": {
        "chatId": "string"
      },
      "entryPoint": "none",
      "description": "Group members, identity and per-group settings",
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "Main content"
        }
      ],
      "queryParams": {},
      "uiStates": [
        {
          "id": "GroupInfoPage.base",
          "description": "Group members, identity and per-group settings",
          "search": {},
          "actions": [
            {
              "id": "qq.group.name.edit",
              "label": "qq.group.name.edit",
              "behavior": "other"
            },
            {
              "id": "qq.group.nickname.edit",
              "label": "qq.group.nickname.edit",
              "behavior": "other"
            },
            {
              "id": "qq.group.announcement.edit",
              "label": "qq.group.announcement.edit",
              "behavior": "other"
            },
            {
              "id": "qq.group.save",
              "label": "qq.group.save",
              "behavior": "other"
            },
            {
              "id": "qq.group.mute",
              "label": "qq.group.mute",
              "behavior": "other"
            },
            {
              "id": "qq.group.pin",
              "label": "qq.group.pin",
              "behavior": "other"
            },
            {
              "id": "qq.group.members.manage",
              "label": "members.manage",
              "behavior": "other"
            },
            {
              "id": "qq.group.member.remove",
              "label": "member.remove",
              "behavior": "other"
            },
            {
              "id": "qq.group.leave.open",
              "label": "leave.open",
              "behavior": "other"
            },
            {
              "id": "qq.group.leave.confirm",
              "label": "leave.confirm",
              "behavior": "other"
            }
          ]
        }
      ]
    },
    {
      "path": "/new-friends",
      "description": "New friend requests and acceptance status",
      "component": "NewFriendsPage",
      "params": {},
      "entryPoint": "none",
      "scrollContainers": [
        {
          "name": "main",
          "direction": "vertical",
          "description": "Friend requests"
        }
      ],
      "queryParams": {},
      "uiStates": [
        {
          "id": "qq.newFriends.base",
          "search": {},
          "description": "Manage friend requests",
          "actions": [
            {
              "id": "qq.friend.accept",
              "label": "Accept friend request",
              "behavior": "submit"
            },
            {
              "id": "qq.friend.reject",
              "label": "Decline friend request",
              "behavior": "submit"
            }
          ]
        }
      ]
    },
    {
      "path": "/channels",
      "component": "ChannelsPage",
      "params": {},
      "entryPoint": "none",
      "description": "ChannelsPage",
      "queryParams": {
        "panel": "string",
        "q": "string",
        "postId": "string",
        "index": "number"
      },
      "uiStates": [
        {
          "id": "qq.ChannelsPage.base",
          "search": {},
          "description": "ChannelsPage",
          "actions": [
            {
              "id": "qq.channel.react",
              "label": "React to channel post",
              "behavior": "toggle",
              "paramsSchema": {
                "postId": "string",
                "reaction": "number"
              }
            }
          ]
        },
        {
          "id": "qq.channels.account",
          "search": {
            "panel": "account"
          },
          "description": "Channel account"
        },
        {
          "id": "qq.channels.search",
          "search": {
            "panel": "search"
          },
          "description": "Channel search"
        },
        {
          "id": "qq.channels.comments",
          "search": {
            "panel": "comments"
          },
          "description": "Channel comments",
          "actions": [
            {
              "id": "qq.channel.comment.send",
              "label": "Add channel comment",
              "behavior": "submit",
              "paramsSchema": {
                "postId": "string"
              }
            }
          ]
        },
        {
          "id": "qq.channels.share",
          "search": {
            "panel": "share"
          },
          "description": "Channel share",
          "actions": [
            {
              "id": "qq.channel.copy",
              "label": "Copy channel post content",
              "behavior": "other",
              "paramsSchema": {
                "postId": "string"
              }
            }
          ]
        },
        {
          "id": "qq.channels.photo",
          "search": {
            "panel": "photo"
          },
          "description": "Channel photo"
        }
      ]
    },
    {
      "path": "/service",
      "component": "ServicePage",
      "params": {},
      "entryPoint": "none",
      "description": "ServicePage",
      "queryParams": {
        "title": "string"
      },
      "uiStates": [
        {
          "id": "qq.ServicePage.base",
          "search": {},
          "description": "ServicePage"
        }
      ]
    }
  ],
  "transitions": [
    {
      "id": "qq.attachments.open",
      "from": [
        "/chat/:chatId"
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
      "id": "qq.tab.messages",
      "from": [
        "/",
        "/contacts",
        "/dynamics",
        "/channels"
      ],
      "to": "/",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "replace",
      "label": "tab.messages",
      "ui": {
        "placement": "tabbar",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "qq.tab.contacts",
      "from": [
        "/",
        "/contacts",
        "/dynamics",
        "/channels"
      ],
      "to": "/contacts",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "replace",
      "label": "tab.contacts",
      "ui": {
        "placement": "tabbar",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "qq.tab.dynamics",
      "from": [
        "/",
        "/contacts",
        "/dynamics",
        "/channels"
      ],
      "to": "/dynamics",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "replace",
      "label": "tab.dynamics",
      "ui": {
        "placement": "tabbar",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "qq.account.open",
      "from": [
        {
          "path": "/",
          "search": {
            "panel": null
          }
        },
        {
          "path": "/contacts",
          "search": {
            "panel": null
          }
        },
        {
          "path": "/dynamics",
          "search": {
            "panel": null
          }
        },
        {
          "path": "/channels",
          "search": {
            "panel": null
          }
        }
      ],
      "to": "/",
      "search": {
        "panel": "account"
      },
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "account.open",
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
            "right": "/channels"
          },
          "to": "/channels",
          "search": {
            "panel": "account"
          }
        },
        {
          "when": {
            "op": "eq",
            "left": {
              "ref": "param",
              "key": "tab"
            },
            "right": "/contacts"
          },
          "to": "/contacts",
          "search": {
            "panel": "account"
          }
        },
        {
          "when": {
            "op": "eq",
            "left": {
              "ref": "param",
              "key": "tab"
            },
            "right": "/dynamics"
          },
          "to": "/dynamics",
          "search": {
            "panel": "account"
          }
        },
        {
          "when": {
            "op": "always"
          },
          "to": "/",
          "search": {
            "panel": "account"
          }
        }
      ]
    },
    {
      "id": "qq.me.open",
      "from": [
        "/",
        "/contacts",
        "/dynamics",
        "/channels"
      ],
      "to": "/me",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "me.open",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "qq.space.open",
      "from": [
        "/dynamics",
        "/me"
      ],
      "to": "/space",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "space.open",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "qq.space.user.open",
      "from": [
        "/chat/:chatId",
        "/contacts",
        "/space",
        "/search",
        "/post/:postId",
        "/space/:userId",
        "/groups/:chatId"
      ],
      "to": "/space/:userId",
      "search": {},
      "searchParams": {},
      "params": {
        "userId": "string"
      },
      "mode": "push",
      "label": "space.user.open",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "qq.search.open",
      "from": [
        "/",
        "/contacts",
        "/space",
        "/channels",
        "/dynamics"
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
      "id": "qq.search.submit",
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
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "qq.post.open",
      "from": [
        "/space",
        "/space/:userId",
        "/search"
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
      "id": "qq.create.open",
      "from": [
        "/space",
        "/space/:userId"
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
      "id": "qq.create.gallery",
      "from": [
        {
          "path": "/create",
          "search": {
            "panel": null
          }
        }
      ],
      "to": "/create",
      "search": {
        "panel": "gallery"
      },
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
      "id": "qq.create.publish",
      "from": "/create",
      "to": "/post/:postId",
      "search": {},
      "searchParams": {},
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
      "id": "qq.profile.edit",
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
      "id": "qq.comment.open",
      "from": [
        {
          "path": "/post/:postId",
          "search": {
            "panel": null
          }
        },
        "/space",
        "/space/:userId",
        "/search"
      ],
      "to": "/post/:postId",
      "search": {
        "panel": "comments"
      },
      "searchParams": {
        "reason": "string"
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
      "preserveParams": [
        "reason"
      ]
    },
    {
      "id": "qq.repost.open",
      "from": [
        {
          "path": "/post/:postId",
          "search": {
            "panel": null
          }
        },
        "/space",
        "/space/:userId",
        "/search"
      ],
      "to": "/post/:postId",
      "search": {
        "panel": "repost"
      },
      "searchParams": {
        "reason": "string"
      },
      "params": {
        "postId": "string"
      },
      "mode": "push",
      "label": "repost.open",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      },
      "preserveParams": [
        "reason"
      ]
    },
    {
      "id": "qq.more.open",
      "from": [
        {
          "path": "/post/:postId",
          "search": {
            "panel": null
          }
        },
        "/space",
        "/space/:userId",
        "/search"
      ],
      "to": "/post/:postId",
      "search": {
        "panel": "more"
      },
      "searchParams": {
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
        "reason"
      ]
    },
    {
      "id": "qq.report.open",
      "from": [
        {
          "path": "/post/:postId",
          "search": {
            "panel": "more"
          }
        }
      ],
      "to": "/post/:postId",
      "search": {
        "panel": "report"
      },
      "searchParams": {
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
        "reason"
      ]
    },
    {
      "id": "qq.report.confirm",
      "from": [
        {
          "path": "/post/:postId",
          "search": {
            "panel": "report"
          }
        }
      ],
      "to": "/post/:postId",
      "search": {
        "panel": "confirm"
      },
      "searchParams": {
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
        "reason"
      ]
    },
    {
      "id": "qq.report.submit",
      "from": [
        {
          "path": "/post/:postId",
          "search": {
            "panel": "confirm"
          }
        }
      ],
      "to": "/post/:postId",
      "search": {
        "panel": "reported"
      },
      "searchParams": {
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
        "reason"
      ]
    },
    {
      "id": "qq.repost.sync.switch",
      "from": [
        {
          "path": "/post/:postId",
          "search": {
            "panel": "repost"
          }
        }
      ],
      "to": "/post/:postId",
      "search": {
        "panel": "repost"
      },
      "searchParams": {
        "sync": "string"
      },
      "params": {
        "postId": "string"
      },
      "mode": "replace",
      "label": "repost.sync.switch",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "qq.profile.nickname.open",
      "from": [
        "/me/edit",
        "/me"
      ],
      "to": "/me/edit/nickname",
      "search": {},
      "searchParams": {
        "returnTo": "string"
      },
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
      "id": "qq.profile.nickname.save",
      "from": "/me/edit/nickname",
      "to": "/me/edit",
      "cases": [
        {
          "when": {
            "op": "eq",
            "left": {
              "ref": "search",
              "key": "returnTo"
            },
            "right": "profile"
          },
          "to": "/me",
          "search": {}
        },
        {
          "when": {
            "op": "always"
          },
          "to": "/me/edit",
          "search": {}
        }
      ],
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
      "id": "qq.profile.signature.open",
      "from": [
        "/me/edit",
        "/me"
      ],
      "to": "/me/edit/signature",
      "search": {},
      "searchParams": {
        "returnTo": "string"
      },
      "params": {},
      "mode": "push",
      "label": "profile.signature.open",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "qq.profile.signature.save",
      "from": "/me/edit/signature",
      "to": "/me/edit",
      "cases": [
        {
          "when": {
            "op": "eq",
            "left": {
              "ref": "search",
              "key": "returnTo"
            },
            "right": "profile"
          },
          "to": "/me",
          "search": {}
        },
        {
          "when": {
            "op": "always"
          },
          "to": "/me/edit",
          "search": {}
        }
      ],
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "push",
      "label": "profile.signature.save",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "qq.profile.avatar.open",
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
      "id": "qq.profile.avatar.save",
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
      "id": "qq.profile.avatar.gallery",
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
      "id": "qq.profile.avatar.preview",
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
      "id": "qq.original.open",
      "from": [
        {
          "path": "/post/:postId",
          "search": {}
        },
        "/space",
        "/space/:userId",
        "/search"
      ],
      "to": "/post/:postId",
      "search": {},
      "searchParams": {},
      "params": {
        "postId": "string"
      },
      "mode": "push",
      "label": "View original post",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "qq.groups.open",
      "from": [
        "/",
        "/contacts",
        "/dynamics"
      ],
      "to": "/groups",
      "params": {},
      "search": {},
      "searchParams": {},
      "mode": "push",
      "label": "qq.groups.open",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "qq.chat.open",
      "from": [
        "/",
        "/groups",
        "/search",
        "/contacts",
        "/space/:userId"
      ],
      "to": "/chat/:chatId",
      "params": {
        "chatId": "string"
      },
      "search": {},
      "searchParams": {},
      "mode": "push",
      "label": "qq.chat.open",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "qq.chat.photos.open",
      "from": {
        "path": "/chat/:chatId",
        "search": {
          "panel": null
        }
      },
      "to": "/chat/:chatId",
      "search": {
        "panel": "photos"
      },
      "searchParams": {},
      "params": {
        "chatId": "string"
      },
      "mode": "replace",
      "label": "Open chat tools",
      "ui": {
        "placement": "content",
        "icon": "plus",
        "gesture": "tap"
      }
    },
    {
      "id": "qq.group.create.open",
      "from": [
        "/",
        "/contacts",
        "/dynamics",
        "/groups"
      ],
      "to": "/groups/new",
      "params": {},
      "search": {},
      "searchParams": {},
      "mode": "push",
      "label": "Create group",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "qq.group.info.open",
      "from": "/chat/:chatId",
      "to": "/groups/:chatId",
      "params": {
        "chatId": "string"
      },
      "search": {},
      "searchParams": {},
      "mode": "push",
      "label": "Group settings",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "qq.group.invite.open",
      "from": "/groups/:chatId",
      "to": "/groups/new",
      "params": {},
      "search": {},
      "searchParams": {
        "chatId": "string"
      },
      "mode": "push",
      "label": "Invite friends",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "qq.newFriends.open",
      "from": [
        "/contacts"
      ],
      "to": "/new-friends",
      "params": {},
      "search": {},
      "searchParams": {},
      "mode": "push",
      "label": "New friends",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "qq.tab.channels",
      "from": [
        "/",
        "/contacts",
        "/dynamics",
        "/channels"
      ],
      "to": "/channels",
      "search": {},
      "searchParams": {},
      "params": {},
      "mode": "replace",
      "label": "tab.channels",
      "ui": {
        "placement": "tabbar",
        "icon": "hash",
        "gesture": "tap"
      }
    },
    {
      "id": "qq.service.open",
      "from": "*",
      "to": "/service",
      "search": {},
      "searchParams": {
        "title": "string"
      },
      "params": {},
      "mode": "push",
      "label": "Service",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "qq.channel.search.open",
      "from": "/channels",
      "to": "/channels",
      "search": {
        "panel": "search"
      },
      "searchParams": {},
      "preserveParams": [
        "q"
      ],
      "params": {},
      "mode": "push",
      "label": "Channel search",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "qq.channel.comments.open",
      "from": "/channels",
      "to": "/channels",
      "search": {
        "panel": "comments"
      },
      "searchParams": {
        "postId": "string"
      },
      "preserveParams": [
        "q"
      ],
      "params": {},
      "mode": "push",
      "label": "Channel comments",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "qq.channel.share.open",
      "from": "/channels",
      "to": "/channels",
      "search": {
        "panel": "share"
      },
      "searchParams": {
        "postId": "string"
      },
      "preserveParams": [
        "q"
      ],
      "params": {},
      "mode": "push",
      "label": "Channel share",
      "ui": {
        "placement": "content",
        "icon": "button",
        "gesture": "tap"
      }
    },
    {
      "id": "qq.channel.photo.open",
      "from": "/channels",
      "to": "/channels",
      "search": {
        "panel": "photo"
      },
      "searchParams": {
        "postId": "string",
        "index": "number"
      },
      "preserveParams": [
        "q"
      ],
      "params": {},
      "mode": "push",
      "label": "Channel photo",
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
