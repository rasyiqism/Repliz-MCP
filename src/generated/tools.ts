// Auto-generated from https://api.repliz.com/public-json — do not edit manually.
// Run: bun run generate

export interface ReplizToolDef {
  name: string;
  description: string;
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  path: string;
  pathParams: string[];
  queryParams: string[];
  bodyParams: Array<[string, string]>;
  hasBody: boolean;
  inputSchema: {
    type: "object";
    properties: Record<string, unknown>;
    required?: string[];
  };
}

export const REPLIZ_TOOLS: ReplizToolDef[] = [
  {
    "name": "repliz_get_me",
    "description": "API Get Me — (GET /public/me) — Retrieve the profile of the authenticated user. This endpoint is used by apps that sign users in with \"Login with Repliz\" to know who signed in. It works on every plan, includin...",
    "method": "GET",
    "path": "/public/me",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {}
    }
  },
  {
    "name": "repliz_get_me_addon",
    "description": "API Get Addon — (GET /public/me/addon) — Retrieve addon information for the authenticated account. This endpoint is used to get the current addon allocation associated with your account. It returns the available addon ...",
    "method": "GET",
    "path": "/public/me/addon",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {}
    }
  },
  {
    "name": "repliz_get_account_link",
    "description": "API Get Link Account — (GET /public/account/link) — Returns the connect links, newest first, with the accounts connected through each one. `status` is `active` (can still be used), `used` (finished) or `expired` (ran out of time ...",
    "method": "GET",
    "path": "/public/account/link",
    "pathParams": [],
    "queryParams": [
      "page",
      "limit",
      "status"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "page": {
          "minimum": 1,
          "type": "number",
          "description": "Page to return, starting from `1`. Links are sorted newest first."
        },
        "limit": {
          "minimum": 1,
          "maximum": 100,
          "type": "number",
          "description": "Items per page."
        },
        "status": {
          "type": "string",
          "enum": [
            "active",
            "used",
            "expired"
          ],
          "description": "`active` (can still be used), `used` (finished) or `expired` (ran out of time or ended by the user). Every link when left out."
        }
      },
      "required": [
        "page",
        "limit"
      ]
    }
  },
  {
    "name": "repliz_create_account_link",
    "description": "API Create Link Account — (POST /public/account/link) — Makes a link (`url`) that anyone can open to connect their own account to your workspace, without a Repliz login. Send it to a client: they pick a platform, log in there, and pi...",
    "method": "POST",
    "path": "/public/account/link",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [
      [
        "platforms",
        "platforms"
      ],
      [
        "limit",
        "limit"
      ],
      [
        "days",
        "days"
      ],
      [
        "tags",
        "tags"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "platforms": {
          "type": "array",
          "description": "Platforms the person who opens the link can connect. WhatsApp and Telegram are not supported.",
          "items": {
            "type": "string",
            "enum": [
              "facebook",
              "instagram",
              "threads",
              "tiktok",
              "youtube",
              "linkedin",
              "twitter",
              "pinterest",
              "google_business",
              "shopee"
            ]
          }
        },
        "limit": {
          "type": "number",
          "minimum": 1,
          "maximum": 20,
          "description": "How many accounts can be connected through the link, `1` when left out. Facebook, YouTube, LinkedIn and Business Profile let the person pick several accounts from one login. The..."
        },
        "days": {
          "type": "number",
          "enum": [
            1,
            3,
            7,
            30
          ],
          "description": "Days until the link expires, `7` when left out."
        },
        "tags": {
          "description": "Tags added to every account connected through the link, at most 10 of up to 30 characters.",
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      },
      "required": [
        "platforms"
      ]
    }
  },
  {
    "name": "repliz_get_account_link_by_linkid",
    "description": "API Get One Link Account — (GET /public/account/link/{linkId}) — Returns one connect link with its `status` and the accounts connected through it. Check `accounts` to see who has connected so far, or listen for the `account_connected` webhook...",
    "method": "GET",
    "path": "/public/account/link/{linkId}",
    "pathParams": [
      "linkId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "linkId": {
          "type": "string",
          "description": "ID of the link, the `_id` from Get Link Account."
        }
      },
      "required": [
        "linkId"
      ]
    }
  },
  {
    "name": "repliz_create_account_link_reconnect",
    "description": "API Create Reconnect Link Account — (POST /public/account/link/reconnect) — Makes a link to reconnect one account, for example after its owner changed the password or removed access. The person who opens it has to log in to the same account. The account...",
    "method": "POST",
    "path": "/public/account/link/reconnect",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [
      [
        "accountId",
        "accountId"
      ],
      [
        "days",
        "days"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "accountId": {
          "type": "string",
          "description": "ID of the account to reconnect, the `_id` from Get Account. The person who opens the link has to log in to this same account."
        },
        "days": {
          "type": "number",
          "enum": [
            1,
            3,
            7,
            30
          ],
          "description": "Days until the link expires, `7` when left out."
        }
      },
      "required": [
        "accountId"
      ]
    }
  },
  {
    "name": "repliz_update_account_link_by_linkid_expire",
    "description": "API Expire Link Account — (PUT /public/account/link/{linkId}/expire) — Ends the link at once, so it can no longer be opened. Accounts already connected through it stay connected.",
    "method": "PUT",
    "path": "/public/account/link/{linkId}/expire",
    "pathParams": [
      "linkId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "linkId": {
          "type": "string",
          "description": "ID of the link, the `_id` from Get Link Account."
        }
      },
      "required": [
        "linkId"
      ]
    }
  },
  {
    "name": "repliz_get_account",
    "description": "API Get Account — (GET /public/account) — Retrieve a list of accounts associated with your workspace. This endpoint returns all connected accounts including their platform, username, and current status. Filter with stat...",
    "method": "GET",
    "path": "/public/account",
    "pathParams": [],
    "queryParams": [
      "page",
      "limit",
      "types",
      "search",
      "status",
      "tags"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "page": {
          "minimum": 1,
          "type": "number",
          "description": "Page to return, starting from `1`. Accounts are sorted newest first."
        },
        "limit": {
          "minimum": 1,
          "maximum": 100,
          "type": "number",
          "description": "Items per page, for example `20`. The response says how many pages there are in `totalPages`."
        },
        "types": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "facebook",
              "instagram",
              "threads",
              "tiktok",
              "youtube",
              "linkedin",
              "shopee",
              "twitter",
              "whatsapp",
              "telegram",
              "pinterest",
              "google_business"
            ]
          },
          "description": "Only return accounts of these platforms. Send each one as `types[]=facebook`."
        },
        "search": {
          "type": "string",
          "description": "Matches the account name or username, case-insensitive."
        },
        "status": {
          "type": "string",
          "enum": [
            "connected",
            "disconnected"
          ],
          "description": "`connected` (Repliz can use the account) or `disconnected` (it has to be reconnected first). Every account when left out."
        },
        "tags": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Only return accounts with at least one of these tags, case-insensitive. Send each one as `tags[]=Brand%20A`."
        }
      },
      "required": [
        "page",
        "limit"
      ]
    }
  },
  {
    "name": "repliz_get_account_count",
    "description": "API Count Account — (GET /public/account/count) — Retrieve account usage statistics across all connected platforms. This endpoint is used to get the total number of connected accounts along with a breakdown per platform. It is ...",
    "method": "GET",
    "path": "/public/account/count",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {}
    }
  },
  {
    "name": "repliz_get_account_tag",
    "description": "API Get Tag Account — (GET /public/account/tag) — List the tags of your accounts, each with how many accounts have it in total and per platform. Use a tag to group the accounts of one brand or client, then filter Get Account wi...",
    "method": "GET",
    "path": "/public/account/tag",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {}
    }
  },
  {
    "name": "repliz_update_account_tag",
    "description": "API Rename Tag Account — (PUT /public/account/tag) — Rename a tag on every account that has it. When another tag already has the new name, the two are merged into one. With an operator API key, only the accounts assigned to the op...",
    "method": "PUT",
    "path": "/public/account/tag",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [
      [
        "tag",
        "tag"
      ],
      [
        "name",
        "name"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "tag": {
          "type": "string",
          "description": "The tag to rename, case-insensitive."
        },
        "name": {
          "type": "string",
          "description": "The new name, up to 30 characters. When another tag already has this name, the two are merged."
        }
      },
      "required": [
        "tag",
        "name"
      ]
    }
  },
  {
    "name": "repliz_delete_account_tag",
    "description": "API Remove Tag Account — (DELETE /public/account/tag) — Remove a tag from every account that has it. The accounts themselves stay. With an operator API key, only the accounts assigned to the operator change. Response: - No content is...",
    "method": "DELETE",
    "path": "/public/account/tag",
    "pathParams": [],
    "queryParams": [
      "tag"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "tag": {
          "type": "string",
          "description": "The tag to remove from every account that has it, case-insensitive."
        }
      },
      "required": [
        "tag"
      ]
    }
  },
  {
    "name": "repliz_get_account_by_accountid",
    "description": "API Get One Account — (GET /public/account/{accountId}) — Retrieve detailed information for a specific account. Provide the account ID to get full details including profile information, platform data, and connection status. Parameters:...",
    "method": "GET",
    "path": "/public/account/{accountId}",
    "pathParams": [
      "accountId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "accountId": {
          "type": "string",
          "description": "ID of the account, the `_id` from Get Account."
        }
      },
      "required": [
        "accountId"
      ]
    }
  },
  {
    "name": "repliz_delete_account_by_accountid",
    "description": "API Remove Account — (DELETE /public/account/{accountId}) — Remove a connected account from the system. This endpoint is used to disconnect and delete an account from your workspace. Once removed, the account will no longer be accessible...",
    "method": "DELETE",
    "path": "/public/account/{accountId}",
    "pathParams": [
      "accountId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "accountId": {
          "type": "string",
          "description": "ID of the account, the `_id` from Get Account."
        }
      },
      "required": [
        "accountId"
      ]
    }
  },
  {
    "name": "repliz_get_account_by_accountid_statistic",
    "description": "API Get Statistic Account — (GET /public/account/{accountId}/statistic) — Retrieve account statistics. This endpoint is used to get aggregated statistics for all connected social media accounts. It provides an overview of account activity and platform...",
    "method": "GET",
    "path": "/public/account/{accountId}/statistic",
    "pathParams": [
      "accountId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "accountId": {
          "type": "string",
          "description": "ID of the account, the `_id` from Get Account."
        }
      },
      "required": [
        "accountId"
      ]
    }
  },
  {
    "name": "repliz_update_account_by_accountid_tag",
    "description": "API Update Tag Account — (PUT /public/account/{accountId}/tag) — Replace every tag of one account. Send all the tags the account should have, at most 10 of up to 30 characters, or an empty array to remove them all. Tags are case-insensitive: ...",
    "method": "PUT",
    "path": "/public/account/{accountId}/tag",
    "pathParams": [
      "accountId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "tags",
        "tags"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "accountId": {
          "type": "string",
          "description": "ID of the account, the `_id` from Get Account."
        },
        "tags": {
          "description": "Every tag of the account, at most 10 of up to 30 characters. Replaces the current tags; send `[]` to remove them all. Duplicates that differ only in case are kept once, and a ta...",
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      },
      "required": [
        "accountId",
        "tags"
      ]
    }
  },
  {
    "name": "repliz_update_account_by_accountid_automation",
    "description": "API Update Automation Account — (PUT /public/account/{accountId}/automation) — Update the accounts associated with a content automation. This endpoint is used to modify the list of connected accounts that an automation applies to. It allows adding or remov...",
    "method": "PUT",
    "path": "/public/account/{accountId}/automation",
    "pathParams": [
      "accountId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "delete",
        "delete"
      ],
      [
        "reply",
        "reply"
      ],
      [
        "like",
        "like"
      ],
      [
        "message",
        "message"
      ],
      [
        "chat",
        "chat"
      ],
      [
        "story",
        "story"
      ],
      [
        "storyMention",
        "storyMention"
      ],
      [
        "mention",
        "mention"
      ],
      [
        "pause",
        "pause"
      ],
      [
        "starter",
        "starter"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "accountId": {
          "type": "string",
          "description": "ID of the account, the `_id` from Get Account."
        },
        "delete": {
          "type": "object",
          "description": "Deletes matching comments.",
          "properties": {
            "isActive": {
              "type": "boolean",
              "description": "Turns the module on. With `false`, the other fields are saved but not used."
            },
            "type": {
              "type": "string",
              "enum": [
                "ai",
                "keyword"
              ],
              "description": "How a comment is picked: `keyword` deletes comments that contain one of `keywords`, `ai` asks the AI whether the comment fits `prompt`."
            },
            "keywords": {
              "description": "Words or phrases to delete on, used by `keyword`. Case-insensitive, and a comment matches when it contains one anywhere. Send `[]` when `type` is `ai`.",
              "type": "array",
              "items": {
                "type": "string"
              }
            },
            "prompt": {
              "type": "string",
              "description": "What the AI should delete, used by `ai`, for example `Delete spam, scam links, and hate speech`. Send `\"\"` when `type` is `keyword`."
            }
          },
          "required": [
            "isActive",
            "type",
            "keywords",
            "prompt"
          ]
        },
        "reply": {
          "type": "object",
          "description": "Replies to comments in public.",
          "properties": {
            "isActive": {
              "type": "boolean",
              "description": "Turns the module on. With `false`, the other fields are saved but not used."
            },
            "type": {
              "type": "string",
              "enum": [
                "ai",
                "text",
                "keyword"
              ],
              "description": "Where the reply comes from: `text` always sends `text`, `keyword` sends the matching item of `keyword.values`, `ai` lets the AI write it from `prompt`."
            },
            "text": {
              "type": "string",
              "description": "The reply for `text`. Supports `{name}` for the commenter name and spintax such as `{Hi|Hello}`. Send `\"\"` for the other types."
            },
            "image": {
              "type": "object",
              "description": "An image posted with every reply, whatever the `type`. Sent on Facebook, Threads, TikTok, and LinkedIn, and ignored on Instagram and YouTube.",
              "properties": {
                "url": {
                  "type": "string",
                  "description": "Public URL of the image. The platform downloads it from here."
                },
                "thumbnail": {
                  "type": "string",
                  "description": "Smaller preview shown in Repliz. It is not sent to the platform or the recipient."
                },
                "mimetype": {
                  "type": "string",
                  "description": "MIME type of the image, like `image/jpeg` or `image/png`."
                }
              },
              "required": [
                "url",
                "mimetype"
              ]
            },
            "prompt": {
              "type": "string",
              "description": "Instructions for `ai`: tone, language, and what the reply should say. Send `\"\"` for the other types."
            },
            "isIncludeContentContext": {
              "type": "boolean",
              "description": "Used by `ai`. With `true`, the AI also reads the post title, type, caption, and media, so it can answer questions about the post itself."
            },
            "isIncludeLiveComment": {
              "type": "boolean",
              "description": "Instagram only. Also reply to comments on an Instagram Live while it is on air. Off when left out."
            },
            "keyword": {
              "type": "object",
              "description": "Keyword replies, used by `keyword`. For the other types, send it with `values: []`.",
              "properties": {
                "isExactMatch": {
                  "type": "boolean",
                  "description": "`false`: a keyword matches when the comment contains it. `true`: the whole comment must equal the keyword. Case-insensitive either way."
                },
                "values": {
                  "description": "Keyword and reply pairs. They are checked in order and the first match is sent. A comment that matches none gets the item with an empty keyword, or no reply when there is none.",
                  "type": "array",
                  "items": {
                    "type": "object",
                    "properties": {
                      "keyword": {
                        "type": "string",
                        "description": "The word or phrase to match. Leave it empty for the default reply to comments no other keyword matches, wherever it sits in the list. With more than one empty keyword, the first..."
                      },
                      "text": {
                        "type": "string",
                        "description": "The reply for this keyword. Supports `{name}` and spintax."
                      }
                    },
                    "required": [
                      "keyword",
                      "text"
                    ]
                  }
                }
              },
              "required": [
                "isExactMatch",
                "values"
              ]
            },
            "exception": {
              "type": "object",
              "description": "Comments that never get a reply. Checked first, for every `type`. Off when left out.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the exception list on."
                },
                "isExactMatch": {
                  "type": "boolean",
                  "description": "`false`: skip comments that contain a keyword. `true`: skip only comments equal to a keyword."
                },
                "keywords": {
                  "description": "Keywords that block the reply, for example `[\"admin\", \"giveaway\"]`.",
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                }
              },
              "required": [
                "isActive",
                "isExactMatch",
                "keywords"
              ]
            },
            "condition": {
              "type": "object",
              "description": "Reply only to comments with one of these keywords. Ignored when `type` is `keyword`, because `keyword.values` already decides.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the condition on. With `false`, every comment that passes `exception` gets a reply."
                },
                "isExactMatch": {
                  "type": "boolean",
                  "description": "`false`: the text must contain a keyword. `true`: it must equal one."
                },
                "keywords": {
                  "description": "Keywords the text needs to get an answer.",
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                }
              },
              "required": [
                "isActive",
                "isExactMatch",
                "keywords"
              ]
            },
            "delay": {
              "type": "object",
              "description": "Waits before replying, so replies do not arrive the same second as the comment.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the delay on."
                },
                "value": {
                  "type": "number",
                  "minimum": 0,
                  "maximum": 3600,
                  "description": "How long to wait, in seconds, up to 3600 (60 minutes). Values are rounded up to the next 10 seconds up to 60, and to the next minute above that. The dashboard offers 10 seconds ..."
                },
                "type": {
                  "type": "string",
                  "enum": [
                    "second",
                    "minute"
                  ],
                  "description": "Send `second`. The value is always read as seconds."
                }
              },
              "required": [
                "isActive",
                "value",
                "type"
              ]
            },
            "limit": {
              "type": "object",
              "description": "Answers each person only once in a while: per post for comments, per account for DMs. When left out, the saved setting is kept.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the limit on."
                },
                "value": {
                  "type": "number",
                  "enum": [
                    3600,
                    21600,
                    86400,
                    604800,
                    2592000
                  ],
                  "description": "The period, in seconds, in which the same person is answered at most `count` times: 1 hour, 6 hours, 24 hours, 7 days, or 30 days. It starts at their first answer."
                },
                "count": {
                  "type": "number",
                  "minimum": 1,
                  "maximum": 100,
                  "description": "How many times the same person is answered within `value`, 1 to 100. Default 1. With 3, their 4th comment or message in the period is skipped."
                }
              },
              "required": [
                "isActive",
                "value"
              ]
            },
            "knowledgeIds": {
              "description": "IDs of the knowledge the AI reads when `type` is `ai`, up to 5. When left out, the saved setting is kept.",
              "type": "array",
              "items": {
                "type": "string"
              }
            }
          },
          "required": [
            "isActive",
            "type",
            "text",
            "prompt",
            "isIncludeContentContext",
            "keyword",
            "condition",
            "delay"
          ]
        },
        "like": {
          "type": "object",
          "description": "Likes comments.",
          "properties": {
            "isActive": {
              "type": "boolean",
              "description": "Likes every new comment from other people."
            }
          },
          "required": [
            "isActive"
          ]
        },
        "message": {
          "type": "object",
          "description": "Sends a DM to the people who comment.",
          "properties": {
            "isActive": {
              "type": "boolean",
              "description": "Turns the module on. With `false`, the other fields are saved but not used."
            },
            "type": {
              "type": "string",
              "enum": [
                "ai",
                "text",
                "opening",
                "keyword"
              ],
              "description": "What is sent: `text` sends `text`, `ai` lets the AI write it from `prompt`, `keyword` sends the matching item of `keyword.values`, `opening` sends the button flow in `opening`."
            },
            "text": {
              "type": "string",
              "description": "The DM for `text`. Supports `{name}` and spintax. Send `\"\"` for the other types."
            },
            "prompt": {
              "type": "string",
              "description": "Instructions for `ai`. Send `\"\"` for the other types."
            },
            "isIncludeLiveComment": {
              "type": "boolean",
              "description": "Instagram only. Also DM commenters on an Instagram Live, while it is on air. Off when left out."
            },
            "opening": {
              "type": "object",
              "description": "The button flow for `opening`: First Message, Additional Message, then Follow-up Message with your links. Send it for every `type`.",
              "properties": {
                "postback": {
                  "type": "object",
                  "description": "First Message, sent right after the comment. Its button only asks the person to tap, which lets Repliz send the rest.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "With `false`, the flow starts at `additional`, or at `webUrl` if that is off too."
                    },
                    "text": {
                      "type": "string",
                      "description": "Message text. Supports `{name}` and spintax."
                    },
                    "image": {
                      "type": "string",
                      "description": "Public image URL shown above the text."
                    },
                    "button": {
                      "type": "object",
                      "description": "The one button of this message.",
                      "properties": {
                        "type": {
                          "type": "string",
                          "enum": [
                            "postback",
                            "web_url"
                          ],
                          "description": "Send `postback`."
                        },
                        "title": {
                          "type": "string",
                          "description": "Button label, for example `Send me the link`."
                        },
                        "payload": {
                          "type": "string",
                          "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                        },
                        "url": {
                          "type": "string",
                          "description": "Not used by `postback` buttons. Send `\"\"`."
                        }
                      },
                      "required": [
                        "type",
                        "title"
                      ]
                    }
                  },
                  "required": [
                    "isActive",
                    "text",
                    "button"
                  ]
                },
                "additional": {
                  "type": "object",
                  "description": "Additional Message, sent when the person taps the First Message button. Same fields as `postback`, plus `isPreventBeforeFollow`.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "With `false`, tapping the First Message button sends `webUrl` straight away."
                    },
                    "isPreventBeforeFollow": {
                      "type": "boolean",
                      "description": "Instagram only. With `true`, the person must follow the account before getting `webUrl`. Until then, tapping the button sends this message again."
                    },
                    "text": {
                      "type": "string",
                      "description": "Message text, for example `Follow us first, then tap the button again`. Supports `{name}` and spintax."
                    },
                    "image": {
                      "type": "string",
                      "description": "Public image URL shown above the text."
                    },
                    "button": {
                      "type": "object",
                      "description": "The one button of this message, with the same fields as `opening.postback.button`.",
                      "properties": {
                        "type": {
                          "type": "string",
                          "enum": [
                            "postback",
                            "web_url"
                          ],
                          "description": "Send `postback`."
                        },
                        "title": {
                          "type": "string",
                          "description": "Button label, for example `Send me the link`."
                        },
                        "payload": {
                          "type": "string",
                          "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                        },
                        "url": {
                          "type": "string",
                          "description": "Not used by `postback` buttons. Send `\"\"`."
                        }
                      },
                      "required": [
                        "type",
                        "title"
                      ]
                    }
                  },
                  "required": [
                    "isActive",
                    "isPreventBeforeFollow",
                    "text",
                    "button"
                  ]
                },
                "webUrl": {
                  "type": "object",
                  "description": "Follow-up Message, the last step, with the links you want to give.",
                  "properties": {
                    "type": {
                      "type": "string",
                      "enum": [
                        "button",
                        "element"
                      ],
                      "description": "`button` (default) sends `text`, `image`, and `buttons`. `element` sends a carousel of `elements` instead."
                    },
                    "text": {
                      "type": "string",
                      "description": "Message text, used by `button`. Supports `{name}` and spintax."
                    },
                    "image": {
                      "type": "string",
                      "description": "Public image URL shown with the message, used by `button`."
                    },
                    "buttons": {
                      "description": "Up to 3 link buttons, used by `button`. Send `[]` when `type` is `element`.",
                      "type": "array",
                      "items": {
                        "type": "object",
                        "properties": {
                          "type": {
                            "type": "string",
                            "enum": [
                              "web_url"
                            ],
                            "description": "Always `web_url`."
                          },
                          "title": {
                            "type": "string",
                            "description": "Button label."
                          },
                          "url": {
                            "type": "string",
                            "description": "The link opened when the button is tapped."
                          }
                        },
                        "required": [
                          "title",
                          "url"
                        ]
                      }
                    },
                    "elements": {
                      "description": "1 to 10 carousel cards, required when `type` is `element`.",
                      "type": "array",
                      "items": {
                        "type": "object",
                        "properties": {
                          "title": {
                            "type": "string",
                            "description": "Card title, cut to 80 characters. Supports `{name}` and spintax."
                          },
                          "subtitle": {
                            "type": "string",
                            "description": "Text under the title, cut to 80 characters. Supports `{name}` and spintax."
                          },
                          "image": {
                            "type": "string",
                            "description": "Public URL of the card image."
                          },
                          "url": {
                            "type": "string",
                            "description": "Link opened when the card itself is tapped."
                          },
                          "buttons": {
                            "description": "Up to 3 link buttons on the card. Can be `[]`.",
                            "type": "array",
                            "items": {
                              "type": "object",
                              "properties": {
                                "type": {
                                  "type": "string",
                                  "enum": [
                                    "web_url"
                                  ],
                                  "description": "Always `web_url`."
                                },
                                "title": {
                                  "type": "string",
                                  "description": "Button label."
                                },
                                "url": {
                                  "type": "string",
                                  "description": "The link opened when the button is tapped."
                                }
                              },
                              "required": [
                                "type",
                                "title",
                                "url"
                              ]
                            }
                          }
                        },
                        "required": [
                          "title",
                          "buttons"
                        ]
                      }
                    },
                    "isTrackLink": {
                      "type": "boolean",
                      "description": "Instagram and Facebook only. With `true`, the links in `buttons` and `elements` are sent as `rplz.link` short links, so their clicks show up in the link report. `true` when left..."
                    },
                    "followUp": {
                      "type": "object",
                      "description": "A reminder when no link was tapped, Instagram and Facebook only. When left out, no reminder is sent.",
                      "properties": {
                        "isActive": {
                          "type": "boolean",
                          "description": "Sends one reminder when the person has not tapped any link of this message after `delay`. Needs `isTrackLink`, and a first message with a button when the opening is a DM to a co..."
                        },
                        "delay": {
                          "type": "number",
                          "enum": [
                            600,
                            1800,
                            3600,
                            10800,
                            21600,
                            43200,
                            82800
                          ],
                          "description": "Seconds to wait before the reminder: `600`, `1800`, `3600`, `10800`, `21600`, `43200` or `82800`, within the 24 hours Meta allows after the last message of the person."
                        },
                        "text": {
                          "type": "string",
                          "maxLength": 640,
                          "description": "The reminder, sent with the same links again. Supports `{name}` and spintax."
                        }
                      },
                      "required": [
                        "isActive",
                        "delay",
                        "text"
                      ]
                    }
                  },
                  "required": [
                    "text",
                    "buttons"
                  ]
                },
                "input": {
                  "type": "object",
                  "description": "Asks for an email or phone number before the Follow-up Message, Instagram and Facebook only. Not asked when left out.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Asks for an email or phone number after the person taps a button, before the Follow-up Message. A valid answer is saved to the contact, then the links are sent. After 3 invalid ..."
                    },
                    "type": {
                      "type": "string",
                      "enum": [
                        "email",
                        "phone"
                      ],
                      "description": "`email` or `phone`. On Facebook the question comes with a button that fills in the email or phone number from the profile of the person, when the profile has one. Instagram does..."
                    },
                    "text": {
                      "type": "string",
                      "maxLength": 640,
                      "description": "The question. Supports `{name}` and spintax. Nothing is asked while it is empty."
                    },
                    "retryText": {
                      "type": "string",
                      "maxLength": 640,
                      "description": "Sent when the answer is not a valid email or phone number. Supports `{name}` and spintax. `text` is sent again when it is empty."
                    },
                    "tag": {
                      "type": "string",
                      "maxLength": 30,
                      "description": "Tag added to the contact after a valid answer, to find the contacts of this automation. No tag when left out or empty."
                    }
                  },
                  "required": [
                    "isActive",
                    "type",
                    "text",
                    "retryText"
                  ]
                }
              },
              "required": [
                "postback",
                "additional",
                "webUrl"
              ]
            },
            "keyword": {
              "type": "object",
              "description": "Keyword DMs, used by `keyword`. For the other types, send it with `values: []`.",
              "properties": {
                "isExactMatch": {
                  "type": "boolean",
                  "description": "`false`: a keyword matches when the text contains it. `true`: the whole text must equal the keyword. Case-insensitive either way."
                },
                "values": {
                  "description": "Keyword and answer pairs. They are checked in order and the first match is sent.",
                  "type": "array",
                  "items": {
                    "type": "object",
                    "properties": {
                      "id": {
                        "type": "string",
                        "description": "Identifies an opening keyword in its button payloads. Send it back unchanged so buttons already sent keep working; a missing, non-UUID or duplicate id is replaced with a new one..."
                      },
                      "keyword": {
                        "type": "string",
                        "description": "The word or phrase to match. Leave it empty for a fallback that answers every message no other keyword matches, wherever it sits in the list. With more than one empty keyword, t..."
                      },
                      "type": {
                        "type": "string",
                        "enum": [
                          "text",
                          "opening"
                        ],
                        "description": "text: reply with text, opening: reply with an opening message with buttons (Instagram and Facebook only). Text when left out"
                      },
                      "text": {
                        "type": "string",
                        "description": "Reply for this keyword, required unless type is 'opening'"
                      },
                      "opening": {
                        "type": "object",
                        "description": "Opening message for this keyword, for type 'opening'",
                        "properties": {
                          "postback": {
                            "type": "object",
                            "description": "First Message, sent right after the comment. Its button only asks the person to tap, which lets Repliz send the rest.",
                            "properties": {
                              "isActive": {
                                "type": "boolean",
                                "description": "With `false`, the flow starts at `additional`, or at `webUrl` if that is off too."
                              },
                              "text": {
                                "type": "string",
                                "description": "Message text. Supports `{name}` and spintax."
                              },
                              "image": {
                                "type": "string",
                                "description": "Public image URL shown above the text."
                              },
                              "button": {
                                "type": "object",
                                "description": "The one button of this message.",
                                "properties": {
                                  "type": {
                                    "type": "string",
                                    "enum": [
                                      "postback",
                                      "web_url"
                                    ],
                                    "description": "Send `postback`."
                                  },
                                  "title": {
                                    "type": "string",
                                    "description": "Button label, for example `Send me the link`."
                                  },
                                  "payload": {
                                    "type": "string",
                                    "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                                  },
                                  "url": {
                                    "type": "string",
                                    "description": "Not used by `postback` buttons. Send `\"\"`."
                                  }
                                },
                                "required": [
                                  "type",
                                  "title"
                                ]
                              }
                            },
                            "required": [
                              "isActive",
                              "text",
                              "button"
                            ]
                          },
                          "additional": {
                            "type": "object",
                            "description": "Additional Message, sent when the person taps the First Message button. Same fields as `postback`, plus `isPreventBeforeFollow`.",
                            "properties": {
                              "isActive": {
                                "type": "boolean",
                                "description": "With `false`, tapping the First Message button sends `webUrl` straight away."
                              },
                              "isPreventBeforeFollow": {
                                "type": "boolean",
                                "description": "Instagram only. With `true`, the person must follow the account before getting `webUrl`. Until then, tapping the button sends this message again."
                              },
                              "text": {
                                "type": "string",
                                "description": "Message text, for example `Follow us first, then tap the button again`. Supports `{name}` and spintax."
                              },
                              "image": {
                                "type": "string",
                                "description": "Public image URL shown above the text."
                              },
                              "button": {
                                "type": "object",
                                "description": "The one button of this message, with the same fields as `opening.postback.button`.",
                                "properties": {
                                  "type": {
                                    "type": "string",
                                    "enum": [
                                      "postback",
                                      "web_url"
                                    ],
                                    "description": "Send `postback`."
                                  },
                                  "title": {
                                    "type": "string",
                                    "description": "Button label, for example `Send me the link`."
                                  },
                                  "payload": {
                                    "type": "string",
                                    "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                                  },
                                  "url": {
                                    "type": "string",
                                    "description": "Not used by `postback` buttons. Send `\"\"`."
                                  }
                                },
                                "required": [
                                  "type",
                                  "title"
                                ]
                              }
                            },
                            "required": [
                              "isActive",
                              "isPreventBeforeFollow",
                              "text",
                              "button"
                            ]
                          },
                          "webUrl": {
                            "type": "object",
                            "description": "Follow-up Message, the last step, with the links you want to give.",
                            "properties": {
                              "type": {
                                "type": "string",
                                "enum": [
                                  "button",
                                  "element"
                                ],
                                "description": "`button` (default) sends `text`, `image`, and `buttons`. `element` sends a carousel of `elements` instead."
                              },
                              "text": {
                                "type": "string",
                                "description": "Message text, used by `button`. Supports `{name}` and spintax."
                              },
                              "image": {
                                "type": "string",
                                "description": "Public image URL shown with the message, used by `button`."
                              },
                              "buttons": {
                                "description": "Up to 3 link buttons, used by `button`. Send `[]` when `type` is `element`.",
                                "type": "array",
                                "items": {
                                  "type": "object",
                                  "properties": {
                                    "type": {
                                      "type": "string",
                                      "enum": [
                                        "web_url"
                                      ],
                                      "description": "Always `web_url`."
                                    },
                                    "title": {
                                      "type": "string",
                                      "description": "Button label."
                                    },
                                    "url": {
                                      "type": "string",
                                      "description": "The link opened when the button is tapped."
                                    }
                                  },
                                  "required": [
                                    "title",
                                    "url"
                                  ]
                                }
                              },
                              "elements": {
                                "description": "1 to 10 carousel cards, required when `type` is `element`.",
                                "type": "array",
                                "items": {
                                  "type": "object",
                                  "properties": {
                                    "title": {
                                      "type": "string",
                                      "description": "Card title, cut to 80 characters. Supports `{name}` and spintax."
                                    },
                                    "subtitle": {
                                      "type": "string",
                                      "description": "Text under the title, cut to 80 characters. Supports `{name}` and spintax."
                                    },
                                    "image": {
                                      "type": "string",
                                      "description": "Public URL of the card image."
                                    },
                                    "url": {
                                      "type": "string",
                                      "description": "Link opened when the card itself is tapped."
                                    },
                                    "buttons": {
                                      "description": "Up to 3 link buttons on the card. Can be `[]`.",
                                      "type": "array",
                                      "items": {
                                        "type": "object",
                                        "properties": {
                                          "type": {
                                            "type": "string",
                                            "enum": [
                                              "web_url"
                                            ],
                                            "description": "Always `web_url`."
                                          },
                                          "title": {
                                            "type": "string",
                                            "description": "Button label."
                                          },
                                          "url": {
                                            "type": "string",
                                            "description": "The link opened when the button is tapped."
                                          }
                                        },
                                        "required": [
                                          "type",
                                          "title",
                                          "url"
                                        ]
                                      }
                                    }
                                  },
                                  "required": [
                                    "title",
                                    "buttons"
                                  ]
                                }
                              },
                              "isTrackLink": {
                                "type": "boolean",
                                "description": "Instagram and Facebook only. With `true`, the links in `buttons` and `elements` are sent as `rplz.link` short links, so their clicks show up in the link report. `true` when left..."
                              },
                              "followUp": {
                                "type": "object",
                                "description": "A reminder when no link was tapped, Instagram and Facebook only. When left out, no reminder is sent.",
                                "properties": {
                                  "isActive": {
                                    "type": "boolean",
                                    "description": "Sends one reminder when the person has not tapped any link of this message after `delay`. Needs `isTrackLink`, and a first message with a button when the opening is a DM to a co..."
                                  },
                                  "delay": {
                                    "type": "number",
                                    "enum": [
                                      600,
                                      1800,
                                      3600,
                                      10800,
                                      21600,
                                      43200,
                                      82800
                                    ],
                                    "description": "Seconds to wait before the reminder: `600`, `1800`, `3600`, `10800`, `21600`, `43200` or `82800`, within the 24 hours Meta allows after the last message of the person."
                                  },
                                  "text": {
                                    "type": "string",
                                    "maxLength": 640,
                                    "description": "The reminder, sent with the same links again. Supports `{name}` and spintax."
                                  }
                                },
                                "required": [
                                  "isActive",
                                  "delay",
                                  "text"
                                ]
                              }
                            },
                            "required": [
                              "text",
                              "buttons"
                            ]
                          },
                          "input": {
                            "type": "object",
                            "description": "Asks for an email or phone number before the Follow-up Message, Instagram and Facebook only. Not asked when left out.",
                            "properties": {
                              "isActive": {
                                "type": "boolean",
                                "description": "Asks for an email or phone number after the person taps a button, before the Follow-up Message. A valid answer is saved to the contact, then the links are sent. After 3 invalid ..."
                              },
                              "type": {
                                "type": "string",
                                "enum": [
                                  "email",
                                  "phone"
                                ],
                                "description": "`email` or `phone`. On Facebook the question comes with a button that fills in the email or phone number from the profile of the person, when the profile has one. Instagram does..."
                              },
                              "text": {
                                "type": "string",
                                "maxLength": 640,
                                "description": "The question. Supports `{name}` and spintax. Nothing is asked while it is empty."
                              },
                              "retryText": {
                                "type": "string",
                                "maxLength": 640,
                                "description": "Sent when the answer is not a valid email or phone number. Supports `{name}` and spintax. `text` is sent again when it is empty."
                              },
                              "tag": {
                                "type": "string",
                                "maxLength": 30,
                                "description": "Tag added to the contact after a valid answer, to find the contacts of this automation. No tag when left out or empty."
                              }
                            },
                            "required": [
                              "isActive",
                              "type",
                              "text",
                              "retryText"
                            ]
                          }
                        },
                        "required": [
                          "postback",
                          "additional",
                          "webUrl"
                        ]
                      }
                    },
                    "required": [
                      "keyword"
                    ]
                  }
                }
              },
              "required": [
                "isExactMatch",
                "values"
              ]
            },
            "condition": {
              "type": "object",
              "description": "DM only comments with one of these keywords. Ignored when `type` is `keyword`.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the condition on. With `false`, every comment that passes `exception` gets a reply."
                },
                "isExactMatch": {
                  "type": "boolean",
                  "description": "`false`: the text must contain a keyword. `true`: it must equal one."
                },
                "keywords": {
                  "description": "Keywords the text needs to get an answer.",
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                }
              },
              "required": [
                "isActive",
                "isExactMatch",
                "keywords"
              ]
            },
            "delay": {
              "type": "object",
              "description": "Waits before sending. Keep it short for Instagram Live comments.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the delay on."
                },
                "value": {
                  "type": "number",
                  "minimum": 0,
                  "maximum": 3600,
                  "description": "How long to wait, in seconds, up to 3600 (60 minutes). Values are rounded up to the next 10 seconds up to 60, and to the next minute above that. The dashboard offers 10 seconds ..."
                },
                "type": {
                  "type": "string",
                  "enum": [
                    "second",
                    "minute"
                  ],
                  "description": "Send `second`. The value is always read as seconds."
                }
              },
              "required": [
                "isActive",
                "value",
                "type"
              ]
            },
            "limit": {
              "type": "object",
              "description": "Answers each person only once in a while: per post for comments, per account for DMs. When left out, the saved setting is kept.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the limit on."
                },
                "value": {
                  "type": "number",
                  "enum": [
                    3600,
                    21600,
                    86400,
                    604800,
                    2592000
                  ],
                  "description": "The period, in seconds, in which the same person is answered at most `count` times: 1 hour, 6 hours, 24 hours, 7 days, or 30 days. It starts at their first answer."
                },
                "count": {
                  "type": "number",
                  "minimum": 1,
                  "maximum": 100,
                  "description": "How many times the same person is answered within `value`, 1 to 100. Default 1. With 3, their 4th comment or message in the period is skipped."
                }
              },
              "required": [
                "isActive",
                "value"
              ]
            },
            "knowledgeIds": {
              "description": "IDs of the knowledge the AI reads when `type` is `ai`, up to 5. When left out, the saved setting is kept.",
              "type": "array",
              "items": {
                "type": "string"
              }
            }
          },
          "required": [
            "isActive",
            "type",
            "text",
            "prompt",
            "opening",
            "keyword",
            "condition",
            "delay"
          ]
        },
        "chat": {
          "type": "object",
          "description": "Answers direct messages sent to the account.",
          "properties": {
            "isActive": {
              "type": "boolean",
              "description": "Turns the module on. With `false`, the other fields are saved but not used."
            },
            "type": {
              "type": "string",
              "enum": [
                "ai",
                "text",
                "keyword"
              ],
              "description": "What is sent: `text` sends `text`, `ai` lets the AI write it from `prompt`, `keyword` sends the matching item of `keyword.values`."
            },
            "text": {
              "type": "string",
              "description": "The answer for `text`. Supports `{name}` and spintax. Send `\"\"` for the other types."
            },
            "prompt": {
              "type": "string",
              "description": "Instructions for `ai`, for example what the business sells and how to answer. Send `\"\"` for the other types."
            },
            "keyword": {
              "type": "object",
              "description": "Keyword answers, used by `keyword`, including the empty fallback keyword. On Facebook and Instagram, an item can answer with buttons.",
              "properties": {
                "isExactMatch": {
                  "type": "boolean",
                  "description": "`false`: a keyword matches when the text contains it. `true`: the whole text must equal the keyword. Case-insensitive either way."
                },
                "values": {
                  "description": "Keyword and answer pairs. They are checked in order and the first match is sent.",
                  "type": "array",
                  "items": {
                    "type": "object",
                    "properties": {
                      "id": {
                        "type": "string",
                        "description": "Identifies an opening keyword in its button payloads. Send it back unchanged so buttons already sent keep working; a missing, non-UUID or duplicate id is replaced with a new one..."
                      },
                      "keyword": {
                        "type": "string",
                        "description": "The word or phrase to match. Leave it empty for a fallback that answers every message no other keyword matches, wherever it sits in the list. With more than one empty keyword, t..."
                      },
                      "type": {
                        "type": "string",
                        "enum": [
                          "text",
                          "opening"
                        ],
                        "description": "text: reply with text, opening: reply with an opening message with buttons (Instagram and Facebook only). Text when left out"
                      },
                      "text": {
                        "type": "string",
                        "description": "Reply for this keyword, required unless type is 'opening'"
                      },
                      "opening": {
                        "type": "object",
                        "description": "Opening message for this keyword, for type 'opening'",
                        "properties": {
                          "postback": {
                            "type": "object",
                            "description": "First Message, sent right after the comment. Its button only asks the person to tap, which lets Repliz send the rest.",
                            "properties": {
                              "isActive": {
                                "type": "boolean",
                                "description": "With `false`, the flow starts at `additional`, or at `webUrl` if that is off too."
                              },
                              "text": {
                                "type": "string",
                                "description": "Message text. Supports `{name}` and spintax."
                              },
                              "image": {
                                "type": "string",
                                "description": "Public image URL shown above the text."
                              },
                              "button": {
                                "type": "object",
                                "description": "The one button of this message.",
                                "properties": {
                                  "type": {
                                    "type": "string",
                                    "enum": [
                                      "postback",
                                      "web_url"
                                    ],
                                    "description": "Send `postback`."
                                  },
                                  "title": {
                                    "type": "string",
                                    "description": "Button label, for example `Send me the link`."
                                  },
                                  "payload": {
                                    "type": "string",
                                    "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                                  },
                                  "url": {
                                    "type": "string",
                                    "description": "Not used by `postback` buttons. Send `\"\"`."
                                  }
                                },
                                "required": [
                                  "type",
                                  "title"
                                ]
                              }
                            },
                            "required": [
                              "isActive",
                              "text",
                              "button"
                            ]
                          },
                          "additional": {
                            "type": "object",
                            "description": "Additional Message, sent when the person taps the First Message button. Same fields as `postback`, plus `isPreventBeforeFollow`.",
                            "properties": {
                              "isActive": {
                                "type": "boolean",
                                "description": "With `false`, tapping the First Message button sends `webUrl` straight away."
                              },
                              "isPreventBeforeFollow": {
                                "type": "boolean",
                                "description": "Instagram only. With `true`, the person must follow the account before getting `webUrl`. Until then, tapping the button sends this message again."
                              },
                              "text": {
                                "type": "string",
                                "description": "Message text, for example `Follow us first, then tap the button again`. Supports `{name}` and spintax."
                              },
                              "image": {
                                "type": "string",
                                "description": "Public image URL shown above the text."
                              },
                              "button": {
                                "type": "object",
                                "description": "The one button of this message, with the same fields as `opening.postback.button`.",
                                "properties": {
                                  "type": {
                                    "type": "string",
                                    "enum": [
                                      "postback",
                                      "web_url"
                                    ],
                                    "description": "Send `postback`."
                                  },
                                  "title": {
                                    "type": "string",
                                    "description": "Button label, for example `Send me the link`."
                                  },
                                  "payload": {
                                    "type": "string",
                                    "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                                  },
                                  "url": {
                                    "type": "string",
                                    "description": "Not used by `postback` buttons. Send `\"\"`."
                                  }
                                },
                                "required": [
                                  "type",
                                  "title"
                                ]
                              }
                            },
                            "required": [
                              "isActive",
                              "isPreventBeforeFollow",
                              "text",
                              "button"
                            ]
                          },
                          "webUrl": {
                            "type": "object",
                            "description": "Follow-up Message, the last step, with the links you want to give.",
                            "properties": {
                              "type": {
                                "type": "string",
                                "enum": [
                                  "button",
                                  "element"
                                ],
                                "description": "`button` (default) sends `text`, `image`, and `buttons`. `element` sends a carousel of `elements` instead."
                              },
                              "text": {
                                "type": "string",
                                "description": "Message text, used by `button`. Supports `{name}` and spintax."
                              },
                              "image": {
                                "type": "string",
                                "description": "Public image URL shown with the message, used by `button`."
                              },
                              "buttons": {
                                "description": "Up to 3 link buttons, used by `button`. Send `[]` when `type` is `element`.",
                                "type": "array",
                                "items": {
                                  "type": "object",
                                  "properties": {
                                    "type": {
                                      "type": "string",
                                      "enum": [
                                        "web_url"
                                      ],
                                      "description": "Always `web_url`."
                                    },
                                    "title": {
                                      "type": "string",
                                      "description": "Button label."
                                    },
                                    "url": {
                                      "type": "string",
                                      "description": "The link opened when the button is tapped."
                                    }
                                  },
                                  "required": [
                                    "title",
                                    "url"
                                  ]
                                }
                              },
                              "elements": {
                                "description": "1 to 10 carousel cards, required when `type` is `element`.",
                                "type": "array",
                                "items": {
                                  "type": "object",
                                  "properties": {
                                    "title": {
                                      "type": "string",
                                      "description": "Card title, cut to 80 characters. Supports `{name}` and spintax."
                                    },
                                    "subtitle": {
                                      "type": "string",
                                      "description": "Text under the title, cut to 80 characters. Supports `{name}` and spintax."
                                    },
                                    "image": {
                                      "type": "string",
                                      "description": "Public URL of the card image."
                                    },
                                    "url": {
                                      "type": "string",
                                      "description": "Link opened when the card itself is tapped."
                                    },
                                    "buttons": {
                                      "description": "Up to 3 link buttons on the card. Can be `[]`.",
                                      "type": "array",
                                      "items": {
                                        "type": "object",
                                        "properties": {
                                          "type": {
                                            "type": "string",
                                            "enum": [
                                              "web_url"
                                            ],
                                            "description": "Always `web_url`."
                                          },
                                          "title": {
                                            "type": "string",
                                            "description": "Button label."
                                          },
                                          "url": {
                                            "type": "string",
                                            "description": "The link opened when the button is tapped."
                                          }
                                        },
                                        "required": [
                                          "type",
                                          "title",
                                          "url"
                                        ]
                                      }
                                    }
                                  },
                                  "required": [
                                    "title",
                                    "buttons"
                                  ]
                                }
                              },
                              "isTrackLink": {
                                "type": "boolean",
                                "description": "Instagram and Facebook only. With `true`, the links in `buttons` and `elements` are sent as `rplz.link` short links, so their clicks show up in the link report. `true` when left..."
                              },
                              "followUp": {
                                "type": "object",
                                "description": "A reminder when no link was tapped, Instagram and Facebook only. When left out, no reminder is sent.",
                                "properties": {
                                  "isActive": {
                                    "type": "boolean",
                                    "description": "Sends one reminder when the person has not tapped any link of this message after `delay`. Needs `isTrackLink`, and a first message with a button when the opening is a DM to a co..."
                                  },
                                  "delay": {
                                    "type": "number",
                                    "enum": [
                                      600,
                                      1800,
                                      3600,
                                      10800,
                                      21600,
                                      43200,
                                      82800
                                    ],
                                    "description": "Seconds to wait before the reminder: `600`, `1800`, `3600`, `10800`, `21600`, `43200` or `82800`, within the 24 hours Meta allows after the last message of the person."
                                  },
                                  "text": {
                                    "type": "string",
                                    "maxLength": 640,
                                    "description": "The reminder, sent with the same links again. Supports `{name}` and spintax."
                                  }
                                },
                                "required": [
                                  "isActive",
                                  "delay",
                                  "text"
                                ]
                              }
                            },
                            "required": [
                              "text",
                              "buttons"
                            ]
                          },
                          "input": {
                            "type": "object",
                            "description": "Asks for an email or phone number before the Follow-up Message, Instagram and Facebook only. Not asked when left out.",
                            "properties": {
                              "isActive": {
                                "type": "boolean",
                                "description": "Asks for an email or phone number after the person taps a button, before the Follow-up Message. A valid answer is saved to the contact, then the links are sent. After 3 invalid ..."
                              },
                              "type": {
                                "type": "string",
                                "enum": [
                                  "email",
                                  "phone"
                                ],
                                "description": "`email` or `phone`. On Facebook the question comes with a button that fills in the email or phone number from the profile of the person, when the profile has one. Instagram does..."
                              },
                              "text": {
                                "type": "string",
                                "maxLength": 640,
                                "description": "The question. Supports `{name}` and spintax. Nothing is asked while it is empty."
                              },
                              "retryText": {
                                "type": "string",
                                "maxLength": 640,
                                "description": "Sent when the answer is not a valid email or phone number. Supports `{name}` and spintax. `text` is sent again when it is empty."
                              },
                              "tag": {
                                "type": "string",
                                "maxLength": 30,
                                "description": "Tag added to the contact after a valid answer, to find the contacts of this automation. No tag when left out or empty."
                              }
                            },
                            "required": [
                              "isActive",
                              "type",
                              "text",
                              "retryText"
                            ]
                          }
                        },
                        "required": [
                          "postback",
                          "additional",
                          "webUrl"
                        ]
                      }
                    },
                    "required": [
                      "keyword"
                    ]
                  }
                }
              },
              "required": [
                "isExactMatch",
                "values"
              ]
            },
            "delay": {
              "type": "object",
              "description": "Waits before answering.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the delay on."
                },
                "value": {
                  "type": "number",
                  "minimum": 0,
                  "maximum": 3600,
                  "description": "How long to wait, in seconds, up to 3600 (60 minutes). Values are rounded up to the next 10 seconds up to 60, and to the next minute above that. The dashboard offers 10 seconds ..."
                },
                "type": {
                  "type": "string",
                  "enum": [
                    "second",
                    "minute"
                  ],
                  "description": "Send `second`. The value is always read as seconds."
                }
              },
              "required": [
                "isActive",
                "value",
                "type"
              ]
            },
            "limit": {
              "type": "object",
              "description": "Answers each person only once in a while: per post for comments, per account for DMs. When left out, the saved setting is kept.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the limit on."
                },
                "value": {
                  "type": "number",
                  "enum": [
                    3600,
                    21600,
                    86400,
                    604800,
                    2592000
                  ],
                  "description": "The period, in seconds, in which the same person is answered at most `count` times: 1 hour, 6 hours, 24 hours, 7 days, or 30 days. It starts at their first answer."
                },
                "count": {
                  "type": "number",
                  "minimum": 1,
                  "maximum": 100,
                  "description": "How many times the same person is answered within `value`, 1 to 100. Default 1. With 3, their 4th comment or message in the period is skipped."
                }
              },
              "required": [
                "isActive",
                "value"
              ]
            },
            "knowledgeIds": {
              "description": "IDs of the knowledge the AI reads when `type` is `ai`, up to 5. When left out, the saved setting is kept.",
              "type": "array",
              "items": {
                "type": "string"
              }
            }
          },
          "required": [
            "isActive",
            "type",
            "text",
            "prompt",
            "keyword",
            "delay"
          ]
        },
        "story": {
          "type": "object",
          "description": "Sends a DM to the people who reply to an Instagram Story.",
          "properties": {
            "isActive": {
              "type": "boolean",
              "description": "Turns the module on. With `false`, the other fields are saved but not used. Runs on Instagram only."
            },
            "type": {
              "type": "string",
              "enum": [
                "ai",
                "text",
                "opening",
                "keyword"
              ],
              "description": "What is sent: `text` sends `text`, `ai` lets the AI write it from `prompt`, `keyword` sends the matching item of `keyword.values`, `opening` sends the button flow in `opening`."
            },
            "text": {
              "type": "string",
              "description": "The DM for `text`. Supports `{name}` and spintax. Send `\"\"` for the other types."
            },
            "prompt": {
              "type": "string",
              "description": "Instructions for `ai`. Send `\"\"` for the other types."
            },
            "opening": {
              "type": "object",
              "description": "The button flow for `opening`, with the same fields as in the Message module. Send it for every `type`.",
              "properties": {
                "postback": {
                  "type": "object",
                  "description": "First Message, sent right after the comment. Its button only asks the person to tap, which lets Repliz send the rest.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "With `false`, the flow starts at `additional`, or at `webUrl` if that is off too."
                    },
                    "text": {
                      "type": "string",
                      "description": "Message text. Supports `{name}` and spintax."
                    },
                    "image": {
                      "type": "string",
                      "description": "Public image URL shown above the text."
                    },
                    "button": {
                      "type": "object",
                      "description": "The one button of this message.",
                      "properties": {
                        "type": {
                          "type": "string",
                          "enum": [
                            "postback",
                            "web_url"
                          ],
                          "description": "Send `postback`."
                        },
                        "title": {
                          "type": "string",
                          "description": "Button label, for example `Send me the link`."
                        },
                        "payload": {
                          "type": "string",
                          "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                        },
                        "url": {
                          "type": "string",
                          "description": "Not used by `postback` buttons. Send `\"\"`."
                        }
                      },
                      "required": [
                        "type",
                        "title"
                      ]
                    }
                  },
                  "required": [
                    "isActive",
                    "text",
                    "button"
                  ]
                },
                "additional": {
                  "type": "object",
                  "description": "Additional Message, sent when the person taps the First Message button. Same fields as `postback`, plus `isPreventBeforeFollow`.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "With `false`, tapping the First Message button sends `webUrl` straight away."
                    },
                    "isPreventBeforeFollow": {
                      "type": "boolean",
                      "description": "Instagram only. With `true`, the person must follow the account before getting `webUrl`. Until then, tapping the button sends this message again."
                    },
                    "text": {
                      "type": "string",
                      "description": "Message text, for example `Follow us first, then tap the button again`. Supports `{name}` and spintax."
                    },
                    "image": {
                      "type": "string",
                      "description": "Public image URL shown above the text."
                    },
                    "button": {
                      "type": "object",
                      "description": "The one button of this message, with the same fields as `opening.postback.button`.",
                      "properties": {
                        "type": {
                          "type": "string",
                          "enum": [
                            "postback",
                            "web_url"
                          ],
                          "description": "Send `postback`."
                        },
                        "title": {
                          "type": "string",
                          "description": "Button label, for example `Send me the link`."
                        },
                        "payload": {
                          "type": "string",
                          "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                        },
                        "url": {
                          "type": "string",
                          "description": "Not used by `postback` buttons. Send `\"\"`."
                        }
                      },
                      "required": [
                        "type",
                        "title"
                      ]
                    }
                  },
                  "required": [
                    "isActive",
                    "isPreventBeforeFollow",
                    "text",
                    "button"
                  ]
                },
                "webUrl": {
                  "type": "object",
                  "description": "Follow-up Message, the last step, with the links you want to give.",
                  "properties": {
                    "type": {
                      "type": "string",
                      "enum": [
                        "button",
                        "element"
                      ],
                      "description": "`button` (default) sends `text`, `image`, and `buttons`. `element` sends a carousel of `elements` instead."
                    },
                    "text": {
                      "type": "string",
                      "description": "Message text, used by `button`. Supports `{name}` and spintax."
                    },
                    "image": {
                      "type": "string",
                      "description": "Public image URL shown with the message, used by `button`."
                    },
                    "buttons": {
                      "description": "Up to 3 link buttons, used by `button`. Send `[]` when `type` is `element`.",
                      "type": "array",
                      "items": {
                        "type": "object",
                        "properties": {
                          "type": {
                            "type": "string",
                            "enum": [
                              "web_url"
                            ],
                            "description": "Always `web_url`."
                          },
                          "title": {
                            "type": "string",
                            "description": "Button label."
                          },
                          "url": {
                            "type": "string",
                            "description": "The link opened when the button is tapped."
                          }
                        },
                        "required": [
                          "title",
                          "url"
                        ]
                      }
                    },
                    "elements": {
                      "description": "1 to 10 carousel cards, required when `type` is `element`.",
                      "type": "array",
                      "items": {
                        "type": "object",
                        "properties": {
                          "title": {
                            "type": "string",
                            "description": "Card title, cut to 80 characters. Supports `{name}` and spintax."
                          },
                          "subtitle": {
                            "type": "string",
                            "description": "Text under the title, cut to 80 characters. Supports `{name}` and spintax."
                          },
                          "image": {
                            "type": "string",
                            "description": "Public URL of the card image."
                          },
                          "url": {
                            "type": "string",
                            "description": "Link opened when the card itself is tapped."
                          },
                          "buttons": {
                            "description": "Up to 3 link buttons on the card. Can be `[]`.",
                            "type": "array",
                            "items": {
                              "type": "object",
                              "properties": {
                                "type": {
                                  "type": "string",
                                  "enum": [
                                    "web_url"
                                  ],
                                  "description": "Always `web_url`."
                                },
                                "title": {
                                  "type": "string",
                                  "description": "Button label."
                                },
                                "url": {
                                  "type": "string",
                                  "description": "The link opened when the button is tapped."
                                }
                              },
                              "required": [
                                "type",
                                "title",
                                "url"
                              ]
                            }
                          }
                        },
                        "required": [
                          "title",
                          "buttons"
                        ]
                      }
                    },
                    "isTrackLink": {
                      "type": "boolean",
                      "description": "Instagram and Facebook only. With `true`, the links in `buttons` and `elements` are sent as `rplz.link` short links, so their clicks show up in the link report. `true` when left..."
                    },
                    "followUp": {
                      "type": "object",
                      "description": "A reminder when no link was tapped, Instagram and Facebook only. When left out, no reminder is sent.",
                      "properties": {
                        "isActive": {
                          "type": "boolean",
                          "description": "Sends one reminder when the person has not tapped any link of this message after `delay`. Needs `isTrackLink`, and a first message with a button when the opening is a DM to a co..."
                        },
                        "delay": {
                          "type": "number",
                          "enum": [
                            600,
                            1800,
                            3600,
                            10800,
                            21600,
                            43200,
                            82800
                          ],
                          "description": "Seconds to wait before the reminder: `600`, `1800`, `3600`, `10800`, `21600`, `43200` or `82800`, within the 24 hours Meta allows after the last message of the person."
                        },
                        "text": {
                          "type": "string",
                          "maxLength": 640,
                          "description": "The reminder, sent with the same links again. Supports `{name}` and spintax."
                        }
                      },
                      "required": [
                        "isActive",
                        "delay",
                        "text"
                      ]
                    }
                  },
                  "required": [
                    "text",
                    "buttons"
                  ]
                },
                "input": {
                  "type": "object",
                  "description": "Asks for an email or phone number before the Follow-up Message, Instagram and Facebook only. Not asked when left out.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Asks for an email or phone number after the person taps a button, before the Follow-up Message. A valid answer is saved to the contact, then the links are sent. After 3 invalid ..."
                    },
                    "type": {
                      "type": "string",
                      "enum": [
                        "email",
                        "phone"
                      ],
                      "description": "`email` or `phone`. On Facebook the question comes with a button that fills in the email or phone number from the profile of the person, when the profile has one. Instagram does..."
                    },
                    "text": {
                      "type": "string",
                      "maxLength": 640,
                      "description": "The question. Supports `{name}` and spintax. Nothing is asked while it is empty."
                    },
                    "retryText": {
                      "type": "string",
                      "maxLength": 640,
                      "description": "Sent when the answer is not a valid email or phone number. Supports `{name}` and spintax. `text` is sent again when it is empty."
                    },
                    "tag": {
                      "type": "string",
                      "maxLength": 30,
                      "description": "Tag added to the contact after a valid answer, to find the contacts of this automation. No tag when left out or empty."
                    }
                  },
                  "required": [
                    "isActive",
                    "type",
                    "text",
                    "retryText"
                  ]
                }
              },
              "required": [
                "postback",
                "additional",
                "webUrl"
              ]
            },
            "keyword": {
              "type": "object",
              "description": "Keyword DMs, used by `keyword`, matched against the text of the story reply. For the other types, send it with `values: []`.",
              "properties": {
                "isExactMatch": {
                  "type": "boolean",
                  "description": "`false`: a keyword matches when the text contains it. `true`: the whole text must equal the keyword. Case-insensitive either way."
                },
                "values": {
                  "description": "Keyword and answer pairs. They are checked in order and the first match is sent.",
                  "type": "array",
                  "items": {
                    "type": "object",
                    "properties": {
                      "id": {
                        "type": "string",
                        "description": "Identifies an opening keyword in its button payloads. Send it back unchanged so buttons already sent keep working; a missing, non-UUID or duplicate id is replaced with a new one..."
                      },
                      "keyword": {
                        "type": "string",
                        "description": "The word or phrase to match. Leave it empty for a fallback that answers every message no other keyword matches, wherever it sits in the list. With more than one empty keyword, t..."
                      },
                      "type": {
                        "type": "string",
                        "enum": [
                          "text",
                          "opening"
                        ],
                        "description": "text: reply with text, opening: reply with an opening message with buttons (Instagram and Facebook only). Text when left out"
                      },
                      "text": {
                        "type": "string",
                        "description": "Reply for this keyword, required unless type is 'opening'"
                      },
                      "opening": {
                        "type": "object",
                        "description": "Opening message for this keyword, for type 'opening'",
                        "properties": {
                          "postback": {
                            "type": "object",
                            "description": "First Message, sent right after the comment. Its button only asks the person to tap, which lets Repliz send the rest.",
                            "properties": {
                              "isActive": {
                                "type": "boolean",
                                "description": "With `false`, the flow starts at `additional`, or at `webUrl` if that is off too."
                              },
                              "text": {
                                "type": "string",
                                "description": "Message text. Supports `{name}` and spintax."
                              },
                              "image": {
                                "type": "string",
                                "description": "Public image URL shown above the text."
                              },
                              "button": {
                                "type": "object",
                                "description": "The one button of this message.",
                                "properties": {
                                  "type": {
                                    "type": "string",
                                    "enum": [
                                      "postback",
                                      "web_url"
                                    ],
                                    "description": "Send `postback`."
                                  },
                                  "title": {
                                    "type": "string",
                                    "description": "Button label, for example `Send me the link`."
                                  },
                                  "payload": {
                                    "type": "string",
                                    "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                                  },
                                  "url": {
                                    "type": "string",
                                    "description": "Not used by `postback` buttons. Send `\"\"`."
                                  }
                                },
                                "required": [
                                  "type",
                                  "title"
                                ]
                              }
                            },
                            "required": [
                              "isActive",
                              "text",
                              "button"
                            ]
                          },
                          "additional": {
                            "type": "object",
                            "description": "Additional Message, sent when the person taps the First Message button. Same fields as `postback`, plus `isPreventBeforeFollow`.",
                            "properties": {
                              "isActive": {
                                "type": "boolean",
                                "description": "With `false`, tapping the First Message button sends `webUrl` straight away."
                              },
                              "isPreventBeforeFollow": {
                                "type": "boolean",
                                "description": "Instagram only. With `true`, the person must follow the account before getting `webUrl`. Until then, tapping the button sends this message again."
                              },
                              "text": {
                                "type": "string",
                                "description": "Message text, for example `Follow us first, then tap the button again`. Supports `{name}` and spintax."
                              },
                              "image": {
                                "type": "string",
                                "description": "Public image URL shown above the text."
                              },
                              "button": {
                                "type": "object",
                                "description": "The one button of this message, with the same fields as `opening.postback.button`.",
                                "properties": {
                                  "type": {
                                    "type": "string",
                                    "enum": [
                                      "postback",
                                      "web_url"
                                    ],
                                    "description": "Send `postback`."
                                  },
                                  "title": {
                                    "type": "string",
                                    "description": "Button label, for example `Send me the link`."
                                  },
                                  "payload": {
                                    "type": "string",
                                    "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                                  },
                                  "url": {
                                    "type": "string",
                                    "description": "Not used by `postback` buttons. Send `\"\"`."
                                  }
                                },
                                "required": [
                                  "type",
                                  "title"
                                ]
                              }
                            },
                            "required": [
                              "isActive",
                              "isPreventBeforeFollow",
                              "text",
                              "button"
                            ]
                          },
                          "webUrl": {
                            "type": "object",
                            "description": "Follow-up Message, the last step, with the links you want to give.",
                            "properties": {
                              "type": {
                                "type": "string",
                                "enum": [
                                  "button",
                                  "element"
                                ],
                                "description": "`button` (default) sends `text`, `image`, and `buttons`. `element` sends a carousel of `elements` instead."
                              },
                              "text": {
                                "type": "string",
                                "description": "Message text, used by `button`. Supports `{name}` and spintax."
                              },
                              "image": {
                                "type": "string",
                                "description": "Public image URL shown with the message, used by `button`."
                              },
                              "buttons": {
                                "description": "Up to 3 link buttons, used by `button`. Send `[]` when `type` is `element`.",
                                "type": "array",
                                "items": {
                                  "type": "object",
                                  "properties": {
                                    "type": {
                                      "type": "string",
                                      "enum": [
                                        "web_url"
                                      ],
                                      "description": "Always `web_url`."
                                    },
                                    "title": {
                                      "type": "string",
                                      "description": "Button label."
                                    },
                                    "url": {
                                      "type": "string",
                                      "description": "The link opened when the button is tapped."
                                    }
                                  },
                                  "required": [
                                    "title",
                                    "url"
                                  ]
                                }
                              },
                              "elements": {
                                "description": "1 to 10 carousel cards, required when `type` is `element`.",
                                "type": "array",
                                "items": {
                                  "type": "object",
                                  "properties": {
                                    "title": {
                                      "type": "string",
                                      "description": "Card title, cut to 80 characters. Supports `{name}` and spintax."
                                    },
                                    "subtitle": {
                                      "type": "string",
                                      "description": "Text under the title, cut to 80 characters. Supports `{name}` and spintax."
                                    },
                                    "image": {
                                      "type": "string",
                                      "description": "Public URL of the card image."
                                    },
                                    "url": {
                                      "type": "string",
                                      "description": "Link opened when the card itself is tapped."
                                    },
                                    "buttons": {
                                      "description": "Up to 3 link buttons on the card. Can be `[]`.",
                                      "type": "array",
                                      "items": {
                                        "type": "object",
                                        "properties": {
                                          "type": {
                                            "type": "string",
                                            "enum": [
                                              "web_url"
                                            ],
                                            "description": "Always `web_url`."
                                          },
                                          "title": {
                                            "type": "string",
                                            "description": "Button label."
                                          },
                                          "url": {
                                            "type": "string",
                                            "description": "The link opened when the button is tapped."
                                          }
                                        },
                                        "required": [
                                          "type",
                                          "title",
                                          "url"
                                        ]
                                      }
                                    }
                                  },
                                  "required": [
                                    "title",
                                    "buttons"
                                  ]
                                }
                              },
                              "isTrackLink": {
                                "type": "boolean",
                                "description": "Instagram and Facebook only. With `true`, the links in `buttons` and `elements` are sent as `rplz.link` short links, so their clicks show up in the link report. `true` when left..."
                              },
                              "followUp": {
                                "type": "object",
                                "description": "A reminder when no link was tapped, Instagram and Facebook only. When left out, no reminder is sent.",
                                "properties": {
                                  "isActive": {
                                    "type": "boolean",
                                    "description": "Sends one reminder when the person has not tapped any link of this message after `delay`. Needs `isTrackLink`, and a first message with a button when the opening is a DM to a co..."
                                  },
                                  "delay": {
                                    "type": "number",
                                    "enum": [
                                      600,
                                      1800,
                                      3600,
                                      10800,
                                      21600,
                                      43200,
                                      82800
                                    ],
                                    "description": "Seconds to wait before the reminder: `600`, `1800`, `3600`, `10800`, `21600`, `43200` or `82800`, within the 24 hours Meta allows after the last message of the person."
                                  },
                                  "text": {
                                    "type": "string",
                                    "maxLength": 640,
                                    "description": "The reminder, sent with the same links again. Supports `{name}` and spintax."
                                  }
                                },
                                "required": [
                                  "isActive",
                                  "delay",
                                  "text"
                                ]
                              }
                            },
                            "required": [
                              "text",
                              "buttons"
                            ]
                          },
                          "input": {
                            "type": "object",
                            "description": "Asks for an email or phone number before the Follow-up Message, Instagram and Facebook only. Not asked when left out.",
                            "properties": {
                              "isActive": {
                                "type": "boolean",
                                "description": "Asks for an email or phone number after the person taps a button, before the Follow-up Message. A valid answer is saved to the contact, then the links are sent. After 3 invalid ..."
                              },
                              "type": {
                                "type": "string",
                                "enum": [
                                  "email",
                                  "phone"
                                ],
                                "description": "`email` or `phone`. On Facebook the question comes with a button that fills in the email or phone number from the profile of the person, when the profile has one. Instagram does..."
                              },
                              "text": {
                                "type": "string",
                                "maxLength": 640,
                                "description": "The question. Supports `{name}` and spintax. Nothing is asked while it is empty."
                              },
                              "retryText": {
                                "type": "string",
                                "maxLength": 640,
                                "description": "Sent when the answer is not a valid email or phone number. Supports `{name}` and spintax. `text` is sent again when it is empty."
                              },
                              "tag": {
                                "type": "string",
                                "maxLength": 30,
                                "description": "Tag added to the contact after a valid answer, to find the contacts of this automation. No tag when left out or empty."
                              }
                            },
                            "required": [
                              "isActive",
                              "type",
                              "text",
                              "retryText"
                            ]
                          }
                        },
                        "required": [
                          "postback",
                          "additional",
                          "webUrl"
                        ]
                      }
                    },
                    "required": [
                      "keyword"
                    ]
                  }
                }
              },
              "required": [
                "isExactMatch",
                "values"
              ]
            },
            "condition": {
              "type": "object",
              "description": "DM only story replies with one of these keywords. Ignored when `type` is `keyword`.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the condition on. With `false`, every comment that passes `exception` gets a reply."
                },
                "isExactMatch": {
                  "type": "boolean",
                  "description": "`false`: the text must contain a keyword. `true`: it must equal one."
                },
                "keywords": {
                  "description": "Keywords the text needs to get an answer.",
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                }
              },
              "required": [
                "isActive",
                "isExactMatch",
                "keywords"
              ]
            },
            "delay": {
              "type": "object",
              "description": "Waits before sending.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the delay on."
                },
                "value": {
                  "type": "number",
                  "minimum": 0,
                  "maximum": 3600,
                  "description": "How long to wait, in seconds, up to 3600 (60 minutes). Values are rounded up to the next 10 seconds up to 60, and to the next minute above that. The dashboard offers 10 seconds ..."
                },
                "type": {
                  "type": "string",
                  "enum": [
                    "second",
                    "minute"
                  ],
                  "description": "Send `second`. The value is always read as seconds."
                }
              },
              "required": [
                "isActive",
                "value",
                "type"
              ]
            },
            "limit": {
              "type": "object",
              "description": "Answers each person only once in a while: per post for comments, per account for DMs. When left out, the saved setting is kept.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the limit on."
                },
                "value": {
                  "type": "number",
                  "enum": [
                    3600,
                    21600,
                    86400,
                    604800,
                    2592000
                  ],
                  "description": "The period, in seconds, in which the same person is answered at most `count` times: 1 hour, 6 hours, 24 hours, 7 days, or 30 days. It starts at their first answer."
                },
                "count": {
                  "type": "number",
                  "minimum": 1,
                  "maximum": 100,
                  "description": "How many times the same person is answered within `value`, 1 to 100. Default 1. With 3, their 4th comment or message in the period is skipped."
                }
              },
              "required": [
                "isActive",
                "value"
              ]
            },
            "knowledgeIds": {
              "description": "IDs of the knowledge the AI reads when `type` is `ai`, up to 5. When left out, the saved setting is kept.",
              "type": "array",
              "items": {
                "type": "string"
              }
            },
            "react": {
              "type": "object",
              "description": "Instagram only. Reacts to every story reply this action handles, together with the answer (after `delay`), also when `limit` skips the answer. When left out, the saved setting i...",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Reacts to the message of the person with `emoji`."
                },
                "emoji": {
                  "type": "string",
                  "enum": [
                    "❤️",
                    "🔥",
                    "😍",
                    "😂",
                    "👍",
                    "🙏"
                  ],
                  "description": "The reaction: ❤️, 🔥, 😍, 😂, 👍 or 🙏."
                }
              },
              "required": [
                "isActive",
                "emoji"
              ]
            }
          },
          "required": [
            "isActive",
            "type",
            "text",
            "prompt",
            "opening",
            "keyword",
            "condition",
            "delay"
          ]
        },
        "storyMention": {
          "type": "object",
          "description": "Sends a DM to the people who mention the account in their Instagram Story. When left out, the saved setting is kept.",
          "properties": {
            "isActive": {
              "type": "boolean",
              "description": "Turns the module on. With `false`, the other fields are saved but not used. Runs on Instagram only."
            },
            "type": {
              "type": "string",
              "enum": [
                "ai",
                "text",
                "opening"
              ],
              "description": "What is sent: `text` sends `text`, `ai` lets the AI write it from `prompt`, `opening` sends the button flow in `opening`. A mention has no text, so there is no `keyword` type."
            },
            "text": {
              "type": "string",
              "description": "The DM for `text`. Supports `{name}` and spintax. Send `\"\"` for the other types."
            },
            "prompt": {
              "type": "string",
              "description": "Instructions for `ai`. The AI only knows the name of the person who mentioned the account. Send `\"\"` for the other types."
            },
            "opening": {
              "type": "object",
              "description": "The button flow for `opening`, with the same fields as in the Message module. Send it for every `type`.",
              "properties": {
                "postback": {
                  "type": "object",
                  "description": "First Message, sent right after the comment. Its button only asks the person to tap, which lets Repliz send the rest.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "With `false`, the flow starts at `additional`, or at `webUrl` if that is off too."
                    },
                    "text": {
                      "type": "string",
                      "description": "Message text. Supports `{name}` and spintax."
                    },
                    "image": {
                      "type": "string",
                      "description": "Public image URL shown above the text."
                    },
                    "button": {
                      "type": "object",
                      "description": "The one button of this message.",
                      "properties": {
                        "type": {
                          "type": "string",
                          "enum": [
                            "postback",
                            "web_url"
                          ],
                          "description": "Send `postback`."
                        },
                        "title": {
                          "type": "string",
                          "description": "Button label, for example `Send me the link`."
                        },
                        "payload": {
                          "type": "string",
                          "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                        },
                        "url": {
                          "type": "string",
                          "description": "Not used by `postback` buttons. Send `\"\"`."
                        }
                      },
                      "required": [
                        "type",
                        "title"
                      ]
                    }
                  },
                  "required": [
                    "isActive",
                    "text",
                    "button"
                  ]
                },
                "additional": {
                  "type": "object",
                  "description": "Additional Message, sent when the person taps the First Message button. Same fields as `postback`, plus `isPreventBeforeFollow`.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "With `false`, tapping the First Message button sends `webUrl` straight away."
                    },
                    "isPreventBeforeFollow": {
                      "type": "boolean",
                      "description": "Instagram only. With `true`, the person must follow the account before getting `webUrl`. Until then, tapping the button sends this message again."
                    },
                    "text": {
                      "type": "string",
                      "description": "Message text, for example `Follow us first, then tap the button again`. Supports `{name}` and spintax."
                    },
                    "image": {
                      "type": "string",
                      "description": "Public image URL shown above the text."
                    },
                    "button": {
                      "type": "object",
                      "description": "The one button of this message, with the same fields as `opening.postback.button`.",
                      "properties": {
                        "type": {
                          "type": "string",
                          "enum": [
                            "postback",
                            "web_url"
                          ],
                          "description": "Send `postback`."
                        },
                        "title": {
                          "type": "string",
                          "description": "Button label, for example `Send me the link`."
                        },
                        "payload": {
                          "type": "string",
                          "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                        },
                        "url": {
                          "type": "string",
                          "description": "Not used by `postback` buttons. Send `\"\"`."
                        }
                      },
                      "required": [
                        "type",
                        "title"
                      ]
                    }
                  },
                  "required": [
                    "isActive",
                    "isPreventBeforeFollow",
                    "text",
                    "button"
                  ]
                },
                "webUrl": {
                  "type": "object",
                  "description": "Follow-up Message, the last step, with the links you want to give.",
                  "properties": {
                    "type": {
                      "type": "string",
                      "enum": [
                        "button",
                        "element"
                      ],
                      "description": "`button` (default) sends `text`, `image`, and `buttons`. `element` sends a carousel of `elements` instead."
                    },
                    "text": {
                      "type": "string",
                      "description": "Message text, used by `button`. Supports `{name}` and spintax."
                    },
                    "image": {
                      "type": "string",
                      "description": "Public image URL shown with the message, used by `button`."
                    },
                    "buttons": {
                      "description": "Up to 3 link buttons, used by `button`. Send `[]` when `type` is `element`.",
                      "type": "array",
                      "items": {
                        "type": "object",
                        "properties": {
                          "type": {
                            "type": "string",
                            "enum": [
                              "web_url"
                            ],
                            "description": "Always `web_url`."
                          },
                          "title": {
                            "type": "string",
                            "description": "Button label."
                          },
                          "url": {
                            "type": "string",
                            "description": "The link opened when the button is tapped."
                          }
                        },
                        "required": [
                          "title",
                          "url"
                        ]
                      }
                    },
                    "elements": {
                      "description": "1 to 10 carousel cards, required when `type` is `element`.",
                      "type": "array",
                      "items": {
                        "type": "object",
                        "properties": {
                          "title": {
                            "type": "string",
                            "description": "Card title, cut to 80 characters. Supports `{name}` and spintax."
                          },
                          "subtitle": {
                            "type": "string",
                            "description": "Text under the title, cut to 80 characters. Supports `{name}` and spintax."
                          },
                          "image": {
                            "type": "string",
                            "description": "Public URL of the card image."
                          },
                          "url": {
                            "type": "string",
                            "description": "Link opened when the card itself is tapped."
                          },
                          "buttons": {
                            "description": "Up to 3 link buttons on the card. Can be `[]`.",
                            "type": "array",
                            "items": {
                              "type": "object",
                              "properties": {
                                "type": {
                                  "type": "string",
                                  "enum": [
                                    "web_url"
                                  ],
                                  "description": "Always `web_url`."
                                },
                                "title": {
                                  "type": "string",
                                  "description": "Button label."
                                },
                                "url": {
                                  "type": "string",
                                  "description": "The link opened when the button is tapped."
                                }
                              },
                              "required": [
                                "type",
                                "title",
                                "url"
                              ]
                            }
                          }
                        },
                        "required": [
                          "title",
                          "buttons"
                        ]
                      }
                    },
                    "isTrackLink": {
                      "type": "boolean",
                      "description": "Instagram and Facebook only. With `true`, the links in `buttons` and `elements` are sent as `rplz.link` short links, so their clicks show up in the link report. `true` when left..."
                    },
                    "followUp": {
                      "type": "object",
                      "description": "A reminder when no link was tapped, Instagram and Facebook only. When left out, no reminder is sent.",
                      "properties": {
                        "isActive": {
                          "type": "boolean",
                          "description": "Sends one reminder when the person has not tapped any link of this message after `delay`. Needs `isTrackLink`, and a first message with a button when the opening is a DM to a co..."
                        },
                        "delay": {
                          "type": "number",
                          "enum": [
                            600,
                            1800,
                            3600,
                            10800,
                            21600,
                            43200,
                            82800
                          ],
                          "description": "Seconds to wait before the reminder: `600`, `1800`, `3600`, `10800`, `21600`, `43200` or `82800`, within the 24 hours Meta allows after the last message of the person."
                        },
                        "text": {
                          "type": "string",
                          "maxLength": 640,
                          "description": "The reminder, sent with the same links again. Supports `{name}` and spintax."
                        }
                      },
                      "required": [
                        "isActive",
                        "delay",
                        "text"
                      ]
                    }
                  },
                  "required": [
                    "text",
                    "buttons"
                  ]
                },
                "input": {
                  "type": "object",
                  "description": "Asks for an email or phone number before the Follow-up Message, Instagram and Facebook only. Not asked when left out.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Asks for an email or phone number after the person taps a button, before the Follow-up Message. A valid answer is saved to the contact, then the links are sent. After 3 invalid ..."
                    },
                    "type": {
                      "type": "string",
                      "enum": [
                        "email",
                        "phone"
                      ],
                      "description": "`email` or `phone`. On Facebook the question comes with a button that fills in the email or phone number from the profile of the person, when the profile has one. Instagram does..."
                    },
                    "text": {
                      "type": "string",
                      "maxLength": 640,
                      "description": "The question. Supports `{name}` and spintax. Nothing is asked while it is empty."
                    },
                    "retryText": {
                      "type": "string",
                      "maxLength": 640,
                      "description": "Sent when the answer is not a valid email or phone number. Supports `{name}` and spintax. `text` is sent again when it is empty."
                    },
                    "tag": {
                      "type": "string",
                      "maxLength": 30,
                      "description": "Tag added to the contact after a valid answer, to find the contacts of this automation. No tag when left out or empty."
                    }
                  },
                  "required": [
                    "isActive",
                    "type",
                    "text",
                    "retryText"
                  ]
                }
              },
              "required": [
                "postback",
                "additional",
                "webUrl"
              ]
            },
            "delay": {
              "type": "object",
              "description": "Waits before sending.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the delay on."
                },
                "value": {
                  "type": "number",
                  "minimum": 0,
                  "maximum": 3600,
                  "description": "How long to wait, in seconds, up to 3600 (60 minutes). Values are rounded up to the next 10 seconds up to 60, and to the next minute above that. The dashboard offers 10 seconds ..."
                },
                "type": {
                  "type": "string",
                  "enum": [
                    "second",
                    "minute"
                  ],
                  "description": "Send `second`. The value is always read as seconds."
                }
              },
              "required": [
                "isActive",
                "value",
                "type"
              ]
            },
            "limit": {
              "type": "object",
              "description": "Answers each person only once in a while: per post for comments, per account for DMs. When left out, the saved setting is kept.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the limit on."
                },
                "value": {
                  "type": "number",
                  "enum": [
                    3600,
                    21600,
                    86400,
                    604800,
                    2592000
                  ],
                  "description": "The period, in seconds, in which the same person is answered at most `count` times: 1 hour, 6 hours, 24 hours, 7 days, or 30 days. It starts at their first answer."
                },
                "count": {
                  "type": "number",
                  "minimum": 1,
                  "maximum": 100,
                  "description": "How many times the same person is answered within `value`, 1 to 100. Default 1. With 3, their 4th comment or message in the period is skipped."
                }
              },
              "required": [
                "isActive",
                "value"
              ]
            },
            "knowledgeIds": {
              "description": "IDs of the knowledge the AI reads when `type` is `ai`, up to 5. When left out, the saved setting is kept.",
              "type": "array",
              "items": {
                "type": "string"
              }
            },
            "react": {
              "type": "object",
              "description": "Instagram only. Reacts to every story mention this action handles, together with the answer (after `delay`), also when `limit` skips the answer. When left out, the saved setting...",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Reacts to the message of the person with `emoji`."
                },
                "emoji": {
                  "type": "string",
                  "enum": [
                    "❤️",
                    "🔥",
                    "😍",
                    "😂",
                    "👍",
                    "🙏"
                  ],
                  "description": "The reaction: ❤️, 🔥, 😍, 😂, 👍 or 🙏."
                }
              },
              "required": [
                "isActive",
                "emoji"
              ]
            }
          },
          "required": [
            "isActive",
            "type",
            "text",
            "prompt",
            "opening",
            "delay"
          ]
        },
        "mention": {
          "type": "object",
          "description": "Threads only. Replies under the posts that mention the account, with the same fields as `reply`. `limit` counts per person for the whole account. When left out, the saved settin...",
          "properties": {
            "isActive": {
              "type": "boolean",
              "description": "Turns the module on. With `false`, the other fields are saved but not used."
            },
            "type": {
              "type": "string",
              "enum": [
                "ai",
                "text",
                "keyword"
              ],
              "description": "Where the reply comes from: `text` always sends `text`, `keyword` sends the matching item of `keyword.values`, `ai` lets the AI write it from `prompt`."
            },
            "text": {
              "type": "string",
              "description": "The reply for `text`. Supports `{name}` for the commenter name and spintax such as `{Hi|Hello}`. Send `\"\"` for the other types."
            },
            "image": {
              "type": "object",
              "description": "An image posted with every reply, whatever the `type`. Sent on Facebook, Threads, TikTok, and LinkedIn, and ignored on Instagram and YouTube.",
              "properties": {
                "url": {
                  "type": "string",
                  "description": "Public URL of the image. The platform downloads it from here."
                },
                "thumbnail": {
                  "type": "string",
                  "description": "Smaller preview shown in Repliz. It is not sent to the platform or the recipient."
                },
                "mimetype": {
                  "type": "string",
                  "description": "MIME type of the image, like `image/jpeg` or `image/png`."
                }
              },
              "required": [
                "url",
                "mimetype"
              ]
            },
            "prompt": {
              "type": "string",
              "description": "Instructions for `ai`: tone, language, and what the reply should say. Send `\"\"` for the other types."
            },
            "isIncludeContentContext": {
              "type": "boolean",
              "description": "Used by `ai`. With `true`, the AI also reads the post title, type, caption, and media, so it can answer questions about the post itself."
            },
            "isIncludeLiveComment": {
              "type": "boolean",
              "description": "Instagram only. Also reply to comments on an Instagram Live while it is on air. Off when left out."
            },
            "keyword": {
              "type": "object",
              "description": "Keyword replies, used by `keyword`. For the other types, send it with `values: []`.",
              "properties": {
                "isExactMatch": {
                  "type": "boolean",
                  "description": "`false`: a keyword matches when the comment contains it. `true`: the whole comment must equal the keyword. Case-insensitive either way."
                },
                "values": {
                  "description": "Keyword and reply pairs. They are checked in order and the first match is sent. A comment that matches none gets the item with an empty keyword, or no reply when there is none.",
                  "type": "array",
                  "items": {
                    "type": "object",
                    "properties": {
                      "keyword": {
                        "type": "string",
                        "description": "The word or phrase to match. Leave it empty for the default reply to comments no other keyword matches, wherever it sits in the list. With more than one empty keyword, the first..."
                      },
                      "text": {
                        "type": "string",
                        "description": "The reply for this keyword. Supports `{name}` and spintax."
                      }
                    },
                    "required": [
                      "keyword",
                      "text"
                    ]
                  }
                }
              },
              "required": [
                "isExactMatch",
                "values"
              ]
            },
            "exception": {
              "type": "object",
              "description": "Comments that never get a reply. Checked first, for every `type`. Off when left out.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the exception list on."
                },
                "isExactMatch": {
                  "type": "boolean",
                  "description": "`false`: skip comments that contain a keyword. `true`: skip only comments equal to a keyword."
                },
                "keywords": {
                  "description": "Keywords that block the reply, for example `[\"admin\", \"giveaway\"]`.",
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                }
              },
              "required": [
                "isActive",
                "isExactMatch",
                "keywords"
              ]
            },
            "condition": {
              "type": "object",
              "description": "Reply only to comments with one of these keywords. Ignored when `type` is `keyword`, because `keyword.values` already decides.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the condition on. With `false`, every comment that passes `exception` gets a reply."
                },
                "isExactMatch": {
                  "type": "boolean",
                  "description": "`false`: the text must contain a keyword. `true`: it must equal one."
                },
                "keywords": {
                  "description": "Keywords the text needs to get an answer.",
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                }
              },
              "required": [
                "isActive",
                "isExactMatch",
                "keywords"
              ]
            },
            "delay": {
              "type": "object",
              "description": "Waits before replying, so replies do not arrive the same second as the comment.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the delay on."
                },
                "value": {
                  "type": "number",
                  "minimum": 0,
                  "maximum": 3600,
                  "description": "How long to wait, in seconds, up to 3600 (60 minutes). Values are rounded up to the next 10 seconds up to 60, and to the next minute above that. The dashboard offers 10 seconds ..."
                },
                "type": {
                  "type": "string",
                  "enum": [
                    "second",
                    "minute"
                  ],
                  "description": "Send `second`. The value is always read as seconds."
                }
              },
              "required": [
                "isActive",
                "value",
                "type"
              ]
            },
            "limit": {
              "type": "object",
              "description": "Answers each person only once in a while: per post for comments, per account for DMs. When left out, the saved setting is kept.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the limit on."
                },
                "value": {
                  "type": "number",
                  "enum": [
                    3600,
                    21600,
                    86400,
                    604800,
                    2592000
                  ],
                  "description": "The period, in seconds, in which the same person is answered at most `count` times: 1 hour, 6 hours, 24 hours, 7 days, or 30 days. It starts at their first answer."
                },
                "count": {
                  "type": "number",
                  "minimum": 1,
                  "maximum": 100,
                  "description": "How many times the same person is answered within `value`, 1 to 100. Default 1. With 3, their 4th comment or message in the period is skipped."
                }
              },
              "required": [
                "isActive",
                "value"
              ]
            },
            "knowledgeIds": {
              "description": "IDs of the knowledge the AI reads when `type` is `ai`, up to 5. When left out, the saved setting is kept.",
              "type": "array",
              "items": {
                "type": "string"
              }
            }
          },
          "required": [
            "isActive",
            "type",
            "text",
            "prompt",
            "isIncludeContentContext",
            "keyword",
            "condition",
            "delay"
          ]
        },
        "pause": {
          "type": "object",
          "description": "Pauses the DM automation of a chat when the account replies by hand. When left out, the saved setting is kept.",
          "properties": {
            "isActive": {
              "type": "boolean",
              "description": "Pauses the DM automation of a chat when the account replies to it by hand."
            },
            "value": {
              "type": "number",
              "enum": [
                0,
                1800,
                3600,
                21600,
                86400
              ],
              "description": "How long the chat stays paused, in seconds. `0` keeps it paused until it is resumed."
            }
          },
          "required": [
            "isActive",
            "value"
          ]
        },
        "starter": {
          "type": "object",
          "description": "DM Starters: up to 4 questions shown in an empty chat (ice breakers) and chat links with a `ref`, each with its own answer. Instagram and Facebook only. When left out, the saved...",
          "properties": {
            "isActive": {
              "type": "boolean",
              "description": "Turns the module on. With `false`, the questions are removed from the chat and links are not answered. Runs on Instagram and Facebook only."
            },
            "questions": {
              "description": "Up to 4 questions shown in an empty chat with the account (ice breakers). They replace the questions set in the Instagram or Facebook app.",
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "id": {
                    "type": "string",
                    "description": "Identifies the question in its payloads. Send it back unchanged so questions and buttons already shown keep working; a missing, non-UUID or duplicate id is replaced with a new o..."
                  },
                  "question": {
                    "type": "string",
                    "maxLength": 80,
                    "description": "The question shown in an empty chat. Tapping it sends the question as the person."
                  },
                  "type": {
                    "type": "string",
                    "enum": [
                      "text",
                      "opening"
                    ],
                    "description": "`text`: answer with `text`. `opening`: answer with the button flow in `opening`. Text when left out."
                  },
                  "text": {
                    "type": "string",
                    "description": "The answer, required unless type is 'opening'. Supports `{name}` and spintax."
                  },
                  "opening": {
                    "type": "object",
                    "description": "The answer for type 'opening'.",
                    "properties": {
                      "postback": {
                        "type": "object",
                        "description": "First Message, sent right after the comment. Its button only asks the person to tap, which lets Repliz send the rest.",
                        "properties": {
                          "isActive": {
                            "type": "boolean",
                            "description": "With `false`, the flow starts at `additional`, or at `webUrl` if that is off too."
                          },
                          "text": {
                            "type": "string",
                            "description": "Message text. Supports `{name}` and spintax."
                          },
                          "image": {
                            "type": "string",
                            "description": "Public image URL shown above the text."
                          },
                          "button": {
                            "type": "object",
                            "description": "The one button of this message.",
                            "properties": {
                              "type": {
                                "type": "string",
                                "enum": [
                                  "postback",
                                  "web_url"
                                ],
                                "description": "Send `postback`."
                              },
                              "title": {
                                "type": "string",
                                "description": "Button label, for example `Send me the link`."
                              },
                              "payload": {
                                "type": "string",
                                "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                              },
                              "url": {
                                "type": "string",
                                "description": "Not used by `postback` buttons. Send `\"\"`."
                              }
                            },
                            "required": [
                              "type",
                              "title"
                            ]
                          }
                        },
                        "required": [
                          "isActive",
                          "text",
                          "button"
                        ]
                      },
                      "additional": {
                        "type": "object",
                        "description": "Additional Message, sent when the person taps the First Message button. Same fields as `postback`, plus `isPreventBeforeFollow`.",
                        "properties": {
                          "isActive": {
                            "type": "boolean",
                            "description": "With `false`, tapping the First Message button sends `webUrl` straight away."
                          },
                          "isPreventBeforeFollow": {
                            "type": "boolean",
                            "description": "Instagram only. With `true`, the person must follow the account before getting `webUrl`. Until then, tapping the button sends this message again."
                          },
                          "text": {
                            "type": "string",
                            "description": "Message text, for example `Follow us first, then tap the button again`. Supports `{name}` and spintax."
                          },
                          "image": {
                            "type": "string",
                            "description": "Public image URL shown above the text."
                          },
                          "button": {
                            "type": "object",
                            "description": "The one button of this message, with the same fields as `opening.postback.button`.",
                            "properties": {
                              "type": {
                                "type": "string",
                                "enum": [
                                  "postback",
                                  "web_url"
                                ],
                                "description": "Send `postback`."
                              },
                              "title": {
                                "type": "string",
                                "description": "Button label, for example `Send me the link`."
                              },
                              "payload": {
                                "type": "string",
                                "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                              },
                              "url": {
                                "type": "string",
                                "description": "Not used by `postback` buttons. Send `\"\"`."
                              }
                            },
                            "required": [
                              "type",
                              "title"
                            ]
                          }
                        },
                        "required": [
                          "isActive",
                          "isPreventBeforeFollow",
                          "text",
                          "button"
                        ]
                      },
                      "webUrl": {
                        "type": "object",
                        "description": "Follow-up Message, the last step, with the links you want to give.",
                        "properties": {
                          "type": {
                            "type": "string",
                            "enum": [
                              "button",
                              "element"
                            ],
                            "description": "`button` (default) sends `text`, `image`, and `buttons`. `element` sends a carousel of `elements` instead."
                          },
                          "text": {
                            "type": "string",
                            "description": "Message text, used by `button`. Supports `{name}` and spintax."
                          },
                          "image": {
                            "type": "string",
                            "description": "Public image URL shown with the message, used by `button`."
                          },
                          "buttons": {
                            "description": "Up to 3 link buttons, used by `button`. Send `[]` when `type` is `element`.",
                            "type": "array",
                            "items": {
                              "type": "object",
                              "properties": {
                                "type": {
                                  "type": "string",
                                  "enum": [
                                    "web_url"
                                  ],
                                  "description": "Always `web_url`."
                                },
                                "title": {
                                  "type": "string",
                                  "description": "Button label."
                                },
                                "url": {
                                  "type": "string",
                                  "description": "The link opened when the button is tapped."
                                }
                              },
                              "required": [
                                "title",
                                "url"
                              ]
                            }
                          },
                          "elements": {
                            "description": "1 to 10 carousel cards, required when `type` is `element`.",
                            "type": "array",
                            "items": {
                              "type": "object",
                              "properties": {
                                "title": {
                                  "type": "string",
                                  "description": "Card title, cut to 80 characters. Supports `{name}` and spintax."
                                },
                                "subtitle": {
                                  "type": "string",
                                  "description": "Text under the title, cut to 80 characters. Supports `{name}` and spintax."
                                },
                                "image": {
                                  "type": "string",
                                  "description": "Public URL of the card image."
                                },
                                "url": {
                                  "type": "string",
                                  "description": "Link opened when the card itself is tapped."
                                },
                                "buttons": {
                                  "description": "Up to 3 link buttons on the card. Can be `[]`.",
                                  "type": "array",
                                  "items": {
                                    "type": "object",
                                    "properties": {
                                      "type": {
                                        "type": "string",
                                        "enum": [
                                          "web_url"
                                        ],
                                        "description": "Always `web_url`."
                                      },
                                      "title": {
                                        "type": "string",
                                        "description": "Button label."
                                      },
                                      "url": {
                                        "type": "string",
                                        "description": "The link opened when the button is tapped."
                                      }
                                    },
                                    "required": [
                                      "type",
                                      "title",
                                      "url"
                                    ]
                                  }
                                }
                              },
                              "required": [
                                "title",
                                "buttons"
                              ]
                            }
                          },
                          "isTrackLink": {
                            "type": "boolean",
                            "description": "Instagram and Facebook only. With `true`, the links in `buttons` and `elements` are sent as `rplz.link` short links, so their clicks show up in the link report. `true` when left..."
                          },
                          "followUp": {
                            "type": "object",
                            "description": "A reminder when no link was tapped, Instagram and Facebook only. When left out, no reminder is sent.",
                            "properties": {
                              "isActive": {
                                "type": "boolean",
                                "description": "Sends one reminder when the person has not tapped any link of this message after `delay`. Needs `isTrackLink`, and a first message with a button when the opening is a DM to a co..."
                              },
                              "delay": {
                                "type": "number",
                                "enum": [
                                  600,
                                  1800,
                                  3600,
                                  10800,
                                  21600,
                                  43200,
                                  82800
                                ],
                                "description": "Seconds to wait before the reminder: `600`, `1800`, `3600`, `10800`, `21600`, `43200` or `82800`, within the 24 hours Meta allows after the last message of the person."
                              },
                              "text": {
                                "type": "string",
                                "maxLength": 640,
                                "description": "The reminder, sent with the same links again. Supports `{name}` and spintax."
                              }
                            },
                            "required": [
                              "isActive",
                              "delay",
                              "text"
                            ]
                          }
                        },
                        "required": [
                          "text",
                          "buttons"
                        ]
                      },
                      "input": {
                        "type": "object",
                        "description": "Asks for an email or phone number before the Follow-up Message, Instagram and Facebook only. Not asked when left out.",
                        "properties": {
                          "isActive": {
                            "type": "boolean",
                            "description": "Asks for an email or phone number after the person taps a button, before the Follow-up Message. A valid answer is saved to the contact, then the links are sent. After 3 invalid ..."
                          },
                          "type": {
                            "type": "string",
                            "enum": [
                              "email",
                              "phone"
                            ],
                            "description": "`email` or `phone`. On Facebook the question comes with a button that fills in the email or phone number from the profile of the person, when the profile has one. Instagram does..."
                          },
                          "text": {
                            "type": "string",
                            "maxLength": 640,
                            "description": "The question. Supports `{name}` and spintax. Nothing is asked while it is empty."
                          },
                          "retryText": {
                            "type": "string",
                            "maxLength": 640,
                            "description": "Sent when the answer is not a valid email or phone number. Supports `{name}` and spintax. `text` is sent again when it is empty."
                          },
                          "tag": {
                            "type": "string",
                            "maxLength": 30,
                            "description": "Tag added to the contact after a valid answer, to find the contacts of this automation. No tag when left out or empty."
                          }
                        },
                        "required": [
                          "isActive",
                          "type",
                          "text",
                          "retryText"
                        ]
                      }
                    },
                    "required": [
                      "postback",
                      "additional",
                      "webUrl"
                    ]
                  }
                },
                "required": [
                  "question"
                ]
              }
            },
            "links": {
              "description": "Chat links with a `ref`, answered when someone opens the chat through them. A new chat through a link needs at least one question.",
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "id": {
                    "type": "string",
                    "description": "Identifies the link in its payloads. Send it back unchanged so buttons already sent keep working; a missing, non-UUID or duplicate id is replaced with a new one on save."
                  },
                  "ref": {
                    "type": "string",
                    "maxLength": 50,
                    "description": "The `ref` of the link, like `promo` in `ig.me/m/username?ref=promo`. Letters, numbers, `-`, `_` and `=`, unique per account, case-insensitive."
                  },
                  "type": {
                    "type": "string",
                    "enum": [
                      "text",
                      "opening"
                    ],
                    "description": "`text`: answer with `text`. `opening`: answer with the button flow in `opening`. Text when left out."
                  },
                  "text": {
                    "type": "string",
                    "description": "The answer, required unless type is 'opening'. Supports `{name}` and spintax."
                  },
                  "opening": {
                    "type": "object",
                    "description": "The answer for type 'opening'.",
                    "properties": {
                      "postback": {
                        "type": "object",
                        "description": "First Message, sent right after the comment. Its button only asks the person to tap, which lets Repliz send the rest.",
                        "properties": {
                          "isActive": {
                            "type": "boolean",
                            "description": "With `false`, the flow starts at `additional`, or at `webUrl` if that is off too."
                          },
                          "text": {
                            "type": "string",
                            "description": "Message text. Supports `{name}` and spintax."
                          },
                          "image": {
                            "type": "string",
                            "description": "Public image URL shown above the text."
                          },
                          "button": {
                            "type": "object",
                            "description": "The one button of this message.",
                            "properties": {
                              "type": {
                                "type": "string",
                                "enum": [
                                  "postback",
                                  "web_url"
                                ],
                                "description": "Send `postback`."
                              },
                              "title": {
                                "type": "string",
                                "description": "Button label, for example `Send me the link`."
                              },
                              "payload": {
                                "type": "string",
                                "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                              },
                              "url": {
                                "type": "string",
                                "description": "Not used by `postback` buttons. Send `\"\"`."
                              }
                            },
                            "required": [
                              "type",
                              "title"
                            ]
                          }
                        },
                        "required": [
                          "isActive",
                          "text",
                          "button"
                        ]
                      },
                      "additional": {
                        "type": "object",
                        "description": "Additional Message, sent when the person taps the First Message button. Same fields as `postback`, plus `isPreventBeforeFollow`.",
                        "properties": {
                          "isActive": {
                            "type": "boolean",
                            "description": "With `false`, tapping the First Message button sends `webUrl` straight away."
                          },
                          "isPreventBeforeFollow": {
                            "type": "boolean",
                            "description": "Instagram only. With `true`, the person must follow the account before getting `webUrl`. Until then, tapping the button sends this message again."
                          },
                          "text": {
                            "type": "string",
                            "description": "Message text, for example `Follow us first, then tap the button again`. Supports `{name}` and spintax."
                          },
                          "image": {
                            "type": "string",
                            "description": "Public image URL shown above the text."
                          },
                          "button": {
                            "type": "object",
                            "description": "The one button of this message, with the same fields as `opening.postback.button`.",
                            "properties": {
                              "type": {
                                "type": "string",
                                "enum": [
                                  "postback",
                                  "web_url"
                                ],
                                "description": "Send `postback`."
                              },
                              "title": {
                                "type": "string",
                                "description": "Button label, for example `Send me the link`."
                              },
                              "payload": {
                                "type": "string",
                                "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                              },
                              "url": {
                                "type": "string",
                                "description": "Not used by `postback` buttons. Send `\"\"`."
                              }
                            },
                            "required": [
                              "type",
                              "title"
                            ]
                          }
                        },
                        "required": [
                          "isActive",
                          "isPreventBeforeFollow",
                          "text",
                          "button"
                        ]
                      },
                      "webUrl": {
                        "type": "object",
                        "description": "Follow-up Message, the last step, with the links you want to give.",
                        "properties": {
                          "type": {
                            "type": "string",
                            "enum": [
                              "button",
                              "element"
                            ],
                            "description": "`button` (default) sends `text`, `image`, and `buttons`. `element` sends a carousel of `elements` instead."
                          },
                          "text": {
                            "type": "string",
                            "description": "Message text, used by `button`. Supports `{name}` and spintax."
                          },
                          "image": {
                            "type": "string",
                            "description": "Public image URL shown with the message, used by `button`."
                          },
                          "buttons": {
                            "description": "Up to 3 link buttons, used by `button`. Send `[]` when `type` is `element`.",
                            "type": "array",
                            "items": {
                              "type": "object",
                              "properties": {
                                "type": {
                                  "type": "string",
                                  "enum": [
                                    "web_url"
                                  ],
                                  "description": "Always `web_url`."
                                },
                                "title": {
                                  "type": "string",
                                  "description": "Button label."
                                },
                                "url": {
                                  "type": "string",
                                  "description": "The link opened when the button is tapped."
                                }
                              },
                              "required": [
                                "title",
                                "url"
                              ]
                            }
                          },
                          "elements": {
                            "description": "1 to 10 carousel cards, required when `type` is `element`.",
                            "type": "array",
                            "items": {
                              "type": "object",
                              "properties": {
                                "title": {
                                  "type": "string",
                                  "description": "Card title, cut to 80 characters. Supports `{name}` and spintax."
                                },
                                "subtitle": {
                                  "type": "string",
                                  "description": "Text under the title, cut to 80 characters. Supports `{name}` and spintax."
                                },
                                "image": {
                                  "type": "string",
                                  "description": "Public URL of the card image."
                                },
                                "url": {
                                  "type": "string",
                                  "description": "Link opened when the card itself is tapped."
                                },
                                "buttons": {
                                  "description": "Up to 3 link buttons on the card. Can be `[]`.",
                                  "type": "array",
                                  "items": {
                                    "type": "object",
                                    "properties": {
                                      "type": {
                                        "type": "string",
                                        "enum": [
                                          "web_url"
                                        ],
                                        "description": "Always `web_url`."
                                      },
                                      "title": {
                                        "type": "string",
                                        "description": "Button label."
                                      },
                                      "url": {
                                        "type": "string",
                                        "description": "The link opened when the button is tapped."
                                      }
                                    },
                                    "required": [
                                      "type",
                                      "title",
                                      "url"
                                    ]
                                  }
                                }
                              },
                              "required": [
                                "title",
                                "buttons"
                              ]
                            }
                          },
                          "isTrackLink": {
                            "type": "boolean",
                            "description": "Instagram and Facebook only. With `true`, the links in `buttons` and `elements` are sent as `rplz.link` short links, so their clicks show up in the link report. `true` when left..."
                          },
                          "followUp": {
                            "type": "object",
                            "description": "A reminder when no link was tapped, Instagram and Facebook only. When left out, no reminder is sent.",
                            "properties": {
                              "isActive": {
                                "type": "boolean",
                                "description": "Sends one reminder when the person has not tapped any link of this message after `delay`. Needs `isTrackLink`, and a first message with a button when the opening is a DM to a co..."
                              },
                              "delay": {
                                "type": "number",
                                "enum": [
                                  600,
                                  1800,
                                  3600,
                                  10800,
                                  21600,
                                  43200,
                                  82800
                                ],
                                "description": "Seconds to wait before the reminder: `600`, `1800`, `3600`, `10800`, `21600`, `43200` or `82800`, within the 24 hours Meta allows after the last message of the person."
                              },
                              "text": {
                                "type": "string",
                                "maxLength": 640,
                                "description": "The reminder, sent with the same links again. Supports `{name}` and spintax."
                              }
                            },
                            "required": [
                              "isActive",
                              "delay",
                              "text"
                            ]
                          }
                        },
                        "required": [
                          "text",
                          "buttons"
                        ]
                      },
                      "input": {
                        "type": "object",
                        "description": "Asks for an email or phone number before the Follow-up Message, Instagram and Facebook only. Not asked when left out.",
                        "properties": {
                          "isActive": {
                            "type": "boolean",
                            "description": "Asks for an email or phone number after the person taps a button, before the Follow-up Message. A valid answer is saved to the contact, then the links are sent. After 3 invalid ..."
                          },
                          "type": {
                            "type": "string",
                            "enum": [
                              "email",
                              "phone"
                            ],
                            "description": "`email` or `phone`. On Facebook the question comes with a button that fills in the email or phone number from the profile of the person, when the profile has one. Instagram does..."
                          },
                          "text": {
                            "type": "string",
                            "maxLength": 640,
                            "description": "The question. Supports `{name}` and spintax. Nothing is asked while it is empty."
                          },
                          "retryText": {
                            "type": "string",
                            "maxLength": 640,
                            "description": "Sent when the answer is not a valid email or phone number. Supports `{name}` and spintax. `text` is sent again when it is empty."
                          },
                          "tag": {
                            "type": "string",
                            "maxLength": 30,
                            "description": "Tag added to the contact after a valid answer, to find the contacts of this automation. No tag when left out or empty."
                          }
                        },
                        "required": [
                          "isActive",
                          "type",
                          "text",
                          "retryText"
                        ]
                      }
                    },
                    "required": [
                      "postback",
                      "additional",
                      "webUrl"
                    ]
                  }
                },
                "required": [
                  "ref"
                ]
              }
            }
          },
          "required": [
            "isActive",
            "questions",
            "links"
          ]
        }
      },
      "required": [
        "accountId",
        "delete",
        "reply",
        "like",
        "message",
        "chat",
        "story"
      ]
    }
  },
  {
    "name": "repliz_get_comment",
    "description": "API Get Comment — (GET /public/comment) — Retrieve a list of comments stored in the system. This endpoint is used to fetch comments that have been collected and stored in Repliz (previously known as queue). It includes ...",
    "method": "GET",
    "path": "/public/comment",
    "pathParams": [],
    "queryParams": [
      "page",
      "limit",
      "status",
      "type",
      "accountIds",
      "search"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "page": {
          "minimum": 1,
          "type": "number",
          "description": "Page to return, starting from `1`. Comments are sorted newest first."
        },
        "limit": {
          "minimum": 1,
          "maximum": 100,
          "type": "number",
          "description": "Items per page, for example `20`. The response says how many pages there are in `totalPages`."
        },
        "status": {
          "type": "string",
          "enum": [
            "pending",
            "resolved",
            "ignored"
          ],
          "description": "`pending` (not handled yet), `resolved` (replied to or handled), or `ignored`. Every status when left out."
        },
        "type": {
          "type": "string",
          "enum": [
            "comment",
            "mention"
          ],
          "description": "`comment` (comments on the account posts) or `mention` (Threads posts that mention the account). Both when left out."
        },
        "accountIds": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Only return items of these accounts, as `_id`s from Get Account. Send each one as `accountIds[]=ID`. All accounts when left out."
        },
        "search": {
          "type": "string",
          "description": "Matches the comment text, case-insensitive."
        }
      },
      "required": [
        "page",
        "limit"
      ]
    }
  },
  {
    "name": "repliz_get_comment_by_commentid",
    "description": "API Get One Comment — (GET /public/comment/{commentId}) — Retrieve detailed information of a specific stored comment. This endpoint is used to get complete data of a single comment, including its content, platform source, and current s...",
    "method": "GET",
    "path": "/public/comment/{commentId}",
    "pathParams": [
      "commentId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "commentId": {
          "type": "string",
          "description": "ID of the comment in Repliz, the `_id` from Get Comment. This isn't the platform's comment ID."
        }
      },
      "required": [
        "commentId"
      ]
    }
  },
  {
    "name": "repliz_create_comment_by_commentid",
    "description": "API Reply Comment — (POST /public/comment/{commentId}) — Send a reply to a stored comment. This endpoint is used to respond to a comment that exists in the system. The reply will be sent to the original platform where the comment was ...",
    "method": "POST",
    "path": "/public/comment/{commentId}",
    "pathParams": [
      "commentId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "text",
        "text"
      ],
      [
        "image",
        "image"
      ],
      [
        "video",
        "video"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "commentId": {
          "type": "string",
          "description": "ID of the comment in Repliz, the `_id` from Get Comment. This isn't the platform's comment ID."
        },
        "text": {
          "type": "string",
          "description": "Text of the reply. Required, even when an `image` or `video` is attached. The comment is set to `resolved` after the reply is sent."
        },
        "image": {
          "type": "object",
          "description": "An image posted together with `text`. Supported on Facebook, Threads, TikTok, LinkedIn and X (Twitter).",
          "properties": {
            "url": {
              "type": "string",
              "description": "Public URL of the image. The platform downloads it from here."
            },
            "thumbnail": {
              "type": "string",
              "description": "Smaller preview shown in Repliz. It is not sent to the platform or the recipient."
            },
            "mimetype": {
              "type": "string",
              "description": "MIME type of the image, like `image/jpeg` or `image/png`."
            }
          },
          "required": [
            "url",
            "mimetype"
          ]
        },
        "video": {
          "type": "object",
          "description": "A video posted together with `text`, instead of `image`. Supported on Threads (MP4 or MOV) and X (Twitter, MP4 only). The request waits until the platform has processed the vide...",
          "properties": {
            "url": {
              "type": "string",
              "description": "Public URL of the video file. MP4 is the safest choice."
            },
            "thumbnail": {
              "type": "string",
              "description": "Cover image URL. The Repliz inbox shows it, and Telegram uses it as the video cover. Without it, Telegram uses the first frame."
            },
            "duration": {
              "type": "number",
              "description": "Video length in seconds, greater than `0`."
            },
            "mimetype": {
              "type": "string",
              "description": "MIME type of the video, like `video/mp4`."
            }
          },
          "required": [
            "url",
            "duration",
            "mimetype"
          ]
        }
      },
      "required": [
        "commentId",
        "text"
      ]
    }
  },
  {
    "name": "repliz_delete_comment_by_commentid",
    "description": "API Remove Comment — (DELETE /public/comment/{commentId}) — Delete a comment from the platform. This endpoint is used to remove a comment associated with the content on the social media platform. It can be used for comment moderation or ...",
    "method": "DELETE",
    "path": "/public/comment/{commentId}",
    "pathParams": [
      "commentId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "commentId": {
          "type": "string",
          "description": "ID of the comment in Repliz, the `_id` from Get Comment. This isn't the platform's comment ID."
        }
      },
      "required": [
        "commentId"
      ]
    }
  },
  {
    "name": "repliz_get_comment_by_commentid_thread",
    "description": "API Get Comment Thread — (GET /public/comment/{commentId}/thread) — Retrieve the comments this stored comment answers, read live from the platform. A comment with `comment.parentId` is a reply inside another comment. This endpoint returns what c...",
    "method": "GET",
    "path": "/public/comment/{commentId}/thread",
    "pathParams": [
      "commentId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "commentId": {
          "type": "string",
          "description": "ID of the comment in Repliz, the `_id` from Get Comment. This isn't the platform's comment ID."
        }
      },
      "required": [
        "commentId"
      ]
    }
  },
  {
    "name": "repliz_update_comment_by_commentid_status",
    "description": "API Update Status Comment — (PUT /public/comment/{commentId}/status) — Update the status of a stored comment. This endpoint is used to manage the lifecycle of a comment, such as marking it as resolved, ignored, or pending. It helps organize and tra...",
    "method": "PUT",
    "path": "/public/comment/{commentId}/status",
    "pathParams": [
      "commentId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "status",
        "status"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "commentId": {
          "type": "string",
          "description": "ID of the comment in Repliz, the `_id` from Get Comment. This isn't the platform's comment ID."
        },
        "status": {
          "type": "string",
          "enum": [
            "pending",
            "resolved",
            "ignored"
          ],
          "description": "The new status: `pending` (not handled yet), `resolved` (handled), or `ignored`. It only changes the comment in Repliz, nothing is sent to the platform."
        }
      },
      "required": [
        "commentId",
        "status"
      ]
    }
  },
  {
    "name": "repliz_get_contact",
    "description": "API Get Contact — (GET /public/contact) — Retrieve a paginated list of contacts. Everyone who comments on or sends a message to a connected account becomes a contact automatically, and the contact is updated with every ...",
    "method": "GET",
    "path": "/public/contact",
    "pathParams": [],
    "queryParams": [
      "page",
      "limit",
      "stage",
      "search",
      "tag",
      "followUp",
      "source",
      "has",
      "accountIds"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "page": {
          "minimum": 1,
          "type": "number",
          "description": "Page to return, starting from `1`. Contacts are sorted by the latest interaction, or by the nearest follow-up when `followUp` is set."
        },
        "limit": {
          "minimum": 1,
          "maximum": 100,
          "type": "number",
          "description": "Items per page, from `1` to `100`, for example `20`. The response says how many pages there are in `totalPages`."
        },
        "stage": {
          "type": "string",
          "enum": [
            "new",
            "contacted",
            "interested",
            "won",
            "lost"
          ],
          "description": "Funnel stage: `new`, `contacted`, `interested`, `won`, or `lost`. Every stage when left out."
        },
        "search": {
          "type": "string",
          "description": "Matches the contact name, note, email or phone number, case-insensitive."
        },
        "tag": {
          "type": "string",
          "description": "Only contacts that have this tag, exactly as listed by Get Contact Tag. Every tag when left out."
        },
        "followUp": {
          "type": "string",
          "enum": [
            "scheduled",
            "due"
          ],
          "description": "`scheduled` for contacts with a follow-up, `due` for follow-ups whose time has passed. Every contact when left out."
        },
        "source": {
          "type": "string",
          "enum": [
            "comment",
            "chat"
          ],
          "description": "`comment` for contacts who ever commented, `chat` for contacts who ever sent a DM. A contact can have both. Every contact when left out."
        },
        "has": {
          "type": "string",
          "enum": [
            "email",
            "phone"
          ],
          "description": "`email` for contacts with an email, `phone` for contacts with a phone number, whether collected by an automation or filled in by hand. Every contact when left out."
        },
        "accountIds": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Only contacts of these accounts, as `_id`s from Get Account. Send each one as `accountIds[]=ID`, which is what Axios does with an array. All accounts when left out."
        }
      },
      "required": [
        "page",
        "limit"
      ]
    }
  },
  {
    "name": "repliz_get_contact_count",
    "description": "API Count Contact — (GET /public/contact/count) — Count contacts per funnel stage. Uses the same filters as Get Contact, so the numbers match the list. `due` is how many of those contacts have a follow-up whose time has passed.",
    "method": "GET",
    "path": "/public/contact/count",
    "pathParams": [],
    "queryParams": [
      "search",
      "tag",
      "followUp",
      "source",
      "has",
      "accountIds"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "search": {
          "type": "string",
          "description": "Matches the contact name, note, email or phone number, case-insensitive."
        },
        "tag": {
          "type": "string",
          "description": "Only contacts that have this tag, exactly as listed by Get Contact Tag. Every tag when left out."
        },
        "followUp": {
          "type": "string",
          "enum": [
            "scheduled",
            "due"
          ],
          "description": "`scheduled` for contacts with a follow-up, `due` for follow-ups whose time has passed. Every contact when left out."
        },
        "source": {
          "type": "string",
          "enum": [
            "comment",
            "chat"
          ],
          "description": "`comment` for contacts who ever commented, `chat` for contacts who ever sent a DM. A contact can have both. Every contact when left out."
        },
        "has": {
          "type": "string",
          "enum": [
            "email",
            "phone"
          ],
          "description": "`email` for contacts with an email, `phone` for contacts with a phone number, whether collected by an automation or filled in by hand. Every contact when left out."
        },
        "accountIds": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Only contacts of these accounts, as `_id`s from Get Account. Send each one as `accountIds[]=ID`, which is what Axios does with an array. All accounts when left out."
        }
      }
    }
  },
  {
    "name": "repliz_get_contact_tag",
    "description": "API Get Contact Tag — (GET /public/contact/tag) — Retrieve every tag used on your contacts, sorted by name. Tags are free text set with Update Contact; a tag disappears from this list once no contact uses it.",
    "method": "GET",
    "path": "/public/contact/tag",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {}
    }
  },
  {
    "name": "repliz_update_contact_comment_by_commentid",
    "description": "API Get Contact By Comment — (PUT /public/contact/comment/{commentId}) — Retrieve the contact of the person who wrote a stored comment. The contact is created from the comment when it came in before contacts existed. An existing contact is returned u...",
    "method": "PUT",
    "path": "/public/contact/comment/{commentId}",
    "pathParams": [
      "commentId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "commentId": {
          "type": "string",
          "description": "ID of the comment in Repliz, the `_id` from Get Comment. This isn't the platform's comment ID."
        }
      },
      "required": [
        "commentId"
      ]
    }
  },
  {
    "name": "repliz_update_contact_chat_by_chatid",
    "description": "API Get Contact By Chat — (PUT /public/contact/chat/{chatId}) — Retrieve the contact of the person in a chat. The contact is created from the chat when the chat started before contacts existed. An existing contact is returned unchanged, apar...",
    "method": "PUT",
    "path": "/public/contact/chat/{chatId}",
    "pathParams": [
      "chatId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "chatId": {
          "type": "string",
          "description": "ID of the chat in Repliz, the `_id` from Get Chat. This isn't the platform's conversation ID."
        }
      },
      "required": [
        "chatId"
      ]
    }
  },
  {
    "name": "repliz_get_contact_by_contactid",
    "description": "API Get One Contact — (GET /public/contact/{contactId}) — Retrieve a single contact with its stage, tags, note, follow-up and last interaction. Parameters: - contactId (string) — The `_id` from Get Contact",
    "method": "GET",
    "path": "/public/contact/{contactId}",
    "pathParams": [
      "contactId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "contactId": {
          "type": "string",
          "description": "ID of the contact, the `_id` from Get Contact."
        }
      },
      "required": [
        "contactId"
      ]
    }
  },
  {
    "name": "repliz_update_contact_by_contactid",
    "description": "API Update Contact — (PUT /public/contact/{contactId}) — Set the funnel stage, tags and note of a contact. Every field is required and replaces the current value, so send the current tags and note along when you only change the stage.",
    "method": "PUT",
    "path": "/public/contact/{contactId}",
    "pathParams": [
      "contactId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "stage",
        "stage"
      ],
      [
        "tags",
        "tags"
      ],
      [
        "note",
        "note"
      ],
      [
        "email",
        "email"
      ],
      [
        "phone",
        "phone"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "contactId": {
          "type": "string",
          "description": "ID of the contact, the `_id` from Get Contact."
        },
        "stage": {
          "type": "string",
          "enum": [
            "new",
            "contacted",
            "interested",
            "won",
            "lost"
          ],
          "description": "Funnel stage: `new`, `contacted`, `interested`, `won`, or `lost`."
        },
        "tags": {
          "description": "Every tag of the contact, at most 20 of up to 30 characters. Replaces the current tags; duplicates that differ only in case are kept once.",
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        "note": {
          "type": "string",
          "description": "Free note about the contact, up to 2000 characters."
        },
        "email": {
          "type": "string",
          "description": "Email of the contact, saved in lowercase. `\"\"` removes it, left out keeps the current one."
        },
        "phone": {
          "type": "string",
          "description": "Phone number of the contact, 8 to 15 digits with an optional leading `+`. Spaces, dashes, dots and brackets are removed. `\"\"` removes it, left out keeps the current one."
        }
      },
      "required": [
        "contactId",
        "stage",
        "tags",
        "note"
      ]
    }
  },
  {
    "name": "repliz_delete_contact_by_contactid",
    "description": "API Remove Contact — (DELETE /public/contact/{contactId}) — Delete a contact with its stage, tags, note and follow-up. A new comment or message from the same person creates the contact again, starting from the `new` stage.",
    "method": "DELETE",
    "path": "/public/contact/{contactId}",
    "pathParams": [
      "contactId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "contactId": {
          "type": "string",
          "description": "ID of the contact, the `_id` from Get Contact."
        }
      },
      "required": [
        "contactId"
      ]
    }
  },
  {
    "name": "repliz_update_contact_by_contactid_follow_up",
    "description": "API Set Contact Follow-up — (PUT /public/contact/{contactId}/follow-up) — Plan a follow-up with a contact. A contact has one follow-up at a time; setting it again replaces the current one. It is a reminder only and does not send anything to the contac...",
    "method": "PUT",
    "path": "/public/contact/{contactId}/follow-up",
    "pathParams": [
      "contactId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "at",
        "at"
      ],
      [
        "note",
        "note"
      ],
      [
        "message",
        "message"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "contactId": {
          "type": "string",
          "description": "ID of the contact, the `_id` from Get Contact."
        },
        "at": {
          "type": "string",
          "description": "When to follow up, as an ISO date and time in the future. Replaces the current follow-up."
        },
        "note": {
          "type": "string",
          "description": "What to follow up on, up to 500 characters. Can be empty."
        },
        "message": {
          "type": "string",
          "description": "The message to send when following up, written ahead, up to 1000 characters. Repliz never sends it by itself; in the app it is sent with one click as a DM or a reply to the late..."
        }
      },
      "required": [
        "contactId",
        "at",
        "note"
      ]
    }
  },
  {
    "name": "repliz_delete_contact_by_contactid_follow_up",
    "description": "API Remove Contact Follow-up — (DELETE /public/contact/{contactId}/follow-up) — Clear the follow-up of a contact, once it is done or no longer needed.",
    "method": "DELETE",
    "path": "/public/contact/{contactId}/follow-up",
    "pathParams": [
      "contactId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "contactId": {
          "type": "string",
          "description": "ID of the contact, the `_id` from Get Contact."
        }
      },
      "required": [
        "contactId"
      ]
    }
  },
  {
    "name": "repliz_get_knowledge",
    "description": "API Get Knowledge — (GET /public/knowledge) — Retrieve every knowledge of the account owner, newest first. A knowledge is information about your business, such as products, prices, shipping or FAQs, that the AI reads before...",
    "method": "GET",
    "path": "/public/knowledge",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {}
    }
  },
  {
    "name": "repliz_create_knowledge",
    "description": "API Create Knowledge — (POST /public/knowledge) — Create an empty knowledge, then add its sources with Create Knowledge Source. An account can have up to 100 knowledge. Response: - The new knowledge",
    "method": "POST",
    "path": "/public/knowledge",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [
      [
        "name",
        "name"
      ],
      [
        "description",
        "description"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "name": {
          "type": "string",
          "description": "Name of the knowledge, up to 100 characters."
        },
        "description": {
          "type": "string",
          "description": "What the knowledge is about, up to 500 characters."
        }
      },
      "required": [
        "name"
      ]
    }
  },
  {
    "name": "repliz_get_knowledge_by_knowledgeid",
    "description": "API Get One Knowledge — (GET /public/knowledge/{knowledgeId}) — Retrieve a knowledge with its sources and where it is used. Response: - `knowledge` — The knowledge - `sources` — Its sources, newest first, without their full text - `usage` — ...",
    "method": "GET",
    "path": "/public/knowledge/{knowledgeId}",
    "pathParams": [
      "knowledgeId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "knowledgeId": {
          "type": "string",
          "description": "ID of the knowledge."
        }
      },
      "required": [
        "knowledgeId"
      ]
    }
  },
  {
    "name": "repliz_update_knowledge_by_knowledgeid",
    "description": "API Update Knowledge — (PUT /public/knowledge/{knowledgeId}) — Change the name and description of a knowledge. Response: - No content is returned on success (204 No Content)",
    "method": "PUT",
    "path": "/public/knowledge/{knowledgeId}",
    "pathParams": [
      "knowledgeId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "name",
        "name"
      ],
      [
        "description",
        "description"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "knowledgeId": {
          "type": "string",
          "description": "ID of the knowledge."
        },
        "name": {
          "type": "string",
          "description": "Name of the knowledge, up to 100 characters."
        },
        "description": {
          "type": "string",
          "description": "What the knowledge is about, up to 500 characters."
        }
      },
      "required": [
        "knowledgeId",
        "name"
      ]
    }
  },
  {
    "name": "repliz_delete_knowledge_by_knowledgeid",
    "description": "API Remove Knowledge — (DELETE /public/knowledge/{knowledgeId}) — Remove a knowledge and its sources. It is taken out of every account, post automation and template that uses it. Files picked from Repliz storage stay in storage. Response: - No...",
    "method": "DELETE",
    "path": "/public/knowledge/{knowledgeId}",
    "pathParams": [
      "knowledgeId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "knowledgeId": {
          "type": "string",
          "description": "ID of the knowledge."
        }
      },
      "required": [
        "knowledgeId"
      ]
    }
  },
  {
    "name": "repliz_create_knowledge_by_knowledgeid_source",
    "description": "API Create Knowledge Source — (POST /public/knowledge/{knowledgeId}/source) — Add a source to a knowledge: a text, questions and answers, one page of a website, or a file from Repliz storage. The source is read in the background. It starts with `status` `...",
    "method": "POST",
    "path": "/public/knowledge/{knowledgeId}/source",
    "pathParams": [
      "knowledgeId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "type",
        "type"
      ],
      [
        "name",
        "name"
      ],
      [
        "text",
        "text"
      ],
      [
        "faqs",
        "faqs"
      ],
      [
        "url",
        "url"
      ],
      [
        "fileId",
        "fileId"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "knowledgeId": {
          "type": "string",
          "description": "ID of the knowledge."
        },
        "type": {
          "type": "string",
          "enum": [
            "file",
            "text",
            "faq",
            "url"
          ],
          "description": "`file` (a PDF, DOCX, TXT or MD file from Repliz storage), `text`, `faq` (questions and answers) or `url` (one page of a website)."
        },
        "name": {
          "type": "string",
          "description": "Name of the source, cut to 60 characters. When left out: the first line of a `text`, `FAQ`, the file name, or the title of the page."
        },
        "text": {
          "type": "string",
          "description": "The text, up to 200,000 characters. Required for `text`."
        },
        "faqs": {
          "description": "Questions and answers, 1 to 300. Required for `faq`.",
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "question": {
                "type": "string",
                "description": "The question, up to 500 characters."
              },
              "answer": {
                "type": "string",
                "description": "The answer, up to 5000 characters."
              }
            },
            "required": [
              "question",
              "answer"
            ]
          }
        },
        "url": {
          "type": "string",
          "description": "A public `http` or `https` page, read once without following its links. Required for `url`."
        },
        "fileId": {
          "type": "string",
          "description": "ID of an uploaded file in Repliz storage, the `id` from Init File after Complete File. A PDF, DOCX, TXT or MD of up to 10 MB. Required for `file`."
        }
      },
      "required": [
        "knowledgeId",
        "type"
      ]
    }
  },
  {
    "name": "repliz_get_knowledge_by_knowledgeid_source_by_sourceid",
    "description": "API Get One Knowledge Source — (GET /public/knowledge/{knowledgeId}/source/{sourceId}) — Retrieve a source with its full `text` or `faqs`, and its `status`. Response: - The source. `status` is `process`, `ready` or `error`",
    "method": "GET",
    "path": "/public/knowledge/{knowledgeId}/source/{sourceId}",
    "pathParams": [
      "knowledgeId",
      "sourceId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "knowledgeId": {
          "type": "string",
          "description": "ID of the knowledge."
        },
        "sourceId": {
          "type": "string",
          "description": "ID of the source in the knowledge."
        }
      },
      "required": [
        "knowledgeId",
        "sourceId"
      ]
    }
  },
  {
    "name": "repliz_update_knowledge_by_knowledgeid_source_by_sourceid",
    "description": "API Update Knowledge Source — (PUT /public/knowledge/{knowledgeId}/source/{sourceId}) — Rename a source, or change the text of a `text` source or the questions and answers of a `faq` source. A new `text` or `faqs` is read again in the background, so the source goes...",
    "method": "PUT",
    "path": "/public/knowledge/{knowledgeId}/source/{sourceId}",
    "pathParams": [
      "knowledgeId",
      "sourceId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "name",
        "name"
      ],
      [
        "text",
        "text"
      ],
      [
        "faqs",
        "faqs"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "knowledgeId": {
          "type": "string",
          "description": "ID of the knowledge."
        },
        "sourceId": {
          "type": "string",
          "description": "ID of the source in the knowledge."
        },
        "name": {
          "type": "string",
          "description": "New name of the source, cut to 60 characters."
        },
        "text": {
          "type": "string",
          "description": "New text of a `text` source."
        },
        "faqs": {
          "description": "New questions and answers of a `faq` source.",
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "question": {
                "type": "string",
                "description": "The question, up to 500 characters."
              },
              "answer": {
                "type": "string",
                "description": "The answer, up to 5000 characters."
              }
            },
            "required": [
              "question",
              "answer"
            ]
          }
        }
      },
      "required": [
        "knowledgeId",
        "sourceId"
      ]
    }
  },
  {
    "name": "repliz_delete_knowledge_by_knowledgeid_source_by_sourceid",
    "description": "API Remove Knowledge Source — (DELETE /public/knowledge/{knowledgeId}/source/{sourceId}) — Remove a source from a knowledge. Response: - No content is returned on success (204 No Content)",
    "method": "DELETE",
    "path": "/public/knowledge/{knowledgeId}/source/{sourceId}",
    "pathParams": [
      "knowledgeId",
      "sourceId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "knowledgeId": {
          "type": "string",
          "description": "ID of the knowledge."
        },
        "sourceId": {
          "type": "string",
          "description": "ID of the source in the knowledge."
        }
      },
      "required": [
        "knowledgeId",
        "sourceId"
      ]
    }
  },
  {
    "name": "repliz_create_knowledge_by_knowledgeid_source_by_sourceid_refres",
    "description": "API Refresh Knowledge Source — (POST /public/knowledge/{knowledgeId}/source/{sourceId}/refresh) — Read a website (`url`) source again, for example after the page changed. The source goes back to `process` until it is read. Response: - The source, with `status` `process`",
    "method": "POST",
    "path": "/public/knowledge/{knowledgeId}/source/{sourceId}/refresh",
    "pathParams": [
      "knowledgeId",
      "sourceId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "knowledgeId": {
          "type": "string",
          "description": "ID of the knowledge."
        },
        "sourceId": {
          "type": "string",
          "description": "ID of the source in the knowledge."
        }
      },
      "required": [
        "knowledgeId",
        "sourceId"
      ]
    }
  },
  {
    "name": "repliz_get_addon_tiktok_music",
    "description": "API Get TikTok Music — (GET /public/addon/tiktok/music) — Retrieve a list of currently music from TikTok platforms. This endpoint is used to get popular or trending audio that can be used for content creation, especially on platforms l...",
    "method": "GET",
    "path": "/public/addon/tiktok/music",
    "pathParams": [],
    "queryParams": [
      "genre",
      "countryCode",
      "dateRange"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "genre": {
          "type": "string",
          "enum": [
            "ALL",
            "ROCK",
            "POP",
            "LATIN",
            "METAL",
            "ELECTRONIC",
            "HIP_HOP/RAP",
            "ALTERNATIVE/INDIE",
            "FOLK",
            "R&B/SOUL",
            "COUNTRY",
            "CLASSICAL",
            "JAZZ",
            "REGGAE",
            "CHILDHOOD",
            "BLUES",
            "EASY_LISTENING",
            "NEW_AGE",
            "WORLD_MUSIC",
            "EXPERIMENTAL",
            "DEVOTIONAL",
            "CHINESE_TRADITION",
            "8_BIT",
            "A_CAPPELLA",
            "AFRO-POP",
            "ALTERNATIVE_HIP_HOP",
            "ALTERNATIVE_ROCK",
            "AMBIENT",
            "ARABIC_POP",
            "BASS_HOUSE",
            "BGM",
            "BOOMBAP",
            "BOSSA_NOVA",
            "BRAZILIAN_FUNK_STYLE",
            "BUDDHIST_MUSIC",
            "CANTOPOP",
            "CELTIC_POP",
            "CHAMBER_MUSIC",
            "CHILL_BEATS",
            "CHILLOUT",
            "CHINESE_FOLK",
            "CHINESE_OPERA",
            "CHINESE_POP",
            "CHINESE_STYLE",
            "CHINOISERIE_ELECTRONIC",
            "CHINOISERIE_RAP",
            "CHRISTIAN_MUSIC",
            "CONTEMPORARY_R&B",
            "COUNTRY_POP",
            "DANCE_POP",
            "DISCO",
            "DJ",
            "DRUM&BASS",
            "DUBSTEP",
            "EDM",
            "EDM_TRAP",
            "ELECTRO_POP",
            "EPIC",
            "FOLK_POP",
            "FUNK",
            "FUTURE_BASS",
            "GOSPEL",
            "GUFENG_MUSIC",
            "HARD_ROCK",
            "HIP_HOUSE",
            "HOLIDAY_MUSIC",
            "HOUSE",
            "INDIAN_POP",
            "INDIE_FOLK",
            "INDIE_POP",
            "INDIE_ROCK",
            "INSTRUMENTAL_HIP_HOP",
            "INSTRUMENTAL_ROCK",
            "IRISH_FOLK",
            "J_ROCK",
            "JAPANESE_TRADITIONAL_MUSIC",
            "JAZZ_FUSION",
            "JAZZ_HIP_HOP",
            "JAZZ_POP",
            "J-POP",
            "K-POP",
            "LATIN_POP",
            "LO-FI",
            "MC",
            "NOISE",
            "OLD_SCHOOL",
            "OTHERS",
            "POP_RAP",
            "POP_ROCK",
            "POP_SOUL",
            "PSYCHEDELIC_ROCK",
            "PUNK",
            "R&B_RAP",
            "REGGAETON",
            "RUSSIAN_POP",
            "SERTANEJO",
            "SON_CUBANO",
            "SOUL",
            "SOUNDTRACK",
            "SYMPHONY",
            "SYNTH_POP",
            "TANGO",
            "TECHNO",
            "TEEN_POP",
            "TRADITIONAL_CHINESE_FOLK",
            "TRANCE",
            "TRAP_RAP",
            "TRIP_HOP",
            "TROPICAL_HOUSE",
            "TURKISH_POP"
          ],
          "description": "Filter music by genre category, for example `ALL`, `POP`, or `HIP_HOP/RAP`."
        },
        "countryCode": {
          "type": "string",
          "enum": [
            "AD",
            "AE",
            "AF",
            "AG",
            "AI",
            "AL",
            "AM",
            "AO",
            "AQ",
            "AR",
            "AS",
            "AT",
            "AU",
            "AW",
            "AX",
            "AZ",
            "BA",
            "BB",
            "BD",
            "BE",
            "BF",
            "BG",
            "BH",
            "BI",
            "BJ",
            "BL",
            "BM",
            "BN",
            "BO",
            "BQ",
            "BR",
            "BS",
            "BT",
            "BV",
            "BW",
            "BY",
            "BZ",
            "CA",
            "CC",
            "CD",
            "CF",
            "CG",
            "CH",
            "CI",
            "CK",
            "CL",
            "CM",
            "CN",
            "CO",
            "CR",
            "CU",
            "CV",
            "CX",
            "CY",
            "CZ",
            "DE",
            "DJ",
            "DK",
            "DM",
            "DO",
            "DZ",
            "EC",
            "EE",
            "EG",
            "EH",
            "ER",
            "ES",
            "ET",
            "FI",
            "FJ",
            "FK",
            "FM",
            "FO",
            "FR",
            "GA",
            "GB",
            "GD",
            "GE",
            "GF",
            "GG",
            "GH",
            "GI",
            "GL",
            "GM",
            "GN",
            "GP",
            "GQ",
            "GR",
            "GS",
            "GT",
            "GU",
            "GW",
            "GY",
            "HK",
            "HM",
            "HN",
            "HR",
            "HT",
            "HU",
            "ID",
            "IE",
            "IL",
            "IM",
            "IN",
            "IO",
            "IQ",
            "IR",
            "IS",
            "IT",
            "JE",
            "JM",
            "JO",
            "JP",
            "KE",
            "KG",
            "KH",
            "KI",
            "KM",
            "KN",
            "KP",
            "KR",
            "KW",
            "KY",
            "KZ",
            "LA",
            "LB",
            "LC",
            "LI",
            "LK",
            "LR",
            "LS",
            "LT",
            "LU",
            "LV",
            "LY",
            "MA",
            "MC",
            "MD",
            "ME",
            "MG",
            "MH",
            "MK",
            "ML",
            "MM",
            "MN",
            "MO",
            "MP",
            "MQ",
            "MR",
            "MS",
            "MT",
            "MU",
            "MV",
            "MW",
            "MX",
            "MY",
            "MZ",
            "NA",
            "NC",
            "NE",
            "NF",
            "NG",
            "NI",
            "NL",
            "NO",
            "NP",
            "NR",
            "NU",
            "NZ",
            "OM",
            "PA",
            "PE",
            "PF",
            "PG",
            "PH",
            "PK",
            "PL",
            "PM",
            "PN",
            "PR",
            "PS",
            "PT",
            "PW",
            "PY",
            "QA",
            "RE",
            "RO",
            "RS",
            "RU",
            "RW",
            "SA",
            "SB",
            "SC",
            "SD",
            "SE",
            "SG",
            "SH",
            "SI",
            "SJ",
            "SK",
            "SL",
            "SM",
            "SN",
            "SO",
            "SR",
            "SS",
            "ST",
            "SV",
            "SY",
            "SZ",
            "TC",
            "TD",
            "TF",
            "TG",
            "TH",
            "TJ",
            "TK",
            "TL",
            "TM",
            "TN",
            "TO",
            "TR",
            "TT",
            "TV",
            "TW",
            "TZ",
            "UA",
            "UG",
            "UM",
            "US",
            "UY",
            "UZ",
            "VA",
            "VC",
            "VE",
            "VG",
            "VI",
            "VN",
            "VU",
            "WF",
            "WS",
            "YE",
            "YT",
            "ZA",
            "ZM",
            "ZW"
          ],
          "description": "ISO 3166-1 alpha-2 country code of the chart, for example `ID` or `US`."
        },
        "dateRange": {
          "type": "string",
          "enum": [
            "1DAY",
            "7DAY",
            "30DAY",
            "90DAY"
          ],
          "description": "Time range of the chart: `1DAY`, `7DAY`, `30DAY`, or `90DAY`."
        }
      },
      "required": [
        "genre",
        "countryCode",
        "dateRange"
      ]
    }
  },
  {
    "name": "repliz_get_addon_shopee_product",
    "description": "API Get Shopee Product — (GET /public/addon/shopee/product) — Retrieve product information from Shopee. This endpoint is used to fetch Shopee product details using a product URL or identifier. It can be used to display product information ...",
    "method": "GET",
    "path": "/public/addon/shopee/product",
    "pathParams": [],
    "queryParams": [
      "accountId",
      "nextToken"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "accountId": {
          "type": "string",
          "description": "ID of a connected Shopee account, the `_id` from Get Account. Its shop products are listed."
        },
        "nextToken": {
          "type": "string",
          "description": "Cursor for the next page: the `nextToken` of the previous response. Leave it out for the first page. An empty `nextToken` in the response means there are no more pages."
        }
      },
      "required": [
        "accountId"
      ]
    }
  },
  {
    "name": "repliz_get_addon_whatsapp_channel",
    "description": "API Get WhatsApp Channel — (GET /public/addon/whatsapp/channel) — Retrieve WhatsApp channels and groups associated with a connected account. This endpoint is used to fetch available WhatsApp channels and groups that can be accessed by the spec...",
    "method": "GET",
    "path": "/public/addon/whatsapp/channel",
    "pathParams": [],
    "queryParams": [
      "accountId"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "accountId": {
          "type": "string",
          "description": "ID of a connected WhatsApp account, the `_id` from Get Account."
        }
      },
      "required": [
        "accountId"
      ]
    }
  },
  {
    "name": "repliz_get_addon_telegram_channel",
    "description": "API Get Telegram Channel — (GET /public/addon/telegram/channel) — Retrieve Telegram channels and groups associated with a connected account. This endpoint is used to fetch available Telegram channels and groups that can be accessed by the spec...",
    "method": "GET",
    "path": "/public/addon/telegram/channel",
    "pathParams": [],
    "queryParams": [
      "accountId"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "accountId": {
          "type": "string",
          "description": "ID of a connected Telegram account, the `_id` from Get Account."
        }
      },
      "required": [
        "accountId"
      ]
    }
  },
  {
    "name": "repliz_get_addon_pinterest_board",
    "description": "API Get Pinterest Board — (GET /public/addon/pinterest/board) — Retrieve the boards of a connected Pinterest account. This endpoint is used to fetch the boards a pin can be published to. Use an item as additionalInfo.channel when creating a ...",
    "method": "GET",
    "path": "/public/addon/pinterest/board",
    "pathParams": [],
    "queryParams": [
      "accountId"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "accountId": {
          "type": "string",
          "description": "ID of a connected Pinterest account, the `_id` from Get Account."
        }
      },
      "required": [
        "accountId"
      ]
    }
  },
  {
    "name": "repliz_create_addon_pinterest_board",
    "description": "API Create Pinterest Board — (POST /public/addon/pinterest/board) — Create a public board on a connected Pinterest account. This endpoint is used to add a board to publish pins to, without opening Pinterest. The returned item can be used right a...",
    "method": "POST",
    "path": "/public/addon/pinterest/board",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [
      [
        "accountId",
        "accountId"
      ],
      [
        "name",
        "name"
      ],
      [
        "description",
        "description"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "accountId": {
          "type": "string",
          "description": "ID of a connected Pinterest account, the `_id` from Get Account."
        },
        "name": {
          "type": "string",
          "description": "Name of the board, up to 100 characters. Pinterest rejects a name already used by another board of the account."
        },
        "description": {
          "type": "string",
          "description": "Description of the board, up to 800 characters. Left out or empty means no description; on update it clears the current one."
        }
      },
      "required": [
        "accountId",
        "name"
      ]
    }
  },
  {
    "name": "repliz_update_addon_pinterest_board_by_boardid",
    "description": "API Update Pinterest Board — (PUT /public/addon/pinterest/board/{boardId}) — Rename a board of a connected Pinterest account or change its description. This endpoint is used to edit a board. Its pins and the schedules that post to it stay as they are. Pa...",
    "method": "PUT",
    "path": "/public/addon/pinterest/board/{boardId}",
    "pathParams": [
      "boardId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "accountId",
        "accountId"
      ],
      [
        "name",
        "name"
      ],
      [
        "description",
        "description"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "boardId": {
          "type": "string",
          "description": "ID of a Pinterest board, the `id` from Get Pinterest Board."
        },
        "accountId": {
          "type": "string",
          "description": "ID of a connected Pinterest account, the `_id` from Get Account."
        },
        "name": {
          "type": "string",
          "description": "Name of the board, up to 100 characters. Pinterest rejects a name already used by another board of the account."
        },
        "description": {
          "type": "string",
          "description": "Description of the board, up to 800 characters. Left out or empty means no description; on update it clears the current one."
        }
      },
      "required": [
        "boardId",
        "accountId",
        "name"
      ]
    }
  },
  {
    "name": "repliz_delete_addon_pinterest_board_by_boardid",
    "description": "API Remove Pinterest Board — (DELETE /public/addon/pinterest/board/{boardId}) — Delete a board of a connected Pinterest account. This endpoint is used to remove a board that is no longer needed. Pinterest deletes every pin in the board with it, and it canno...",
    "method": "DELETE",
    "path": "/public/addon/pinterest/board/{boardId}",
    "pathParams": [
      "boardId"
    ],
    "queryParams": [
      "accountId"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "boardId": {
          "type": "string",
          "description": "ID of a Pinterest board, the `id` from Get Pinterest Board."
        },
        "accountId": {
          "type": "string",
          "description": "ID of a connected Pinterest account, the `_id` from Get Account."
        }
      },
      "required": [
        "boardId",
        "accountId"
      ]
    }
  },
  {
    "name": "repliz_get_addon_instagram_audio",
    "description": "API Get Instagram Audio — (GET /public/addon/instagram/audio) — Search the audio that can go on a scheduled Instagram Reel. The account needs music and research turned on (Authorize and Connect Instagram Unified). Leave `search` out for tren...",
    "method": "GET",
    "path": "/public/addon/instagram/audio",
    "pathParams": [],
    "queryParams": [
      "accountId",
      "type",
      "search",
      "nextToken"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "accountId": {
          "type": "string",
          "description": "ID of an Instagram account with music and research turned on, the `_id` from Get Account."
        },
        "type": {
          "type": "string",
          "enum": [
            "music",
            "original_sound"
          ],
          "description": "`music` for licensed tracks, or `original_sound` for sounds made by Instagram accounts. Default `music`."
        },
        "search": {
          "type": "string",
          "description": "Title or artist to search for. Left out, Instagram returns trending audio."
        },
        "nextToken": {
          "type": "string",
          "description": "nextToken for next page"
        }
      },
      "required": [
        "accountId"
      ]
    }
  },
  {
    "name": "repliz_get_addon_instagram_profile",
    "description": "API Get Instagram Profile — (GET /public/addon/instagram/profile) — Retrieve the profile of an Instagram user who has messaged a connected Instagram account. This endpoint is used to check whether the user follows the account before replying, fo...",
    "method": "GET",
    "path": "/public/addon/instagram/profile",
    "pathParams": [],
    "queryParams": [
      "accountId",
      "senderId"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "accountId": {
          "type": "string",
          "description": "ID of a connected Instagram account, the `_id` from Get Account."
        },
        "senderId": {
          "type": "string",
          "description": "Instagram-scoped ID of the user, the `senderId` from Get Chat. Instagram only returns the profile of a user who has sent a message to the account."
        }
      },
      "required": [
        "accountId",
        "senderId"
      ]
    }
  },
  {
    "name": "repliz_get_addon_link_metadata",
    "description": "API Get Link Metadata — (GET /public/addon/link/metadata) — Retrieve metadata information from a given URL. This endpoint is used to extract preview data from a link, such as title, description, thumbnail, and other relevant metadata. It...",
    "method": "GET",
    "path": "/public/addon/link/metadata",
    "pathParams": [],
    "queryParams": [
      "url"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "url": {
          "type": "string",
          "description": "The full URL of the page, with `https://`, for example `https://repliz.com`. URL-encode it in the query string."
        }
      },
      "required": [
        "url"
      ]
    }
  },
  {
    "name": "repliz_get_schedule",
    "description": "API Get Schedule — (GET /public/schedule) — Retrieve a list of scheduled posts. This endpoint is used to fetch all scheduled content that will be published to connected platforms. It includes information such as scheduled...",
    "method": "GET",
    "path": "/public/schedule",
    "pathParams": [],
    "queryParams": [
      "page",
      "limit",
      "accountIds",
      "status",
      "fromDate",
      "toDate"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "page": {
          "minimum": 1,
          "type": "number",
          "description": "Page to return, starting from `1`. Schedules are sorted by `scheduleAt`, the earliest first."
        },
        "limit": {
          "minimum": 1,
          "maximum": 100,
          "type": "number",
          "description": "Items per page, for example `20`. The response says how many pages there are in `totalPages`."
        },
        "accountIds": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Only return items of these accounts, as `_id`s from Get Account. Send each one as `accountIds[]=ID`. All accounts when left out."
        },
        "status": {
          "type": "string",
          "enum": [
            "pending",
            "process",
            "error",
            "success"
          ],
          "description": "`pending` (waiting for `scheduleAt`), `process` (being published), `success` (published), or `error` (failed, the reason is in `errorMessage`). Every status when left out."
        },
        "fromDate": {
          "format": "date-time",
          "type": "string",
          "description": "Only schedules with `scheduleAt` from this moment, as an ISO 8601 date and time. Used only together with `toDate`."
        },
        "toDate": {
          "format": "date-time",
          "type": "string",
          "description": "Only schedules with `scheduleAt` up to this moment, as an ISO 8601 date and time. Used only together with `fromDate`."
        }
      },
      "required": [
        "page",
        "limit"
      ]
    }
  },
  {
    "name": "repliz_create_schedule",
    "description": "API Create Schedule — (POST /public/schedule) — Create a new scheduled post. This endpoint is used to schedule content publishing to supported platforms at a specified time. Supported Post Types: - Text → Facebook, Threads - ...",
    "method": "POST",
    "path": "/public/schedule",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [
      [
        "title",
        "title"
      ],
      [
        "description",
        "description"
      ],
      [
        "topic",
        "topic"
      ],
      [
        "type",
        "type"
      ],
      [
        "medias",
        "medias"
      ],
      [
        "meta",
        "meta"
      ],
      [
        "additionalInfo",
        "additionalInfo"
      ],
      [
        "replies",
        "replies"
      ],
      [
        "scheduleAt",
        "scheduleAt"
      ],
      [
        "templateId",
        "templateId"
      ],
      [
        "accountId",
        "accountId"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "title": {
          "type": "string",
          "description": "Title of the post. Read by YouTube (video title, which YouTube needs), Facebook `video`, TikTok `image` and `album` (up to 90 characters), Pinterest (pin title, cut to 100 chara..."
        },
        "description": {
          "type": "string",
          "description": "The caption, or the post text for `text`, where it is required. YouTube uses it as the video description and Pinterest as the pin description, cut to 800 characters. Shopee need..."
        },
        "topic": {
          "type": "string",
          "description": "Threads only: the topic tag shown on the post, for example `Social Media`. Send `\"\"` for other platforms."
        },
        "type": {
          "type": "string",
          "enum": [
            "text",
            "image",
            "video",
            "reel",
            "album",
            "link",
            "story",
            "document"
          ],
          "description": "The kind of post: `text`, `image`, `video`, `reel`, `album`, `link`, `story`, or `document`. It decides which `medias` are needed. `document` is LinkedIn only."
        },
        "medias": {
          "description": "The images, videos, or document of the post. `text` needs none, so send `[]`. `image` and `link` need 1 image, `video` and `reel` 1 video, `album` 2 or more, `story` 1 image or ...",
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "alt": {
                "type": "string",
                "description": "Alt text that describes the image for screen readers. Read by Instagram (`image` and `album`) and Pinterest (cut to 500 characters)."
              },
              "customThumbnail": {
                "type": "boolean",
                "description": "`true` makes Facebook, Instagram, TikTok, and YouTube use `thumbnail` as the video cover. Otherwise the platform picks one. Default `false`."
              },
              "type": {
                "type": "string",
                "enum": [
                  "image",
                  "video",
                  "document"
                ],
                "description": "`image`, `video`, or `document` (a PDF, LinkedIn `document` only)."
              },
              "thumbnail": {
                "type": "string",
                "description": "Cover image URL for a video. Facebook, Instagram, TikTok, and YouTube use it only when `customThumbnail` is `true`. WhatsApp, Telegram, and Pinterest use it whenever it is set."
              },
              "url": {
                "type": "string",
                "description": "Public URL of the file. The platform downloads it when the post is published, so it has to stay reachable until then. Files in Repliz Storage work everywhere."
              }
            },
            "required": [
              "type",
              "url"
            ]
          }
        },
        "meta": {
          "type": "object",
          "description": "The shared link of a `link` post, where it is required. Other types can leave it out.",
          "properties": {
            "title": {
              "type": "string",
              "description": "Preview title, shown in Repliz. Get Link Metadata returns it for a URL."
            },
            "description": {
              "type": "string",
              "description": "Preview description, shown in Repliz."
            },
            "url": {
              "type": "string",
              "description": "The page to share. Facebook builds the preview card from this page itself."
            }
          },
          "required": [
            "url"
          ]
        },
        "additionalInfo": {
          "type": "object",
          "description": "Options that only some platforms have, such as music, privacy, or the channel to post to. Required for Pinterest, which needs `additionalInfo.channel`.",
          "properties": {
            "isAiGenerated": {
              "type": "boolean",
              "description": "TikTok `video`, YouTube `video`, Facebook `reel`, Pinterest, Threads, and Instagram. Declares that the post was made or changed with AI, with each platform own label. On Threads..."
            },
            "isDraft": {
              "type": "boolean",
              "description": "TikTok and Facebook. `true` saves the post as a draft instead of publishing it, to finish and publish yourself. TikTok sends it to the creator TikTok inbox and the schedule `pos..."
            },
            "isAutoAddMusic": {
              "type": "boolean",
              "description": "TikTok `image` and `album`. `true` lets TikTok add a recommended track to the photo post. Ignored when `music.id` is set. Default `false`."
            },
            "isCommentDisabled": {
              "type": "boolean",
              "description": "TikTok `video`, `image`, and `album`. `true` turns off comments on the post. Ignored for a draft. Default `false`."
            },
            "isDuetDisabled": {
              "type": "boolean",
              "description": "TikTok `video`. `true` turns off Duet for the video. Ignored for a draft. Default `false`."
            },
            "isStitchDisabled": {
              "type": "boolean",
              "description": "TikTok `video`. `true` turns off Stitch for the video. Ignored for a draft. Default `false`."
            },
            "firstComment": {
              "type": "string",
              "description": "A comment the account posts on its own post right after it is published. Facebook, Instagram, LinkedIn, YouTube, and TikTok, not on a `story`, a TikTok or Facebook draft, or a Y..."
            },
            "isShareToFeed": {
              "type": "boolean",
              "description": "Instagram `video` and `reel`. `true` also shows the Reel on the profile grid. `false` keeps it in the Reels tab only."
            },
            "privacy": {
              "type": "string",
              "enum": [
                "",
                "public",
                "unlisted",
                "private"
              ],
              "description": "YouTube `video`. Who can watch the video: `public` for everyone, `unlisted` for people with the link, `private` for the channel owner only. Empty or left out is `public`. A `pri..."
            },
            "isMadeForKids": {
              "type": "boolean",
              "description": "YouTube `video`. `true` declares the video as made for kids (COPPA). YouTube then turns off its comments, so `firstComment` is not posted on it. `false` or left out sends no aud..."
            },
            "trialParams": {
              "type": "object",
              "description": "Instagram `video` and `reel`. Posts the Reel as a trial reel, shown to non-followers first. Leave it out for a regular Reel.",
              "properties": {
                "graduationStrategy": {
                  "type": "string",
                  "enum": [
                    "",
                    "MANUAL",
                    "SS_PERFORMANCE"
                  ],
                  "description": "`MANUAL`: you share it with your followers yourself from the Instagram app. `SS_PERFORMANCE`: Instagram shares it with your followers automatically if it performs well. An empty..."
                }
              },
              "required": [
                "graduationStrategy"
              ]
            },
            "poll": {
              "type": "object",
              "description": "A poll on the post. `description` is its question, so it is required. `text` on WhatsApp (a channel or a group, not a status), Telegram (a channel or a group, not a story), Thre...",
              "properties": {
                "options": {
                  "description": "The options people vote on, 2 or more and all different. Instagram, Threads, and X take up to 4 options of 25 characters, LinkedIn up to 4 of 30, WhatsApp and Telegram up to 12 ...",
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                },
                "isDurationExtended": {
                  "type": "boolean",
                  "description": "Instagram. `true` keeps the poll open with no end. `false` or left out closes it 3 days after the post is published."
                },
                "isMultipleAnswer": {
                  "type": "boolean",
                  "description": "WhatsApp and Telegram. `true` lets people pick more than one option. Default `false`."
                },
                "durationDays": {
                  "type": "number",
                  "enum": [
                    1,
                    3,
                    7
                  ],
                  "description": "X (Twitter) and LinkedIn. Days the poll stays open after the post is published, `3` when left out."
                }
              },
              "required": [
                "options"
              ]
            },
            "collaborators": {
              "description": "Instagram `image`, `video`, `reel`, and `album`. Usernames, without `@`, invited to co-author the post. Up to 3. The post shows on their profile once they accept.",
              "type": "array",
              "items": {
                "type": "string"
              }
            },
            "music": {
              "type": "object",
              "description": "TikTok, and Instagram `video` and `reel` for accounts with music and research turned on. A track to put on the post, from the platform of the account. Leave `id` empty for no tr...",
              "properties": {
                "id": {
                  "type": "string",
                  "description": "TikTok music ID, from Get TikTok Music, or Instagram audio ID, from Get Instagram Audio. Besides the volume it is the only field sent to the platform. Leave it empty for no track."
                },
                "artist": {
                  "type": "string",
                  "description": "Artist name, shown in Repliz."
                },
                "name": {
                  "type": "string",
                  "description": "Track name, shown in Repliz."
                },
                "thumbnail": {
                  "type": "string",
                  "description": "Track cover image URL, shown in Repliz."
                },
                "volume": {
                  "type": "object",
                  "description": "How loud the track and the video own sound are, for `video` and `reel` only. TikTok photo posts play the track at TikTok default volume.",
                  "properties": {
                    "video": {
                      "type": "number",
                      "minimum": 0,
                      "maximum": 100,
                      "description": "Volume of the video original sound in percent, `0` to mute it. The dashboard sends `50`. Left out, the platform gets `100`. Instagram takes `1` to `100`, so `0` is sent as `1`."
                    },
                    "music": {
                      "type": "number",
                      "minimum": 0,
                      "maximum": 100,
                      "description": "Track volume in percent, `0` to mute it. The dashboard sends `100`. Left out, TikTok gets `50` and Instagram `100`. Instagram takes `1` to `100`, so `0` is sent as `1`."
                    }
                  }
                }
              },
              "required": [
                "id"
              ]
            },
            "products": {
              "description": "Shopee. Products tagged on the video, from Get Shopee Product.",
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "id": {
                    "type": "string",
                    "description": "Shopee item ID, the `id` from Get Shopee Product. Sent to Shopee with `name`."
                  },
                  "name": {
                    "type": "string",
                    "description": "Product name."
                  },
                  "thumbnail": {
                    "type": "string",
                    "description": "Product image URL, shown in Repliz."
                  },
                  "currency": {
                    "type": "string",
                    "description": "Currency code of `price`, shown in Repliz."
                  },
                  "price": {
                    "type": "number",
                    "description": "Product price, shown in Repliz."
                  }
                },
                "required": [
                  "id",
                  "name"
                ]
              }
            },
            "tags": {
              "description": "YouTube. Search tags for the video. All tags together cannot exceed 500 characters.",
              "type": "array",
              "items": {
                "type": "string"
              }
            },
            "mentions": {
              "description": "Instagram `story`. Usernames, without `@`, mentioned in the story. Up to 3.",
              "type": "array",
              "items": {
                "type": "string"
              }
            },
            "targetCountries": {
              "description": "Facebook `text`, `image`, `video`, `album`, and `link`. Shows the post only to people in these countries, as ISO 3166-1 alpha-2 codes. Leave it empty to show it everywhere.",
              "type": "array",
              "items": {
                "type": "string"
              }
            },
            "channel": {
              "type": "object",
              "description": "WhatsApp, Telegram, and Pinterest. Where the post goes: a WhatsApp Channel or group, a Telegram channel or group, or a Pinterest board. Required for Pinterest. Without it, Whats...",
              "properties": {
                "id": {
                  "type": "string",
                  "description": "ID of the channel, group, or board, from Get WhatsApp Channel, Get Telegram Channel, or Get Pinterest Board. On WhatsApp, its ending decides where the post goes: `@newsletter` f..."
                },
                "name": {
                  "type": "string",
                  "description": "Name of the channel, group, or board, shown in Repliz."
                },
                "picture": {
                  "type": "string",
                  "description": "Its picture, shown in Repliz: a URL on WhatsApp and Pinterest, a `data:` URI on Telegram. Can be empty."
                },
                "type": {
                  "type": "string",
                  "enum": [
                    "channel",
                    "group",
                    "board"
                  ],
                  "description": "`channel` or `group`, or `board` on Pinterest. On Telegram, this decides where the post goes, because channel and supergroup IDs look the same. Pinterest needs `board`."
                }
              },
              "required": [
                "id",
                "type"
              ]
            },
            "link": {
              "type": "string",
              "description": "Pinterest. The page the pin opens when someone taps it, for example `https://repliz.com`."
            },
            "textAttachment": {
              "type": "object",
              "description": "Threads `text`. A long text attached under the post, read like an article. Each reply of a thread can have its own in `replies[].textAttachment`.",
              "properties": {
                "text": {
                  "type": "string",
                  "maxLength": 10000,
                  "description": "The long text attached under the post, up to 10,000 characters. Leave it empty for no attachment."
                },
                "link": {
                  "type": "string",
                  "description": "A link shown at the end of the attachment. A post can have at most 5 links, counting the ones in `description`."
                }
              }
            },
            "quotePost": {
              "type": "object",
              "description": "Threads. Quotes another public Threads post in this post, not in its replies. Only `id` is required, the `id` of a post from the Research API. Repliz checks the post when the sc...",
              "properties": {
                "id": {
                  "type": "string",
                  "description": "ID of the Threads post to quote: the `id` of a post from the Research API, such as Search Content Threads or Search Content User Threads. The only required field."
                },
                "url": {
                  "type": "string",
                  "description": "Link to the quoted post, shown in Repliz. Repliz reads it from Threads when the schedule is saved."
                },
                "username": {
                  "type": "string",
                  "description": "Username of the quoted post, shown in Repliz. Repliz reads it from Threads when the schedule is saved."
                },
                "text": {
                  "type": "string",
                  "description": "Text of the quoted post, shown in Repliz. Repliz reads it from Threads when the schedule is saved."
                },
                "picture": {
                  "type": "string",
                  "description": "Profile picture of the quoted post author, shown in Repliz. Repliz reads it from Threads when the schedule is saved."
                },
                "thumbnail": {
                  "type": "string",
                  "description": "Image or video thumbnail of the quoted post, shown in Repliz. Repliz reads it from Threads when the schedule is saved."
                }
              },
              "required": [
                "id"
              ]
            },
            "postType": {
              "type": "string",
              "enum": [
                "standard",
                "event",
                "offer"
              ],
              "description": "Business Profile. The kind of post: `standard` (an update), `event` or `offer`. An event or offer needs `title` as its name and `event` for its dates. Default `standard`."
            },
            "event": {
              "type": "object",
              "description": "Business Profile `event` and `offer`. When the event or offer runs. Required for both.",
              "properties": {
                "startAt": {
                  "type": "string",
                  "description": "When the event or offer starts, as `YYYY-MM-DDTHH:mm` in the local time of the business, with no time zone."
                },
                "endAt": {
                  "type": "string",
                  "description": "When the event or offer ends, as `YYYY-MM-DDTHH:mm` in the local time of the business, with no time zone. Must be after `startAt`."
                }
              },
              "required": [
                "startAt",
                "endAt"
              ]
            },
            "offer": {
              "type": "object",
              "description": "Business Profile `offer`. Coupon code, link and terms shown with the offer, all optional.",
              "properties": {
                "couponCode": {
                  "type": "string",
                  "description": "Coupon code shown with the offer."
                },
                "redeemUrl": {
                  "type": "string",
                  "description": "Link where the offer can be redeemed online."
                },
                "terms": {
                  "type": "string",
                  "description": "Terms and conditions of the offer."
                }
              }
            },
            "button": {
              "type": "object",
              "description": "Business Profile `standard` and `event`. A button under the post. An offer has no button.",
              "properties": {
                "type": {
                  "type": "string",
                  "enum": [
                    "book",
                    "order",
                    "shop",
                    "learn_more",
                    "sign_up",
                    "call"
                  ],
                  "description": "Label of the button: `book` (Book), `order` (Order online), `shop` (Buy), `learn_more` (Learn more), `sign_up` (Sign up) or `call` (Call now)."
                },
                "url": {
                  "type": "string",
                  "description": "The page the button opens. Required for every type except `call`, which calls the phone number of the Business Profile."
                }
              },
              "required": [
                "type"
              ]
            }
          }
        },
        "replies": {
          "description": "Threads and X (Twitter) only: posts added under the main post as a thread, in order. Other platforms reject it with `400`, so send `[]`.",
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "title": {
                "type": "string",
                "description": "Not used. Send `\"\"`."
              },
              "description": {
                "type": "string",
                "description": "Text of the reply. Required for `text`."
              },
              "topic": {
                "type": "string",
                "description": "Threads topic tag of the reply."
              },
              "type": {
                "type": "string",
                "enum": [
                  "text",
                  "image",
                  "video",
                  "album"
                ],
                "description": "`text`, `image`, `video`, or `album`."
              },
              "medias": {
                "description": "Media objects, with the same rules as the main post. Send `[]` for `text`.",
                "type": "array",
                "items": {
                  "type": "object",
                  "properties": {
                    "alt": {
                      "type": "string",
                      "description": "Alt text that describes the image for screen readers. Read by Instagram (`image` and `album`) and Pinterest (cut to 500 characters)."
                    },
                    "customThumbnail": {
                      "type": "boolean",
                      "description": "`true` makes Facebook, Instagram, TikTok, and YouTube use `thumbnail` as the video cover. Otherwise the platform picks one. Default `false`."
                    },
                    "type": {
                      "type": "string",
                      "enum": [
                        "image",
                        "video",
                        "document"
                      ],
                      "description": "`image`, `video`, or `document` (a PDF, LinkedIn `document` only)."
                    },
                    "thumbnail": {
                      "type": "string",
                      "description": "Cover image URL for a video. Facebook, Instagram, TikTok, and YouTube use it only when `customThumbnail` is `true`. WhatsApp, Telegram, and Pinterest use it whenever it is set."
                    },
                    "url": {
                      "type": "string",
                      "description": "Public URL of the file. The platform downloads it when the post is published, so it has to stay reachable until then. Files in Repliz Storage work everywhere."
                    }
                  },
                  "required": [
                    "type",
                    "url"
                  ]
                }
              },
              "textAttachment": {
                "type": "object",
                "description": "Threads `text` replies. A long text attached under the reply, read like an article, with the same rules as `additionalInfo.textAttachment` of the main post. Other types and X (T...",
                "properties": {
                  "text": {
                    "type": "string",
                    "maxLength": 10000,
                    "description": "The long text attached under the post, up to 10,000 characters. Leave it empty for no attachment."
                  },
                  "link": {
                    "type": "string",
                    "description": "A link shown at the end of the attachment. A post can have at most 5 links, counting the ones in `description`."
                  }
                }
              },
              "delay": {
                "type": "number",
                "minimum": 0,
                "maximum": 1440,
                "description": "Minutes to wait after the post before it (the main post for the first reply) is published. `0` or left out posts it right away. It can't be less than the `delay` of the reply be..."
              }
            },
            "required": [
              "description",
              "type",
              "medias"
            ]
          }
        },
        "scheduleAt": {
          "format": "date-time",
          "type": "string",
          "description": "When to publish, as an ISO 8601 date and time with a time zone, for example `2026-06-01T12:00:00.000Z`. Due schedules are picked up every minute, so a time in the past is publis..."
        },
        "templateId": {
          "type": "string",
          "description": "ID of an automation template, the `_id` from Get Template. Its configuration is copied into the schedule when it is saved and set on the post after it is published. Not applied ..."
        },
        "accountId": {
          "type": "string",
          "description": "ID of the connected account to post to, the `_id` from Get Account. Its platform decides which fields are read. One schedule posts to one account, so create one for each account."
        }
      },
      "required": [
        "description",
        "type",
        "medias",
        "scheduleAt",
        "accountId"
      ]
    }
  },
  {
    "name": "repliz_get_schedule_by_scheduleid",
    "description": "API Get One Schedule — (GET /public/schedule/{scheduleId}) — Retrieve detailed information of a specific schedule. This endpoint is used to get complete data of a scheduled post, including content, platform, and execution details. Paramet...",
    "method": "GET",
    "path": "/public/schedule/{scheduleId}",
    "pathParams": [
      "scheduleId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "scheduleId": {
          "type": "string",
          "description": "ID of the schedule, the `scheduleId` returned by Create Schedule or the `_id` from Get Schedule."
        }
      },
      "required": [
        "scheduleId"
      ]
    }
  },
  {
    "name": "repliz_update_schedule_by_scheduleid",
    "description": "API Update Schedule — (PUT /public/schedule/{scheduleId}) — Update an existing scheduled post. This endpoint is used to modify scheduled content, including its content, schedule time, or target platform. Supported Post Types: - Text → Fa...",
    "method": "PUT",
    "path": "/public/schedule/{scheduleId}",
    "pathParams": [
      "scheduleId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "title",
        "title"
      ],
      [
        "description",
        "description"
      ],
      [
        "topic",
        "topic"
      ],
      [
        "type",
        "type"
      ],
      [
        "medias",
        "medias"
      ],
      [
        "meta",
        "meta"
      ],
      [
        "additionalInfo",
        "additionalInfo"
      ],
      [
        "replies",
        "replies"
      ],
      [
        "scheduleAt",
        "scheduleAt"
      ],
      [
        "templateId",
        "templateId"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "scheduleId": {
          "type": "string",
          "description": "ID of the schedule, the `scheduleId` returned by Create Schedule or the `_id` from Get Schedule."
        },
        "title": {
          "type": "string",
          "description": "Title of the post. Read by YouTube (video title, which YouTube needs), Facebook `video`, TikTok `image` and `album` (up to 90 characters), Pinterest (pin title, cut to 100 chara..."
        },
        "description": {
          "type": "string",
          "description": "The caption, or the post text for `text`, where it is required. YouTube uses it as the video description and Pinterest as the pin description, cut to 800 characters. Shopee need..."
        },
        "topic": {
          "type": "string",
          "description": "Threads only: the topic tag shown on the post, for example `Social Media`. Send `\"\"` for other platforms."
        },
        "type": {
          "type": "string",
          "enum": [
            "text",
            "image",
            "video",
            "reel",
            "album",
            "link",
            "story",
            "document"
          ],
          "description": "The kind of post: `text`, `image`, `video`, `reel`, `album`, `link`, `story`, or `document`. It decides which `medias` are needed. `document` is LinkedIn only."
        },
        "medias": {
          "description": "The images, videos, or document of the post. `text` needs none, so send `[]`. `image` and `link` need 1 image, `video` and `reel` 1 video, `album` 2 or more, `story` 1 image or ...",
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "alt": {
                "type": "string",
                "description": "Alt text that describes the image for screen readers. Read by Instagram (`image` and `album`) and Pinterest (cut to 500 characters)."
              },
              "customThumbnail": {
                "type": "boolean",
                "description": "`true` makes Facebook, Instagram, TikTok, and YouTube use `thumbnail` as the video cover. Otherwise the platform picks one. Default `false`."
              },
              "type": {
                "type": "string",
                "enum": [
                  "image",
                  "video",
                  "document"
                ],
                "description": "`image`, `video`, or `document` (a PDF, LinkedIn `document` only)."
              },
              "thumbnail": {
                "type": "string",
                "description": "Cover image URL for a video. Facebook, Instagram, TikTok, and YouTube use it only when `customThumbnail` is `true`. WhatsApp, Telegram, and Pinterest use it whenever it is set."
              },
              "url": {
                "type": "string",
                "description": "Public URL of the file. The platform downloads it when the post is published, so it has to stay reachable until then. Files in Repliz Storage work everywhere."
              }
            },
            "required": [
              "type",
              "url"
            ]
          }
        },
        "meta": {
          "type": "object",
          "description": "The shared link of a `link` post, where it is required. Other types can leave it out.",
          "properties": {
            "title": {
              "type": "string",
              "description": "Preview title, shown in Repliz. Get Link Metadata returns it for a URL."
            },
            "description": {
              "type": "string",
              "description": "Preview description, shown in Repliz."
            },
            "url": {
              "type": "string",
              "description": "The page to share. Facebook builds the preview card from this page itself."
            }
          },
          "required": [
            "url"
          ]
        },
        "additionalInfo": {
          "type": "object",
          "description": "Options that only some platforms have, such as music, privacy, or the channel to post to. Required for Pinterest, which needs `additionalInfo.channel`.",
          "properties": {
            "isAiGenerated": {
              "type": "boolean",
              "description": "TikTok `video`, YouTube `video`, Facebook `reel`, Pinterest, Threads, and Instagram. Declares that the post was made or changed with AI, with each platform own label. On Threads..."
            },
            "isDraft": {
              "type": "boolean",
              "description": "TikTok and Facebook. `true` saves the post as a draft instead of publishing it, to finish and publish yourself. TikTok sends it to the creator TikTok inbox and the schedule `pos..."
            },
            "isAutoAddMusic": {
              "type": "boolean",
              "description": "TikTok `image` and `album`. `true` lets TikTok add a recommended track to the photo post. Ignored when `music.id` is set. Default `false`."
            },
            "isCommentDisabled": {
              "type": "boolean",
              "description": "TikTok `video`, `image`, and `album`. `true` turns off comments on the post. Ignored for a draft. Default `false`."
            },
            "isDuetDisabled": {
              "type": "boolean",
              "description": "TikTok `video`. `true` turns off Duet for the video. Ignored for a draft. Default `false`."
            },
            "isStitchDisabled": {
              "type": "boolean",
              "description": "TikTok `video`. `true` turns off Stitch for the video. Ignored for a draft. Default `false`."
            },
            "firstComment": {
              "type": "string",
              "description": "A comment the account posts on its own post right after it is published. Facebook, Instagram, LinkedIn, YouTube, and TikTok, not on a `story`, a TikTok or Facebook draft, or a Y..."
            },
            "isShareToFeed": {
              "type": "boolean",
              "description": "Instagram `video` and `reel`. `true` also shows the Reel on the profile grid. `false` keeps it in the Reels tab only."
            },
            "privacy": {
              "type": "string",
              "enum": [
                "",
                "public",
                "unlisted",
                "private"
              ],
              "description": "YouTube `video`. Who can watch the video: `public` for everyone, `unlisted` for people with the link, `private` for the channel owner only. Empty or left out is `public`. A `pri..."
            },
            "isMadeForKids": {
              "type": "boolean",
              "description": "YouTube `video`. `true` declares the video as made for kids (COPPA). YouTube then turns off its comments, so `firstComment` is not posted on it. `false` or left out sends no aud..."
            },
            "trialParams": {
              "type": "object",
              "description": "Instagram `video` and `reel`. Posts the Reel as a trial reel, shown to non-followers first. Leave it out for a regular Reel.",
              "properties": {
                "graduationStrategy": {
                  "type": "string",
                  "enum": [
                    "",
                    "MANUAL",
                    "SS_PERFORMANCE"
                  ],
                  "description": "`MANUAL`: you share it with your followers yourself from the Instagram app. `SS_PERFORMANCE`: Instagram shares it with your followers automatically if it performs well. An empty..."
                }
              },
              "required": [
                "graduationStrategy"
              ]
            },
            "poll": {
              "type": "object",
              "description": "A poll on the post. `description` is its question, so it is required. `text` on WhatsApp (a channel or a group, not a status), Telegram (a channel or a group, not a story), Thre...",
              "properties": {
                "options": {
                  "description": "The options people vote on, 2 or more and all different. Instagram, Threads, and X take up to 4 options of 25 characters, LinkedIn up to 4 of 30, WhatsApp and Telegram up to 12 ...",
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                },
                "isDurationExtended": {
                  "type": "boolean",
                  "description": "Instagram. `true` keeps the poll open with no end. `false` or left out closes it 3 days after the post is published."
                },
                "isMultipleAnswer": {
                  "type": "boolean",
                  "description": "WhatsApp and Telegram. `true` lets people pick more than one option. Default `false`."
                },
                "durationDays": {
                  "type": "number",
                  "enum": [
                    1,
                    3,
                    7
                  ],
                  "description": "X (Twitter) and LinkedIn. Days the poll stays open after the post is published, `3` when left out."
                }
              },
              "required": [
                "options"
              ]
            },
            "collaborators": {
              "description": "Instagram `image`, `video`, `reel`, and `album`. Usernames, without `@`, invited to co-author the post. Up to 3. The post shows on their profile once they accept.",
              "type": "array",
              "items": {
                "type": "string"
              }
            },
            "music": {
              "type": "object",
              "description": "TikTok, and Instagram `video` and `reel` for accounts with music and research turned on. A track to put on the post, from the platform of the account. Leave `id` empty for no tr...",
              "properties": {
                "id": {
                  "type": "string",
                  "description": "TikTok music ID, from Get TikTok Music, or Instagram audio ID, from Get Instagram Audio. Besides the volume it is the only field sent to the platform. Leave it empty for no track."
                },
                "artist": {
                  "type": "string",
                  "description": "Artist name, shown in Repliz."
                },
                "name": {
                  "type": "string",
                  "description": "Track name, shown in Repliz."
                },
                "thumbnail": {
                  "type": "string",
                  "description": "Track cover image URL, shown in Repliz."
                },
                "volume": {
                  "type": "object",
                  "description": "How loud the track and the video own sound are, for `video` and `reel` only. TikTok photo posts play the track at TikTok default volume.",
                  "properties": {
                    "video": {
                      "type": "number",
                      "minimum": 0,
                      "maximum": 100,
                      "description": "Volume of the video original sound in percent, `0` to mute it. The dashboard sends `50`. Left out, the platform gets `100`. Instagram takes `1` to `100`, so `0` is sent as `1`."
                    },
                    "music": {
                      "type": "number",
                      "minimum": 0,
                      "maximum": 100,
                      "description": "Track volume in percent, `0` to mute it. The dashboard sends `100`. Left out, TikTok gets `50` and Instagram `100`. Instagram takes `1` to `100`, so `0` is sent as `1`."
                    }
                  }
                }
              },
              "required": [
                "id"
              ]
            },
            "products": {
              "description": "Shopee. Products tagged on the video, from Get Shopee Product.",
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "id": {
                    "type": "string",
                    "description": "Shopee item ID, the `id` from Get Shopee Product. Sent to Shopee with `name`."
                  },
                  "name": {
                    "type": "string",
                    "description": "Product name."
                  },
                  "thumbnail": {
                    "type": "string",
                    "description": "Product image URL, shown in Repliz."
                  },
                  "currency": {
                    "type": "string",
                    "description": "Currency code of `price`, shown in Repliz."
                  },
                  "price": {
                    "type": "number",
                    "description": "Product price, shown in Repliz."
                  }
                },
                "required": [
                  "id",
                  "name"
                ]
              }
            },
            "tags": {
              "description": "YouTube. Search tags for the video. All tags together cannot exceed 500 characters.",
              "type": "array",
              "items": {
                "type": "string"
              }
            },
            "mentions": {
              "description": "Instagram `story`. Usernames, without `@`, mentioned in the story. Up to 3.",
              "type": "array",
              "items": {
                "type": "string"
              }
            },
            "targetCountries": {
              "description": "Facebook `text`, `image`, `video`, `album`, and `link`. Shows the post only to people in these countries, as ISO 3166-1 alpha-2 codes. Leave it empty to show it everywhere.",
              "type": "array",
              "items": {
                "type": "string"
              }
            },
            "channel": {
              "type": "object",
              "description": "WhatsApp, Telegram, and Pinterest. Where the post goes: a WhatsApp Channel or group, a Telegram channel or group, or a Pinterest board. Required for Pinterest. Without it, Whats...",
              "properties": {
                "id": {
                  "type": "string",
                  "description": "ID of the channel, group, or board, from Get WhatsApp Channel, Get Telegram Channel, or Get Pinterest Board. On WhatsApp, its ending decides where the post goes: `@newsletter` f..."
                },
                "name": {
                  "type": "string",
                  "description": "Name of the channel, group, or board, shown in Repliz."
                },
                "picture": {
                  "type": "string",
                  "description": "Its picture, shown in Repliz: a URL on WhatsApp and Pinterest, a `data:` URI on Telegram. Can be empty."
                },
                "type": {
                  "type": "string",
                  "enum": [
                    "channel",
                    "group",
                    "board"
                  ],
                  "description": "`channel` or `group`, or `board` on Pinterest. On Telegram, this decides where the post goes, because channel and supergroup IDs look the same. Pinterest needs `board`."
                }
              },
              "required": [
                "id",
                "type"
              ]
            },
            "link": {
              "type": "string",
              "description": "Pinterest. The page the pin opens when someone taps it, for example `https://repliz.com`."
            },
            "textAttachment": {
              "type": "object",
              "description": "Threads `text`. A long text attached under the post, read like an article. Each reply of a thread can have its own in `replies[].textAttachment`.",
              "properties": {
                "text": {
                  "type": "string",
                  "maxLength": 10000,
                  "description": "The long text attached under the post, up to 10,000 characters. Leave it empty for no attachment."
                },
                "link": {
                  "type": "string",
                  "description": "A link shown at the end of the attachment. A post can have at most 5 links, counting the ones in `description`."
                }
              }
            },
            "quotePost": {
              "type": "object",
              "description": "Threads. Quotes another public Threads post in this post, not in its replies. Only `id` is required, the `id` of a post from the Research API. Repliz checks the post when the sc...",
              "properties": {
                "id": {
                  "type": "string",
                  "description": "ID of the Threads post to quote: the `id` of a post from the Research API, such as Search Content Threads or Search Content User Threads. The only required field."
                },
                "url": {
                  "type": "string",
                  "description": "Link to the quoted post, shown in Repliz. Repliz reads it from Threads when the schedule is saved."
                },
                "username": {
                  "type": "string",
                  "description": "Username of the quoted post, shown in Repliz. Repliz reads it from Threads when the schedule is saved."
                },
                "text": {
                  "type": "string",
                  "description": "Text of the quoted post, shown in Repliz. Repliz reads it from Threads when the schedule is saved."
                },
                "picture": {
                  "type": "string",
                  "description": "Profile picture of the quoted post author, shown in Repliz. Repliz reads it from Threads when the schedule is saved."
                },
                "thumbnail": {
                  "type": "string",
                  "description": "Image or video thumbnail of the quoted post, shown in Repliz. Repliz reads it from Threads when the schedule is saved."
                }
              },
              "required": [
                "id"
              ]
            },
            "postType": {
              "type": "string",
              "enum": [
                "standard",
                "event",
                "offer"
              ],
              "description": "Business Profile. The kind of post: `standard` (an update), `event` or `offer`. An event or offer needs `title` as its name and `event` for its dates. Default `standard`."
            },
            "event": {
              "type": "object",
              "description": "Business Profile `event` and `offer`. When the event or offer runs. Required for both.",
              "properties": {
                "startAt": {
                  "type": "string",
                  "description": "When the event or offer starts, as `YYYY-MM-DDTHH:mm` in the local time of the business, with no time zone."
                },
                "endAt": {
                  "type": "string",
                  "description": "When the event or offer ends, as `YYYY-MM-DDTHH:mm` in the local time of the business, with no time zone. Must be after `startAt`."
                }
              },
              "required": [
                "startAt",
                "endAt"
              ]
            },
            "offer": {
              "type": "object",
              "description": "Business Profile `offer`. Coupon code, link and terms shown with the offer, all optional.",
              "properties": {
                "couponCode": {
                  "type": "string",
                  "description": "Coupon code shown with the offer."
                },
                "redeemUrl": {
                  "type": "string",
                  "description": "Link where the offer can be redeemed online."
                },
                "terms": {
                  "type": "string",
                  "description": "Terms and conditions of the offer."
                }
              }
            },
            "button": {
              "type": "object",
              "description": "Business Profile `standard` and `event`. A button under the post. An offer has no button.",
              "properties": {
                "type": {
                  "type": "string",
                  "enum": [
                    "book",
                    "order",
                    "shop",
                    "learn_more",
                    "sign_up",
                    "call"
                  ],
                  "description": "Label of the button: `book` (Book), `order` (Order online), `shop` (Buy), `learn_more` (Learn more), `sign_up` (Sign up) or `call` (Call now)."
                },
                "url": {
                  "type": "string",
                  "description": "The page the button opens. Required for every type except `call`, which calls the phone number of the Business Profile."
                }
              },
              "required": [
                "type"
              ]
            }
          }
        },
        "replies": {
          "description": "Threads and X (Twitter) only: posts added under the main post as a thread, in order. Other platforms reject it with `400`, so send `[]`.",
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "title": {
                "type": "string",
                "description": "Not used. Send `\"\"`."
              },
              "description": {
                "type": "string",
                "description": "Text of the reply. Required for `text`."
              },
              "topic": {
                "type": "string",
                "description": "Threads topic tag of the reply."
              },
              "type": {
                "type": "string",
                "enum": [
                  "text",
                  "image",
                  "video",
                  "album"
                ],
                "description": "`text`, `image`, `video`, or `album`."
              },
              "medias": {
                "description": "Media objects, with the same rules as the main post. Send `[]` for `text`.",
                "type": "array",
                "items": {
                  "type": "object",
                  "properties": {
                    "alt": {
                      "type": "string",
                      "description": "Alt text that describes the image for screen readers. Read by Instagram (`image` and `album`) and Pinterest (cut to 500 characters)."
                    },
                    "customThumbnail": {
                      "type": "boolean",
                      "description": "`true` makes Facebook, Instagram, TikTok, and YouTube use `thumbnail` as the video cover. Otherwise the platform picks one. Default `false`."
                    },
                    "type": {
                      "type": "string",
                      "enum": [
                        "image",
                        "video",
                        "document"
                      ],
                      "description": "`image`, `video`, or `document` (a PDF, LinkedIn `document` only)."
                    },
                    "thumbnail": {
                      "type": "string",
                      "description": "Cover image URL for a video. Facebook, Instagram, TikTok, and YouTube use it only when `customThumbnail` is `true`. WhatsApp, Telegram, and Pinterest use it whenever it is set."
                    },
                    "url": {
                      "type": "string",
                      "description": "Public URL of the file. The platform downloads it when the post is published, so it has to stay reachable until then. Files in Repliz Storage work everywhere."
                    }
                  },
                  "required": [
                    "type",
                    "url"
                  ]
                }
              },
              "textAttachment": {
                "type": "object",
                "description": "Threads `text` replies. A long text attached under the reply, read like an article, with the same rules as `additionalInfo.textAttachment` of the main post. Other types and X (T...",
                "properties": {
                  "text": {
                    "type": "string",
                    "maxLength": 10000,
                    "description": "The long text attached under the post, up to 10,000 characters. Leave it empty for no attachment."
                  },
                  "link": {
                    "type": "string",
                    "description": "A link shown at the end of the attachment. A post can have at most 5 links, counting the ones in `description`."
                  }
                }
              },
              "delay": {
                "type": "number",
                "minimum": 0,
                "maximum": 1440,
                "description": "Minutes to wait after the post before it (the main post for the first reply) is published. `0` or left out posts it right away. It can't be less than the `delay` of the reply be..."
              }
            },
            "required": [
              "description",
              "type",
              "medias"
            ]
          }
        },
        "scheduleAt": {
          "format": "date-time",
          "type": "string",
          "description": "When to publish, as an ISO 8601 date and time with a time zone, for example `2026-06-01T12:00:00.000Z`. Due schedules are picked up every minute, so a time in the past is publis..."
        },
        "templateId": {
          "type": "string",
          "description": "ID of an automation template, the `_id` from Get Template. Its configuration is copied into the schedule when it is saved and set on the post after it is published. Not applied ..."
        }
      },
      "required": [
        "scheduleId",
        "description",
        "type",
        "medias",
        "scheduleAt"
      ]
    }
  },
  {
    "name": "repliz_delete_schedule_by_scheduleid",
    "description": "API Remove Schedule — (DELETE /public/schedule/{scheduleId}) — Delete a scheduled post. This endpoint is used to remove a schedule so it will not be executed. Parameters: - scheduleId (string) — The unique identifier of the schedule Respons...",
    "method": "DELETE",
    "path": "/public/schedule/{scheduleId}",
    "pathParams": [
      "scheduleId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "scheduleId": {
          "type": "string",
          "description": "ID of the schedule, the `scheduleId` returned by Create Schedule or the `_id` from Get Schedule."
        }
      },
      "required": [
        "scheduleId"
      ]
    }
  },
  {
    "name": "repliz_update_schedule_by_scheduleid_retry",
    "description": "API Retry Schedule — (PUT /public/schedule/{scheduleId}/retry) — Retry a failed scheduled post. This endpoint is used to reprocess a schedule that previously failed to publish. It will attempt to execute the schedule again using the existing ...",
    "method": "PUT",
    "path": "/public/schedule/{scheduleId}/retry",
    "pathParams": [
      "scheduleId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "scheduleId": {
          "type": "string",
          "description": "ID of the schedule, the `scheduleId` returned by Create Schedule or the `_id` from Get Schedule."
        }
      },
      "required": [
        "scheduleId"
      ]
    }
  },
  {
    "name": "repliz_delete_schedule_mass",
    "description": "API Remove Schedules — (DELETE /public/schedule/mass) — Delete multiple scheduled posts. This endpoint is used to remove multiple schedules at once so they will not be executed. Parameters: - scheduleIds (string[]) — Array of schedul...",
    "method": "DELETE",
    "path": "/public/schedule/mass",
    "pathParams": [],
    "queryParams": [
      "scheduleIds"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "scheduleIds": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "IDs of the schedules to remove, at least one, sent as `scheduleIds[]=ID`. IDs that don't exist are skipped."
        }
      },
      "required": [
        "scheduleIds"
      ]
    }
  },
  {
    "name": "repliz_get_broadcast",
    "description": "API Get Broadcast — (GET /public/broadcast) — Retrieve the broadcasts, newest first. Each item has the `platform` and `accountId` it goes out from with `account`, `audience` (`unreplied` or `all`), `delay` (seconds between ...",
    "method": "GET",
    "path": "/public/broadcast",
    "pathParams": [],
    "queryParams": [
      "page",
      "limit",
      "accountIds",
      "status"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "page": {
          "minimum": 1,
          "type": "number",
          "description": "Page to return, starting from `1`. Newest broadcasts first."
        },
        "limit": {
          "minimum": 1,
          "maximum": 100,
          "type": "number",
          "description": "Items per page, for example `20`."
        },
        "accountIds": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Only return broadcasts of these accounts, as `_id`s from Get Account. Send each one as `accountIds[]=ID`."
        },
        "status": {
          "type": "string",
          "enum": [
            "process",
            "done",
            "canceled"
          ],
          "description": "`process`: still sending. `done`: every recipient was handled. `canceled`: stopped before the end. Every broadcast when left out."
        }
      },
      "required": [
        "page",
        "limit"
      ]
    }
  },
  {
    "name": "repliz_create_broadcast",
    "description": "API Create Broadcast — (POST /public/broadcast) — Send one message to many chats of a Facebook, Instagram, TikTok, or Telegram account, for example to follow up the chats nobody answered yet. Pick the chats from Get Broadcast A...",
    "method": "POST",
    "path": "/public/broadcast",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [
      [
        "accountId",
        "accountId"
      ],
      [
        "audience",
        "audience"
      ],
      [
        "delay",
        "delay"
      ],
      [
        "isAll",
        "isAll"
      ],
      [
        "chatIds",
        "chatIds"
      ],
      [
        "excludedChatIds",
        "excludedChatIds"
      ],
      [
        "text",
        "text"
      ],
      [
        "media",
        "media"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "accountId": {
          "type": "string",
          "description": "The Facebook, Instagram, TikTok, or Telegram account to send from, the `_id` from Get Account."
        },
        "audience": {
          "type": "string",
          "enum": [
            "unreplied",
            "all"
          ],
          "description": "The list the chats were picked from, as in Get Broadcast Audience. With `unreplied`, a chat answered before its turn is skipped."
        },
        "delay": {
          "type": "number",
          "enum": [
            5,
            10,
            15,
            30,
            60,
            120,
            300,
            600,
            900,
            1800,
            3600
          ],
          "description": "Seconds between two messages: `5`, `10`, `15`, `30`, `60`, `120`, `300`, `600`, `900`, `1800`, or `3600` (1 hour)."
        },
        "isAll": {
          "type": "boolean",
          "description": "`true` sends to the whole audience (its 1000 newest chats) except `excludedChatIds`, so the list doesn't have to be loaded first. Otherwise `chatIds` says who gets it."
        },
        "chatIds": {
          "description": "Chats to send to, as `_id`s from Get Broadcast Audience, up to 1000. Required unless `isAll` is `true`. Chats that no longer match the audience are left out.",
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        "excludedChatIds": {
          "description": "With `isAll`, the chats left out.",
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        "text": {
          "type": "string",
          "description": "The text, up to 1000 characters. Supports `{name}` and spintax. Required when there is no `media`."
        },
        "media": {
          "type": "object",
          "description": "An image or video sent after the text. Facebook, Instagram, and Telegram only.",
          "properties": {
            "type": {
              "type": "string",
              "enum": [
                "image",
                "video"
              ],
              "description": "`image` or `video`. Not available on TikTok."
            },
            "url": {
              "type": "string",
              "description": "Public URL of the file. The platform downloads it from here."
            },
            "thumbnail": {
              "type": "string",
              "description": "Preview shown in Repliz, and the video cover on Telegram. It is not sent on Facebook and Instagram."
            },
            "duration": {
              "type": "number",
              "description": "Video length in seconds."
            },
            "mimetype": {
              "type": "string",
              "description": "MIME type of the file, like `image/jpeg` or `video/mp4`."
            }
          },
          "required": [
            "type",
            "url",
            "mimetype"
          ]
        }
      },
      "required": [
        "accountId",
        "audience",
        "delay"
      ]
    }
  },
  {
    "name": "repliz_get_broadcast_audience",
    "description": "API Get Broadcast Audience — (GET /public/broadcast/audience) — List the chats of a Facebook, Instagram, TikTok, or Telegram account that a broadcast can go to now, newest first. `unreplied` lists the chats whose last message came from the o...",
    "method": "GET",
    "path": "/public/broadcast/audience",
    "pathParams": [],
    "queryParams": [
      "accountId",
      "audience",
      "page",
      "limit",
      "search"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "accountId": {
          "type": "string",
          "description": "The Facebook, Instagram, TikTok, or Telegram account to send from, the `_id` from Get Account."
        },
        "audience": {
          "type": "string",
          "enum": [
            "unreplied",
            "all"
          ],
          "description": "`unreplied`: chats whose last message came from the other person. `all`: every chat. On Facebook, Instagram, and TikTok only chats whose last message from the other person is le..."
        },
        "page": {
          "minimum": 1,
          "type": "number",
          "description": "Page to return, starting from `1`. Newest chats first, up to the 1000 newest."
        },
        "limit": {
          "minimum": 1,
          "maximum": 100,
          "type": "number",
          "description": "Items per page, for example `50`."
        },
        "search": {
          "type": "string",
          "description": "Matches the name of the person, case-insensitive. `total` still counts the whole audience."
        }
      },
      "required": [
        "accountId",
        "audience",
        "page",
        "limit"
      ]
    }
  },
  {
    "name": "repliz_get_broadcast_by_broadcastid",
    "description": "API Get One Broadcast — (GET /public/broadcast/{broadcastId}) — Retrieve one broadcast, in the same shape as an item of Get Broadcast. Ask again while `status` is `process` to follow its counts.",
    "method": "GET",
    "path": "/public/broadcast/{broadcastId}",
    "pathParams": [
      "broadcastId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "broadcastId": {
          "type": "string",
          "description": "ID of the broadcast, the `_id` from Get Broadcast or the `broadcastId` from Create Broadcast."
        }
      },
      "required": [
        "broadcastId"
      ]
    }
  },
  {
    "name": "repliz_delete_broadcast_by_broadcastid",
    "description": "API Remove Broadcast — (DELETE /public/broadcast/{broadcastId}) — Delete a broadcast that is `done` or `canceled`, with its list of recipients. The messages already sent stay in the chats. Cancel a broadcast that is still sending first (400).",
    "method": "DELETE",
    "path": "/public/broadcast/{broadcastId}",
    "pathParams": [
      "broadcastId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "broadcastId": {
          "type": "string",
          "description": "ID of the broadcast, the `_id` from Get Broadcast or the `broadcastId` from Create Broadcast."
        }
      },
      "required": [
        "broadcastId"
      ]
    }
  },
  {
    "name": "repliz_get_broadcast_by_broadcastid_recipient",
    "description": "API Get Broadcast Recipient — (GET /public/broadcast/{broadcastId}/recipient) — List the recipients of a broadcast in the order they are sent, with what happened to each one. Each item has the chat (`chatId`, `senderId`, `senderName`, `senderPicture`), `sta...",
    "method": "GET",
    "path": "/public/broadcast/{broadcastId}/recipient",
    "pathParams": [
      "broadcastId"
    ],
    "queryParams": [
      "page",
      "limit",
      "status"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "broadcastId": {
          "type": "string",
          "description": "ID of the broadcast, the `_id` from Get Broadcast or the `broadcastId` from Create Broadcast."
        },
        "page": {
          "minimum": 1,
          "type": "number",
          "description": "Page to return, starting from `1`. Recipients come in the order they are sent."
        },
        "limit": {
          "minimum": 1,
          "maximum": 100,
          "type": "number",
          "description": "Items per page, for example `50`."
        },
        "status": {
          "type": "string",
          "enum": [
            "pending",
            "queued",
            "sending",
            "sent",
            "skipped",
            "failed",
            "waiting"
          ],
          "description": "`pending` and `queued`: waiting for their turn. `sending`: being sent now. `waiting`: all three. `sent`, `skipped` (see `reason`), or `failed` (see `errorMessage`). Every recipi..."
        }
      },
      "required": [
        "broadcastId",
        "page",
        "limit"
      ]
    }
  },
  {
    "name": "repliz_update_broadcast_by_broadcastid_cancel",
    "description": "API Cancel Broadcast — (PUT /public/broadcast/{broadcastId}/cancel) — Stop a broadcast that is still sending. The chats that haven't got it yet are `skipped` with `reason` `canceled`, and the messages already sent stay in the chats. Returns 400 wh...",
    "method": "PUT",
    "path": "/public/broadcast/{broadcastId}/cancel",
    "pathParams": [
      "broadcastId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "broadcastId": {
          "type": "string",
          "description": "ID of the broadcast, the `_id` from Get Broadcast or the `broadcastId` from Create Broadcast."
        }
      },
      "required": [
        "broadcastId"
      ]
    }
  },
  {
    "name": "repliz_get_chat",
    "description": "API Get Chat — (GET /public/chat) — Retrieve a list of chats associated with your account. This endpoint returns all available chats including basic information such as last message, participant, and chat status. ...",
    "method": "GET",
    "path": "/public/chat",
    "pathParams": [],
    "queryParams": [
      "page",
      "limit",
      "status",
      "accountIds",
      "search"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "page": {
          "minimum": 1,
          "type": "number",
          "description": "Page to return, starting from `1`. Chats with the most recent message come first."
        },
        "limit": {
          "minimum": 1,
          "maximum": 100,
          "type": "number",
          "description": "Items per page, for example `20`. The response says how many pages there are in `totalPages`."
        },
        "status": {
          "type": "string",
          "enum": [
            "unread",
            "unreplied"
          ],
          "description": "`unread`: chats with unread messages. `unreplied`: chats whose last message came from the other person. Every chat when left out."
        },
        "accountIds": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Only return items of these accounts, as `_id`s from Get Account. Send each one as `accountIds[]=ID`. All accounts when left out."
        },
        "search": {
          "type": "string",
          "description": "Matches the name of the person or the text of the last message, case-insensitive."
        }
      },
      "required": [
        "page",
        "limit"
      ]
    }
  },
  {
    "name": "repliz_get_chat_by_chatid",
    "description": "API Get One Chat — (GET /public/chat/{chatId}) — Retrieve detailed information of a specific chat. This endpoint is used to get full chat details including participant data and chat metadata. It is commonly used when opening a...",
    "method": "GET",
    "path": "/public/chat/{chatId}",
    "pathParams": [
      "chatId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "chatId": {
          "type": "string",
          "description": "ID of the chat, the `_id` from Get Chat."
        }
      },
      "required": [
        "chatId"
      ]
    }
  },
  {
    "name": "repliz_get_chat_by_chatid_message",
    "description": "API Get Message — (GET /public/chat/{chatId}/message) — Retrieve messages from a specific chat. This endpoint returns a list of messages within a chat, including sender, content, and timestamp. It supports fetching message history fo...",
    "method": "GET",
    "path": "/public/chat/{chatId}/message",
    "pathParams": [
      "chatId"
    ],
    "queryParams": [
      "page",
      "limit"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "chatId": {
          "type": "string",
          "description": "ID of the chat, the `_id` from Get Chat."
        },
        "page": {
          "minimum": 1,
          "type": "number",
          "description": "Page to return, starting from `1`."
        },
        "limit": {
          "minimum": 1,
          "maximum": 100,
          "type": "number",
          "description": "Items per page, for example `20`. The response says how many pages there are in `totalPages`."
        }
      },
      "required": [
        "chatId",
        "page",
        "limit"
      ]
    }
  },
  {
    "name": "repliz_create_chat_by_chatid_message",
    "description": "API Send Message — (POST /public/chat/{chatId}/message) — Send a message to a specific chat. This endpoint is used to send a new message within a conversation. The message can include text or other supported content types. Parameters: ...",
    "method": "POST",
    "path": "/public/chat/{chatId}/message",
    "pathParams": [
      "chatId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "type",
        "type"
      ],
      [
        "text",
        "text"
      ],
      [
        "replyToMessageId",
        "replyToMessageId"
      ],
      [
        "image",
        "image"
      ],
      [
        "video",
        "video"
      ],
      [
        "audio",
        "audio"
      ],
      [
        "document",
        "document"
      ],
      [
        "button",
        "button"
      ],
      [
        "carousel",
        "carousel"
      ],
      [
        "quickReply",
        "quickReply"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "chatId": {
          "type": "string",
          "description": "ID of the chat, the `_id` from Get Chat."
        },
        "type": {
          "type": "string",
          "enum": [
            "text",
            "image",
            "video",
            "audio",
            "document",
            "button",
            "carousel",
            "quick_reply"
          ],
          "description": "Message type: `text`, `image`, `video`, `audio`, `document`, `button`, `carousel`, or `quick_reply`. It decides which of the other fields is read. `button`, `carousel`, and `qui..."
        },
        "text": {
          "type": "string",
          "description": "Message text, required for `text`. With `image`, `video`, or `document`, Telegram sends it as the caption."
        },
        "replyToMessageId": {
          "type": "string",
          "description": "Send this message as a reply to an earlier message in the same chat: its `messageId` from Get Message. The platform shows that message quoted above this one, and the response of..."
        },
        "image": {
          "type": "object",
          "description": "The image to send, required for `image`.",
          "properties": {
            "url": {
              "type": "string",
              "description": "Public URL of the image. The platform downloads it from here."
            },
            "thumbnail": {
              "type": "string",
              "description": "Smaller preview shown in Repliz. It is not sent to the platform or the recipient."
            },
            "mimetype": {
              "type": "string",
              "description": "MIME type of the image, like `image/jpeg` or `image/png`."
            }
          },
          "required": [
            "url",
            "mimetype"
          ]
        },
        "video": {
          "type": "object",
          "description": "The video to send, required for `video`.",
          "properties": {
            "url": {
              "type": "string",
              "description": "Public URL of the video file. MP4 is the safest choice."
            },
            "thumbnail": {
              "type": "string",
              "description": "Cover image URL. The Repliz inbox shows it, and Telegram uses it as the video cover. Without it, Telegram uses the first frame."
            },
            "duration": {
              "type": "number",
              "description": "Video length in seconds, greater than `0`."
            },
            "mimetype": {
              "type": "string",
              "description": "MIME type of the video, like `video/mp4`."
            }
          },
          "required": [
            "url",
            "duration",
            "mimetype"
          ]
        },
        "audio": {
          "type": "object",
          "description": "The audio file to send, required for `audio`.",
          "properties": {
            "url": {
              "type": "string",
              "description": "Public URL of the audio file. MP3 is the safest choice."
            },
            "duration": {
              "type": "number",
              "description": "Audio length in seconds."
            },
            "mimetype": {
              "type": "string",
              "description": "MIME type of the audio, like `audio/mpeg`."
            }
          },
          "required": [
            "url",
            "duration",
            "mimetype"
          ]
        },
        "document": {
          "type": "object",
          "description": "The file to send, required for `document`.",
          "properties": {
            "url": {
              "type": "string",
              "description": "Public URL of the file."
            },
            "name": {
              "type": "string",
              "description": "File name shown in the chat, like `repliz-guide.pdf`. On Telegram, its extension decides the file type."
            },
            "size": {
              "type": "number",
              "description": "File size in kilobytes (bytes ÷ 1000), greater than `0`. For example, a 245,760-byte file is `245.76`."
            },
            "mimetype": {
              "type": "string",
              "description": "MIME type of the file, like `application/pdf`."
            }
          },
          "required": [
            "url",
            "name",
            "size",
            "mimetype"
          ]
        },
        "button": {
          "type": "object",
          "description": "The text and its buttons, required for `button`. The text goes in `button.text`, not in `text`.",
          "properties": {
            "text": {
              "type": "string",
              "description": "Text above the buttons, up to 640 characters. With `image`, it is the card title, so keep it to 80 characters."
            },
            "image": {
              "type": "string",
              "description": "Public URL of an image. Turns the message into a card with this image on top."
            },
            "buttons": {
              "description": "1 to 3 buttons, `web_url` or `postback`.",
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "type": {
                    "type": "string",
                    "enum": [
                      "web_url",
                      "postback"
                    ],
                    "description": "`web_url` opens `url`. `postback` sends `payload` back to your webhook as a `postback` event when tapped."
                  },
                  "title": {
                    "type": "string",
                    "description": "Button label, up to 20 characters, like `Visit Repliz`."
                  },
                  "url": {
                    "type": "string",
                    "description": "The link opened when the button is tapped. Required for `web_url`."
                  },
                  "payload": {
                    "type": "string",
                    "maxLength": 1000,
                    "description": "Your own value, up to 1000 characters, sent back in `message.payload` of the `postback` webhook. Required for `postback`."
                  }
                },
                "required": [
                  "type",
                  "title"
                ]
              }
            }
          },
          "required": [
            "text",
            "buttons"
          ]
        },
        "carousel": {
          "type": "object",
          "description": "The cards to send, required for `carousel`.",
          "properties": {
            "elements": {
              "description": "1 to 10 cards, swiped sideways. Each card needs a `title` and at least one of `subtitle`, `image`, or `buttons`.",
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "title": {
                    "type": "string",
                    "description": "Card title, cut to 80 characters."
                  },
                  "subtitle": {
                    "type": "string",
                    "description": "Text under the title, cut to 80 characters."
                  },
                  "image": {
                    "type": "string",
                    "description": "Public URL of the card image."
                  },
                  "url": {
                    "type": "string",
                    "description": "The link opened when the card itself is tapped."
                  },
                  "buttons": {
                    "description": "Up to 3 buttons on this card, `web_url` or `postback`.",
                    "type": "array",
                    "items": {
                      "type": "object",
                      "properties": {
                        "type": {
                          "type": "string",
                          "enum": [
                            "web_url",
                            "postback"
                          ],
                          "description": "`web_url` opens `url`. `postback` sends `payload` back to your webhook as a `postback` event when tapped."
                        },
                        "title": {
                          "type": "string",
                          "description": "Button label, up to 20 characters, like `Visit Repliz`."
                        },
                        "url": {
                          "type": "string",
                          "description": "The link opened when the button is tapped. Required for `web_url`."
                        },
                        "payload": {
                          "type": "string",
                          "maxLength": 1000,
                          "description": "Your own value, up to 1000 characters, sent back in `message.payload` of the `postback` webhook. Required for `postback`."
                        }
                      },
                      "required": [
                        "type",
                        "title"
                      ]
                    }
                  }
                },
                "required": [
                  "title"
                ]
              }
            }
          },
          "required": [
            "elements"
          ]
        },
        "quickReply": {
          "type": "object",
          "description": "The text and its quick replies, required for `quick_reply`. The text goes in `quickReply.text`, not in `text`.",
          "properties": {
            "text": {
              "type": "string",
              "description": "Message text shown above the quick replies."
            },
            "buttons": {
              "description": "1 to 13 quick replies. They disappear once the person taps one or sends another message.",
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "title": {
                    "type": "string",
                    "description": "Label of the quick reply, up to 20 characters. It is also the text the person sends when tapping it."
                  },
                  "payload": {
                    "type": "string",
                    "maxLength": 1000,
                    "description": "Your own value, up to 1000 characters, sent back in `message.payload` of the `chat` webhook when tapped."
                  }
                },
                "required": [
                  "title",
                  "payload"
                ]
              }
            }
          },
          "required": [
            "text",
            "buttons"
          ]
        }
      },
      "required": [
        "chatId",
        "type"
      ]
    }
  },
  {
    "name": "repliz_create_chat_by_chatid_read",
    "description": "API Read Chat — (POST /public/chat/{chatId}/read) — Mark a chat as read. This endpoint is used to update the read status of a chat, indicating that all messages have been seen. It is typically triggered when a user opens or views...",
    "method": "POST",
    "path": "/public/chat/{chatId}/read",
    "pathParams": [
      "chatId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "chatId": {
          "type": "string",
          "description": "ID of the chat, the `_id` from Get Chat."
        }
      },
      "required": [
        "chatId"
      ]
    }
  },
  {
    "name": "repliz_create_chat_by_chatid_pause",
    "description": "API Pause Chat — (POST /public/chat/{chatId}/pause) — Pause the DM automation of a chat for a while, or until it is resumed. While a chat is paused, Reply DM, Reply Story and Reply Story Mention don't answer the person, so you can ...",
    "method": "POST",
    "path": "/public/chat/{chatId}/pause",
    "pathParams": [
      "chatId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "value",
        "value"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "chatId": {
          "type": "string",
          "description": "ID of the chat, the `_id` from Get Chat."
        },
        "value": {
          "type": "number",
          "enum": [
            0,
            1800,
            3600,
            21600,
            86400
          ],
          "description": "How long the DM automation of the chat stays paused, in seconds: `1800` (30 minutes), `3600` (1 hour), `21600` (6 hours), `86400` (24 hours), or `0` to keep it paused until it i..."
        }
      },
      "required": [
        "chatId",
        "value"
      ]
    }
  },
  {
    "name": "repliz_create_chat_by_chatid_resume",
    "description": "API Resume Chat — (POST /public/chat/{chatId}/resume) — Resume the DM automation of a paused chat right away. Parameters: - chatId (string) — The unique identifier of the chat Response: - `pausedUntil` — Always `null`",
    "method": "POST",
    "path": "/public/chat/{chatId}/resume",
    "pathParams": [
      "chatId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "chatId": {
          "type": "string",
          "description": "ID of the chat, the `_id` from Get Chat."
        }
      },
      "required": [
        "chatId"
      ]
    }
  },
  {
    "name": "repliz_create_chat_by_chatid_action",
    "description": "API Sender Action — (POST /public/chat/{chatId}/action) — Show or hide the typing indicator, or mark the messages of a chat as seen. This endpoint sends a sender action to the platform of the chat, so the person sees that you are typin...",
    "method": "POST",
    "path": "/public/chat/{chatId}/action",
    "pathParams": [
      "chatId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "action",
        "action"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "chatId": {
          "type": "string",
          "description": "ID of the chat, the `_id` from Get Chat."
        },
        "action": {
          "type": "string",
          "enum": [
            "typing_on",
            "typing_off",
            "mark_seen"
          ],
          "description": "`typing_on` shows the typing indicator, `typing_off` hides it, and `mark_seen` marks the messages of the person as seen and clears the unread count. `typing_off` is not availabl..."
        }
      },
      "required": [
        "chatId",
        "action"
      ]
    }
  },
  {
    "name": "repliz_get_content",
    "description": "API Get Content — (GET /public/content) — Retrieve a list of content directly from connected platforms such as YouTube, Instagram, Facebook, TikTok, Threads and LinkedIn. This endpoint is used to fetch available content...",
    "method": "GET",
    "path": "/public/content",
    "pathParams": [],
    "queryParams": [
      "accountId",
      "nextToken",
      "channelId",
      "type"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "accountId": {
          "type": "string",
          "description": "ID of the connected account whose posts to list, the `_id` from Get Account."
        },
        "nextToken": {
          "type": "string",
          "description": "Cursor for the next page: the `nextToken` of the previous response. Leave it out for the first page. An empty `nextToken` in the response means there are no more pages."
        },
        "channelId": {
          "type": "string",
          "description": "WhatsApp and Telegram: the channel to read posts from, as the `id` of an item with `type: \"channel\"` from Get WhatsApp Channel or Get Telegram Channel. On Pinterest it is option..."
        },
        "type": {
          "type": "string",
          "enum": [
            "media",
            "story",
            "reply",
            "review"
          ],
          "description": "Instagram: `media` for posts (the default) or `story` for the stories that are still live. Threads: `media` for posts (the default) or `reply` for the replies the account wrote,..."
        }
      },
      "required": [
        "accountId"
      ]
    }
  },
  {
    "name": "repliz_get_content_by_contentid",
    "description": "API Get One Content — (GET /public/content/{contentId}) — Retrieve detailed information of a specific content from the platform. This endpoint is used to get complete data of a single content item, including metadata such as descriptio...",
    "method": "GET",
    "path": "/public/content/{contentId}",
    "pathParams": [
      "contentId"
    ],
    "queryParams": [
      "accountId"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "contentId": {
          "type": "string",
          "description": "ID of the post on the platform, the `id` from Get Content, for example `113958387982006_942538351814577` on Facebook."
        },
        "accountId": {
          "type": "string",
          "description": "ID of the connected account the post belongs to, the `_id` from Get Account."
        }
      },
      "required": [
        "contentId",
        "accountId"
      ]
    }
  },
  {
    "name": "repliz_delete_content_by_contentid",
    "description": "API Remove Content — (DELETE /public/content/{contentId}) — Delete content from the platform. This endpoint is used to permanently remove a content item from the associated social media platform. Once deleted, the content will no longer ...",
    "method": "DELETE",
    "path": "/public/content/{contentId}",
    "pathParams": [
      "contentId"
    ],
    "queryParams": [
      "accountId"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "contentId": {
          "type": "string",
          "description": "ID of the post on the platform, the `id` from Get Content, for example `113958387982006_942538351814577` on Facebook."
        },
        "accountId": {
          "type": "string",
          "description": "ID of the connected account the post belongs to, the `_id` from Get Account."
        }
      },
      "required": [
        "contentId",
        "accountId"
      ]
    }
  },
  {
    "name": "repliz_get_content_by_contentid_comment",
    "description": "API Get Comment — (GET /public/content/{contentId}/comment) — Retrieve comments from a specific content directly from the platform. This endpoint returns a list of comments including user information, message, and timestamp. It is commonly...",
    "method": "GET",
    "path": "/public/content/{contentId}/comment",
    "pathParams": [
      "contentId"
    ],
    "queryParams": [
      "accountId",
      "nextToken",
      "commentId"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "contentId": {
          "type": "string",
          "description": "ID of the post on the platform, the `id` from Get Content, for example `113958387982006_942538351814577` on Facebook."
        },
        "accountId": {
          "type": "string",
          "description": "ID of the connected account the post belongs to, the `_id` from Get Account."
        },
        "nextToken": {
          "type": "string",
          "description": "Cursor for the next page: the `nextToken` of the previous response. Leave it out for the first page. An empty `nextToken` in the response means there are no more pages."
        },
        "commentId": {
          "type": "string",
          "description": "ID of a comment on the platform. With it, the replies to that comment are returned instead of the post comments."
        }
      },
      "required": [
        "contentId",
        "accountId"
      ]
    }
  },
  {
    "name": "repliz_create_content_by_contentid_comment",
    "description": "API Create Comment — (POST /public/content/{contentId}/comment) — Create a new comment on a specific content in the platform. This endpoint is used to post a comment directly to the platform under a selected content item. Parameters: - content...",
    "method": "POST",
    "path": "/public/content/{contentId}/comment",
    "pathParams": [
      "contentId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "accountId",
        "accountId"
      ],
      [
        "text",
        "text"
      ],
      [
        "image",
        "image"
      ],
      [
        "video",
        "video"
      ],
      [
        "commentId",
        "commentId"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "contentId": {
          "type": "string",
          "description": "ID of the post on the platform, the `id` from Get Content, for example `113958387982006_942538351814577` on Facebook."
        },
        "accountId": {
          "type": "string",
          "description": "ID of the connected account the post belongs to, the `_id` from Get Account. The comment is posted as this account."
        },
        "text": {
          "type": "string",
          "description": "Text of the comment. Required, even when an `image` or `video` is attached."
        },
        "image": {
          "type": "object",
          "description": "An image posted together with `text`. Supported on Facebook, Threads, TikTok, LinkedIn and X (Twitter).",
          "properties": {
            "url": {
              "type": "string",
              "description": "Public URL of the image. The platform downloads it from here."
            },
            "thumbnail": {
              "type": "string",
              "description": "Smaller preview shown in Repliz. It is not sent to the platform or the recipient."
            },
            "mimetype": {
              "type": "string",
              "description": "MIME type of the image, like `image/jpeg` or `image/png`."
            }
          },
          "required": [
            "url",
            "mimetype"
          ]
        },
        "video": {
          "type": "object",
          "description": "A video posted together with `text`, instead of `image`. Supported on Threads (MP4 or MOV) and X (Twitter, MP4 only). The request waits until the platform has processed the vide...",
          "properties": {
            "url": {
              "type": "string",
              "description": "Public URL of the video file. MP4 is the safest choice."
            },
            "thumbnail": {
              "type": "string",
              "description": "Cover image URL. The Repliz inbox shows it, and Telegram uses it as the video cover. Without it, Telegram uses the first frame."
            },
            "duration": {
              "type": "number",
              "description": "Video length in seconds, greater than `0`."
            },
            "mimetype": {
              "type": "string",
              "description": "MIME type of the video, like `video/mp4`."
            }
          },
          "required": [
            "url",
            "duration",
            "mimetype"
          ]
        },
        "commentId": {
          "type": "string",
          "description": "ID of a comment on the platform to reply to, the `id` from Get Comment of the post. Leave it out to comment on the post itself."
        }
      },
      "required": [
        "contentId",
        "accountId",
        "text"
      ]
    }
  },
  {
    "name": "repliz_get_content_by_contentid_statistic",
    "description": "API Get Statistic — (GET /public/content/{contentId}/statistic) — Retrieve engagement statistics for a specific content from the platform. The result is cached for 15 minutes per account and content, so a repeated call within 15 minutes return...",
    "method": "GET",
    "path": "/public/content/{contentId}/statistic",
    "pathParams": [
      "contentId"
    ],
    "queryParams": [
      "accountId"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "contentId": {
          "type": "string",
          "description": "ID of the post on the platform, the `id` from Get Content, for example `113958387982006_942538351814577` on Facebook."
        },
        "accountId": {
          "type": "string",
          "description": "ID of the connected account the post belongs to, the `_id` from Get Account."
        }
      },
      "required": [
        "contentId",
        "accountId"
      ]
    }
  },
  {
    "name": "repliz_create_content_by_contentid_message",
    "description": "API Message Comment — (POST /public/content/{contentId}/message) — Reply to an existing comment on a specific content. This endpoint is used to send a reply to a comment, allowing interaction within comment threads directly on the platform. Par...",
    "method": "POST",
    "path": "/public/content/{contentId}/message",
    "pathParams": [
      "contentId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "accountId",
        "accountId"
      ],
      [
        "commentId",
        "commentId"
      ],
      [
        "text",
        "text"
      ],
      [
        "button",
        "button"
      ],
      [
        "carousel",
        "carousel"
      ],
      [
        "quickReply",
        "quickReply"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "contentId": {
          "type": "string",
          "description": "ID of the post on the platform, the `id` from Get Content, for example `113958387982006_942538351814577` on Facebook."
        },
        "accountId": {
          "type": "string",
          "description": "ID of the connected Facebook or Instagram account that owns the post, the `_id` from Get Account."
        },
        "commentId": {
          "type": "string",
          "description": "ID of the comment on the platform, the `id` from Get Comment of the post. The DM goes to the person who wrote it."
        },
        "text": {
          "type": "string",
          "description": "Text of the DM. Required unless you send `button`, `carousel`, or `quickReply`."
        },
        "button": {
          "type": "object",
          "description": "A message with buttons instead of plain text, with `text`, an optional `image`, and 1 to 3 `buttons` (`web_url` or `postback`). Send only one of `button`, `carousel`, or `quickR...",
          "properties": {
            "text": {
              "type": "string",
              "description": "Text above the buttons, up to 640 characters. With `image`, it is the card title, so keep it to 80 characters."
            },
            "image": {
              "type": "string",
              "description": "Public URL of an image. Turns the message into a card with this image on top."
            },
            "buttons": {
              "description": "1 to 3 buttons, `web_url` or `postback`.",
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "type": {
                    "type": "string",
                    "enum": [
                      "web_url",
                      "postback"
                    ],
                    "description": "`web_url` opens `url`. `postback` sends `payload` back to your webhook as a `postback` event when tapped."
                  },
                  "title": {
                    "type": "string",
                    "description": "Button label, up to 20 characters, like `Visit Repliz`."
                  },
                  "url": {
                    "type": "string",
                    "description": "The link opened when the button is tapped. Required for `web_url`."
                  },
                  "payload": {
                    "type": "string",
                    "maxLength": 1000,
                    "description": "Your own value, up to 1000 characters, sent back in `message.payload` of the `postback` webhook. Required for `postback`."
                  }
                },
                "required": [
                  "type",
                  "title"
                ]
              }
            }
          },
          "required": [
            "text",
            "buttons"
          ]
        },
        "carousel": {
          "type": "object",
          "description": "A carousel of 1 to 10 cards instead of plain text. Send only one of `button`, `carousel`, or `quickReply`.",
          "properties": {
            "elements": {
              "description": "1 to 10 cards, swiped sideways. Each card needs a `title` and at least one of `subtitle`, `image`, or `buttons`.",
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "title": {
                    "type": "string",
                    "description": "Card title, cut to 80 characters."
                  },
                  "subtitle": {
                    "type": "string",
                    "description": "Text under the title, cut to 80 characters."
                  },
                  "image": {
                    "type": "string",
                    "description": "Public URL of the card image."
                  },
                  "url": {
                    "type": "string",
                    "description": "The link opened when the card itself is tapped."
                  },
                  "buttons": {
                    "description": "Up to 3 buttons on this card, `web_url` or `postback`.",
                    "type": "array",
                    "items": {
                      "type": "object",
                      "properties": {
                        "type": {
                          "type": "string",
                          "enum": [
                            "web_url",
                            "postback"
                          ],
                          "description": "`web_url` opens `url`. `postback` sends `payload` back to your webhook as a `postback` event when tapped."
                        },
                        "title": {
                          "type": "string",
                          "description": "Button label, up to 20 characters, like `Visit Repliz`."
                        },
                        "url": {
                          "type": "string",
                          "description": "The link opened when the button is tapped. Required for `web_url`."
                        },
                        "payload": {
                          "type": "string",
                          "maxLength": 1000,
                          "description": "Your own value, up to 1000 characters, sent back in `message.payload` of the `postback` webhook. Required for `postback`."
                        }
                      },
                      "required": [
                        "type",
                        "title"
                      ]
                    }
                  }
                },
                "required": [
                  "title"
                ]
              }
            }
          },
          "required": [
            "elements"
          ]
        },
        "quickReply": {
          "type": "object",
          "description": "A text with 1 to 13 quick replies instead of plain text. Send only one of `button`, `carousel`, or `quickReply`.",
          "properties": {
            "text": {
              "type": "string",
              "description": "Message text shown above the quick replies."
            },
            "buttons": {
              "description": "1 to 13 quick replies. They disappear once the person taps one or sends another message.",
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "title": {
                    "type": "string",
                    "description": "Label of the quick reply, up to 20 characters. It is also the text the person sends when tapping it."
                  },
                  "payload": {
                    "type": "string",
                    "maxLength": 1000,
                    "description": "Your own value, up to 1000 characters, sent back in `message.payload` of the `chat` webhook when tapped."
                  }
                },
                "required": [
                  "title",
                  "payload"
                ]
              }
            }
          },
          "required": [
            "text",
            "buttons"
          ]
        }
      },
      "required": [
        "contentId",
        "accountId",
        "commentId"
      ]
    }
  },
  {
    "name": "repliz_create_content_by_contentid_like_by_commentid",
    "description": "API Like Comment — (POST /public/content/{contentId}/like/{commentId}) — Like a comment on the platform. This endpoint is used to add a like or reaction to a specific comment on the associated social media platform. The action will be performed using...",
    "method": "POST",
    "path": "/public/content/{contentId}/like/{commentId}",
    "pathParams": [
      "contentId",
      "commentId"
    ],
    "queryParams": [
      "accountId"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "contentId": {
          "type": "string",
          "description": "ID of the post on the platform, the `id` from Get Content, for example `113958387982006_942538351814577` on Facebook."
        },
        "commentId": {
          "type": "string",
          "description": "ID of the comment on the platform, the `id` from Get Comment of the post."
        },
        "accountId": {
          "type": "string",
          "description": "ID of the connected account the post belongs to, the `_id` from Get Account."
        }
      },
      "required": [
        "contentId",
        "commentId",
        "accountId"
      ]
    }
  },
  {
    "name": "repliz_delete_content_by_contentid_comment_by_commentid",
    "description": "API Remove Comment — (DELETE /public/content/{contentId}/comment/{commentId}) — Delete a comment from a specific content on the platform. This endpoint is used to remove a comment, typically for moderation purposes. Parameters: - commentId (string) — The un...",
    "method": "DELETE",
    "path": "/public/content/{contentId}/comment/{commentId}",
    "pathParams": [
      "contentId",
      "commentId"
    ],
    "queryParams": [
      "accountId"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "contentId": {
          "type": "string",
          "description": "ID of the post on the platform, the `id` from Get Content, for example `113958387982006_942538351814577` on Facebook."
        },
        "commentId": {
          "type": "string",
          "description": "ID of the comment on the platform, the `id` from Get Comment of the post."
        },
        "accountId": {
          "type": "string",
          "description": "ID of the connected account the post belongs to, the `_id` from Get Account."
        }
      },
      "required": [
        "contentId",
        "commentId",
        "accountId"
      ]
    }
  },
  {
    "name": "repliz_get_research_tiktok_hashtag_search",
    "description": "API Search Hashtag TikTok — (GET /public/research/tiktok/hashtag/search) — Search TikTok hashtags by keyword. Searches go through TikWM with the TikWM API key saved in Repliz (Setting → TikWM key). Without a key, the request fails with 400 `invalid tik...",
    "method": "GET",
    "path": "/public/research/tiktok/hashtag/search",
    "pathParams": [],
    "queryParams": [
      "keywords",
      "nextToken"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "keywords": {
          "type": "string",
          "description": "Hashtag keyword to search for."
        },
        "nextToken": {
          "type": "string",
          "description": "Cursor for the next page: the `nextToken` of the previous response. Leave it out for the first page."
        }
      },
      "required": [
        "keywords"
      ]
    }
  },
  {
    "name": "repliz_get_research_tiktok_content_video",
    "description": "API Search Content Video TikTok — (GET /public/research/tiktok/content/video) — Search public TikTok videos by keyword. Searches go through TikWM with the TikWM API key saved in Repliz (Setting → TikWM key). Without a key, the request fails with 400 `invali...",
    "method": "GET",
    "path": "/public/research/tiktok/content/video",
    "pathParams": [],
    "queryParams": [
      "keywords",
      "publishTime",
      "sortType",
      "nextToken"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "keywords": {
          "type": "string",
          "description": "Keyword to search videos for."
        },
        "publishTime": {
          "type": "number",
          "enum": [
            0,
            1,
            7,
            30,
            90,
            180
          ],
          "description": "Only videos published within this many days: `0` (any time), `1`, `7`, `30`, `90`, or `180`."
        },
        "sortType": {
          "type": "number",
          "enum": [
            0,
            1,
            3
          ],
          "description": "`0` relevance, `1` most liked, or `3` newest."
        },
        "nextToken": {
          "type": "string",
          "description": "Cursor for the next page: the `nextToken` of the previous response. Leave it out for the first page."
        }
      },
      "required": [
        "keywords"
      ]
    }
  },
  {
    "name": "repliz_get_research_tiktok_content_photo",
    "description": "API Search Content Photo TikTok — (GET /public/research/tiktok/content/photo) — Search public TikTok photo posts by keyword. Searches go through TikWM with the TikWM API key saved in Repliz (Setting → TikWM key). Without a key, the request fails with 400 `i...",
    "method": "GET",
    "path": "/public/research/tiktok/content/photo",
    "pathParams": [],
    "queryParams": [
      "keywords",
      "nextToken"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "keywords": {
          "type": "string",
          "description": "Keyword to search photo posts for."
        },
        "nextToken": {
          "type": "string",
          "description": "Cursor for the next page: the `nextToken` of the previous response. Leave it out for the first page."
        }
      },
      "required": [
        "keywords"
      ]
    }
  },
  {
    "name": "repliz_get_research_tiktok_content_user",
    "description": "API Search Content User TikTok — (GET /public/research/tiktok/content/user) — List the public posts of a TikTok user by username. Searches go through TikWM with the TikWM API key saved in Repliz (Setting → TikWM key). Without a key, the request fails with...",
    "method": "GET",
    "path": "/public/research/tiktok/content/user",
    "pathParams": [],
    "queryParams": [
      "uniqueId",
      "nextToken"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "uniqueId": {
          "type": "string",
          "description": "TikTok username whose posts to list, without `@`."
        },
        "nextToken": {
          "type": "string",
          "description": "Cursor for the next page: the `nextToken` of the previous response. Leave it out for the first page."
        }
      },
      "required": [
        "uniqueId"
      ]
    }
  },
  {
    "name": "repliz_get_research_tiktok_comment",
    "description": "API List Comment TikTok — (GET /public/research/tiktok/comment) — List the comments of a public TikTok post. Searches go through TikWM with the TikWM API key saved in Repliz (Setting → TikWM key). Without a key, the request fails with 400 `inv...",
    "method": "GET",
    "path": "/public/research/tiktok/comment",
    "pathParams": [],
    "queryParams": [
      "videoId",
      "nextToken"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "videoId": {
          "type": "string",
          "description": "ID of the TikTok video."
        },
        "nextToken": {
          "type": "string",
          "description": "Cursor for the next page: the `nextToken` of the previous response. Leave it out for the first page."
        }
      },
      "required": [
        "videoId"
      ]
    }
  },
  {
    "name": "repliz_get_research_tiktok_comment_reply",
    "description": "API List Comment Reply TikTok — (GET /public/research/tiktok/comment/reply) — List the replies to a comment on a public TikTok post. Searches go through TikWM with the TikWM API key saved in Repliz (Setting → TikWM key). Without a key, the request fails w...",
    "method": "GET",
    "path": "/public/research/tiktok/comment/reply",
    "pathParams": [],
    "queryParams": [
      "videoId",
      "commentId",
      "nextToken"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "videoId": {
          "type": "string",
          "description": "ID of the TikTok video."
        },
        "commentId": {
          "type": "string",
          "description": "ID of the TikTok comment whose replies to list."
        },
        "nextToken": {
          "type": "string",
          "description": "Cursor for the next page: the `nextToken` of the previous response. Leave it out for the first page."
        }
      },
      "required": [
        "videoId",
        "commentId"
      ]
    }
  },
  {
    "name": "repliz_get_research_threads_content_search",
    "description": "API Search Content Threads — (GET /public/research/threads/content/search) — Search public content on Threads. This endpoint is used to search Threads posts based on a keyword or phrase. It allows retrieving content from the platform for discovery, analy...",
    "method": "GET",
    "path": "/public/research/threads/content/search",
    "pathParams": [],
    "queryParams": [
      "accountId",
      "search",
      "sort",
      "mode",
      "type",
      "since",
      "until",
      "username",
      "nextToken"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "accountId": {
          "type": "string",
          "description": "ID of a connected Threads account, the `_id` from Get Account. The search runs with its access."
        },
        "search": {
          "type": "string",
          "description": "Keyword or phrase to search for."
        },
        "sort": {
          "type": "string",
          "enum": [
            "TOP",
            "RECENT"
          ],
          "description": "Sort order for search results: `TOP` (default) or `RECENT`."
        },
        "mode": {
          "type": "string",
          "enum": [
            "KEYWORD",
            "TAG"
          ],
          "description": "Search matching mode: `KEYWORD` (default) searches by keyword, `TAG` by topic tag."
        },
        "type": {
          "type": "string",
          "enum": [
            "TEXT",
            "IMAGE",
            "VIDEO"
          ],
          "description": "Filter content by media type: `TEXT`, `IMAGE`, or `VIDEO`."
        },
        "since": {
          "type": "number",
          "description": "Unix timestamp in seconds for the start of the date filter. Use it together with `until`."
        },
        "until": {
          "type": "number",
          "description": "Unix timestamp in seconds for the end of the date filter. Use it together with `since`."
        },
        "username": {
          "type": "string",
          "description": "Only posts by this Threads username, for example `replizofficial`."
        },
        "nextToken": {
          "type": "string",
          "description": "Cursor for the next page: the `nextToken` of the previous response. Leave it out for the first page. An empty `nextToken` in the response means there are no more pages."
        }
      },
      "required": [
        "accountId",
        "search"
      ]
    }
  },
  {
    "name": "repliz_get_research_threads_content_user",
    "description": "API Search Content User Threads — (GET /public/research/threads/content/user) — Retrieve Threads content from a specific user. This endpoint is used to fetch posts from a target Threads user by username. It is useful for monitoring, reviewing, or analyzing ...",
    "method": "GET",
    "path": "/public/research/threads/content/user",
    "pathParams": [],
    "queryParams": [
      "accountId",
      "username",
      "nextToken"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "accountId": {
          "type": "string",
          "description": "ID of a connected Threads account, the `_id` from Get Account. The search runs with its access."
        },
        "username": {
          "type": "string",
          "description": "Threads username whose posts to list, without `@`, for example `replizofficial`."
        },
        "nextToken": {
          "type": "string",
          "description": "Cursor for the next page: the `nextToken` of the previous response. Leave it out for the first page. An empty `nextToken` in the response means there are no more pages."
        }
      },
      "required": [
        "accountId",
        "username"
      ]
    }
  },
  {
    "name": "repliz_get_research_threads_content",
    "description": "API Get Content Threads by URL — (GET /public/research/threads/content) — Find a public Threads post from its link. This endpoint turns a post link such as https://www.threads.com/@username/post/{shortcode} into the Threads post, so its id can be used...",
    "method": "GET",
    "path": "/public/research/threads/content",
    "pathParams": [],
    "queryParams": [
      "accountId",
      "url"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "accountId": {
          "type": "string",
          "description": "ID of a connected Threads account, the `_id` from Get Account. The lookup runs with its access."
        },
        "url": {
          "type": "string",
          "description": "Link of the Threads post, `https://www.threads.com/@username/post/{shortcode}`. `threads.net` links and links with a query string work too; a short `/t/{shortcode}` link has no ..."
        }
      },
      "required": [
        "accountId",
        "url"
      ]
    }
  },
  {
    "name": "repliz_get_research_threads_content_by_contentid",
    "description": "API Get Content Threads by ID — (GET /public/research/threads/content/{contentId}) — Get one public Threads post from its id. This endpoint is used to read the post a reply answers: when a post from the Research API has additionalInfo.isReply true, pass its addi...",
    "method": "GET",
    "path": "/public/research/threads/content/{contentId}",
    "pathParams": [
      "contentId"
    ],
    "queryParams": [
      "accountId"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "contentId": {
          "type": "string",
          "description": "ID of the Threads post: the `id` of a post from the Research API, or the `additionalInfo.parentId` or `additionalInfo.rootId` of a reply."
        },
        "accountId": {
          "type": "string",
          "description": "ID of a connected Threads account, the `_id` from Get Account. The lookup runs with its access."
        }
      },
      "required": [
        "contentId",
        "accountId"
      ]
    }
  },
  {
    "name": "repliz_get_research_threads_user",
    "description": "API Search  User Threads — (GET /public/research/threads/user) — Search for Threads users by username. This endpoint is used to find public Threads accounts matching the provided username. It helps identify users before retrieving their conte...",
    "method": "GET",
    "path": "/public/research/threads/user",
    "pathParams": [],
    "queryParams": [
      "accountId",
      "username"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "accountId": {
          "type": "string",
          "description": "ID of a connected Threads account, the `_id` from Get Account. The search runs with its access."
        },
        "username": {
          "type": "string",
          "description": "Threads username to look up, without `@`, for example `replizofficial`."
        }
      },
      "required": [
        "accountId",
        "username"
      ]
    }
  },
  {
    "name": "repliz_get_research_instagram_content_user",
    "description": "API Search Content User Instagram — (GET /public/research/instagram/content/user) — Retrieve the posts of another Instagram account by username. This endpoint uses Instagram Business Discovery to list the latest posts of a public Instagram Business or Creator a...",
    "method": "GET",
    "path": "/public/research/instagram/content/user",
    "pathParams": [],
    "queryParams": [
      "accountId",
      "username",
      "nextToken"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "accountId": {
          "type": "string",
          "description": "ID of a connected Instagram account with Music & Research turned on, the `_id` from Get Account. The search runs with its access."
        },
        "username": {
          "type": "string",
          "description": "Instagram username whose posts to list, with or without `@`. Only Business and Creator accounts can be looked up."
        },
        "nextToken": {
          "type": "string",
          "description": "Cursor for the next page: the `nextToken` of the previous response. Leave it out for the first page. An empty `nextToken` in the response means there are no more pages."
        }
      },
      "required": [
        "accountId",
        "username"
      ]
    }
  },
  {
    "name": "repliz_get_research_instagram_user",
    "description": "API Search User Instagram — (GET /public/research/instagram/user) — Look up the profile of another Instagram account by username. This endpoint uses Instagram Business Discovery to return the public profile of an Instagram Business or Creator ac...",
    "method": "GET",
    "path": "/public/research/instagram/user",
    "pathParams": [],
    "queryParams": [
      "accountId",
      "username"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "accountId": {
          "type": "string",
          "description": "ID of a connected Instagram account with Music & Research turned on, the `_id` from Get Account. The lookup runs with its access."
        },
        "username": {
          "type": "string",
          "description": "Instagram username to look up, with or without `@`. Only Business and Creator accounts can be looked up."
        }
      },
      "required": [
        "accountId",
        "username"
      ]
    }
  },
  {
    "name": "repliz_get_report",
    "description": "API Get Report — (GET /public/report) — Retrieve a list of automation reports. This endpoint is used to fetch reports generated from automation executions. It provides an overview of automation results, including exec...",
    "method": "GET",
    "path": "/public/report",
    "pathParams": [],
    "queryParams": [
      "page",
      "limit",
      "type",
      "status",
      "accountIds",
      "search"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "page": {
          "minimum": 1,
          "type": "number",
          "description": "Page to return, starting from `1`. Reports are sorted newest first."
        },
        "limit": {
          "minimum": 1,
          "maximum": 100,
          "type": "number",
          "description": "Items per page, for example `20`. The response says how many pages there are in `totalPages`."
        },
        "type": {
          "type": "string",
          "enum": [
            "delete",
            "reply",
            "like",
            "message",
            "chat",
            "story",
            "mention"
          ],
          "description": "The automation module that ran: `delete`, `reply`, `like`, `message`, `chat`, `story`, or `mention` (Instagram Story mention). Every type when left out."
        },
        "status": {
          "type": "string",
          "enum": [
            "error",
            "success"
          ],
          "description": "`success` or `error`. Every status when left out."
        },
        "accountIds": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Only return items of these accounts, as `_id`s from Get Account. Send each one as `accountIds[]=ID`. All accounts when left out."
        },
        "search": {
          "type": "string",
          "description": "Matches the comment or message text, or the name of the person who sent it, case-insensitive."
        }
      },
      "required": [
        "page",
        "limit"
      ]
    }
  },
  {
    "name": "repliz_get_report_by_reportid",
    "description": "API Get One Report — (GET /public/report/{reportId}) — Retrieve detailed information of a specific automation report. This endpoint is used to fetch the complete execution details of an automation report, including execution results...",
    "method": "GET",
    "path": "/public/report/{reportId}",
    "pathParams": [
      "reportId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "reportId": {
          "type": "string",
          "description": "ID of the report, the `_id` from Get Report. Retry runs the same action again on the same comment or message."
        }
      },
      "required": [
        "reportId"
      ]
    }
  },
  {
    "name": "repliz_update_report_by_reportid_retry",
    "description": "API Retry Report — (PUT /public/report/{reportId}/retry) — Retry a failed automation report. This endpoint runs the automation again on the same comment or message, with the current settings of the automation: a text reply uses the text...",
    "method": "PUT",
    "path": "/public/report/{reportId}/retry",
    "pathParams": [
      "reportId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "text",
        "text"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "reportId": {
          "type": "string",
          "description": "ID of the report, the `_id` from Get Report. Retry runs the same action again on the same comment or message."
        },
        "text": {
          "type": "string",
          "maxLength": 10000,
          "description": "Sends this text instead of the reply of the automation, exactly as written: the AI and spintax are skipped. For `reply`, `mention`, `message`, `chat`, and `story` reports. When ..."
        }
      },
      "required": [
        "reportId"
      ]
    }
  },
  {
    "name": "repliz_get_automation",
    "description": "API Get Automation — (GET /public/automation) — Retrieve a list of content automations. This endpoint is used to fetch all automation rules configured for content management. It includes information such as automation type, s...",
    "method": "GET",
    "path": "/public/automation",
    "pathParams": [],
    "queryParams": [
      "page",
      "limit",
      "accountIds",
      "search"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "page": {
          "minimum": 1,
          "type": "number",
          "description": "Page to return, starting from `1`. Automations are sorted newest first."
        },
        "limit": {
          "minimum": 1,
          "maximum": 100,
          "type": "number",
          "description": "Items per page, for example `20`. The response says how many pages there are in `totalPages`."
        },
        "accountIds": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Only return items of these accounts, as `_id`s from Get Account. Send each one as `accountIds[]=ID`. All accounts when left out."
        },
        "search": {
          "type": "string",
          "description": "Matches the title, caption, or URL of the post, case-insensitive."
        }
      },
      "required": [
        "page",
        "limit"
      ]
    }
  },
  {
    "name": "repliz_create_automation",
    "description": "API Create Automation — (POST /public/automation) — Create a new content automation. This endpoint is used to create an automation that performs predefined actions when specific conditions or triggers are met. Automation can be c...",
    "method": "POST",
    "path": "/public/automation",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [
      [
        "contentId",
        "contentId"
      ],
      [
        "accountId",
        "accountId"
      ],
      [
        "config",
        "config"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "contentId": {
          "type": "string",
          "description": "ID of the post on the platform, the `id` from Get Content, for example `113958387982006_942538351814577` on Facebook. A post has one automation: if it already has one, the reque..."
        },
        "accountId": {
          "type": "string",
          "description": "ID of the connected account that published the post, the `_id` from Get Account."
        },
        "config": {
          "type": "object",
          "description": "The automation modules for this post: `delete`, `reply`, `like`, `message`, and `story`. Send every module, with `isActive: false` for the ones you do not use.",
          "properties": {
            "delete": {
              "type": "object",
              "description": "Deletes matching comments.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the module on. With `false`, the other fields are saved but not used."
                },
                "type": {
                  "type": "string",
                  "enum": [
                    "ai",
                    "keyword"
                  ],
                  "description": "How a comment is picked: `keyword` deletes comments that contain one of `keywords`, `ai` asks the AI whether the comment fits `prompt`."
                },
                "keywords": {
                  "description": "Words or phrases to delete on, used by `keyword`. Case-insensitive, and a comment matches when it contains one anywhere. Send `[]` when `type` is `ai`.",
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                },
                "prompt": {
                  "type": "string",
                  "description": "What the AI should delete, used by `ai`, for example `Delete spam, scam links, and hate speech`. Send `\"\"` when `type` is `keyword`."
                }
              },
              "required": [
                "isActive",
                "type",
                "keywords",
                "prompt"
              ]
            },
            "reply": {
              "type": "object",
              "description": "Replies to comments in public.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the module on. With `false`, the other fields are saved but not used."
                },
                "type": {
                  "type": "string",
                  "enum": [
                    "ai",
                    "text",
                    "keyword"
                  ],
                  "description": "Where the reply comes from: `text` always sends `text`, `keyword` sends the matching item of `keyword.values`, `ai` lets the AI write it from `prompt`."
                },
                "text": {
                  "type": "string",
                  "description": "The reply for `text`. Supports `{name}` for the commenter name and spintax such as `{Hi|Hello}`. Send `\"\"` for the other types."
                },
                "image": {
                  "type": "object",
                  "description": "An image posted with every reply, whatever the `type`. Sent on Facebook, Threads, TikTok, and LinkedIn, and ignored on Instagram and YouTube.",
                  "properties": {
                    "url": {
                      "type": "string",
                      "description": "Public URL of the image. The platform downloads it from here."
                    },
                    "thumbnail": {
                      "type": "string",
                      "description": "Smaller preview shown in Repliz. It is not sent to the platform or the recipient."
                    },
                    "mimetype": {
                      "type": "string",
                      "description": "MIME type of the image, like `image/jpeg` or `image/png`."
                    }
                  },
                  "required": [
                    "url",
                    "mimetype"
                  ]
                },
                "prompt": {
                  "type": "string",
                  "description": "Instructions for `ai`: tone, language, and what the reply should say. Send `\"\"` for the other types."
                },
                "isIncludeContentContext": {
                  "type": "boolean",
                  "description": "Used by `ai`. With `true`, the AI also reads the post title, type, caption, and media, so it can answer questions about the post itself."
                },
                "isIncludeLiveComment": {
                  "type": "boolean",
                  "description": "Instagram only. Also reply to comments on an Instagram Live while it is on air. Off when left out."
                },
                "keyword": {
                  "type": "object",
                  "description": "Keyword replies, used by `keyword`. For the other types, send it with `values: []`.",
                  "properties": {
                    "isExactMatch": {
                      "type": "boolean",
                      "description": "`false`: a keyword matches when the comment contains it. `true`: the whole comment must equal the keyword. Case-insensitive either way."
                    },
                    "values": {
                      "description": "Keyword and reply pairs. They are checked in order and the first match is sent. A comment that matches none gets the item with an empty keyword, or no reply when there is none.",
                      "type": "array",
                      "items": {
                        "type": "object",
                        "properties": {
                          "keyword": {
                            "type": "string",
                            "description": "The word or phrase to match. Leave it empty for the default reply to comments no other keyword matches, wherever it sits in the list. With more than one empty keyword, the first..."
                          },
                          "text": {
                            "type": "string",
                            "description": "The reply for this keyword. Supports `{name}` and spintax."
                          }
                        },
                        "required": [
                          "keyword",
                          "text"
                        ]
                      }
                    }
                  },
                  "required": [
                    "isExactMatch",
                    "values"
                  ]
                },
                "exception": {
                  "type": "object",
                  "description": "Comments that never get a reply. Checked first, for every `type`. Off when left out.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the exception list on."
                    },
                    "isExactMatch": {
                      "type": "boolean",
                      "description": "`false`: skip comments that contain a keyword. `true`: skip only comments equal to a keyword."
                    },
                    "keywords": {
                      "description": "Keywords that block the reply, for example `[\"admin\", \"giveaway\"]`.",
                      "type": "array",
                      "items": {
                        "type": "string"
                      }
                    }
                  },
                  "required": [
                    "isActive",
                    "isExactMatch",
                    "keywords"
                  ]
                },
                "condition": {
                  "type": "object",
                  "description": "Reply only to comments with one of these keywords. Ignored when `type` is `keyword`, because `keyword.values` already decides.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the condition on. With `false`, every comment that passes `exception` gets a reply."
                    },
                    "isExactMatch": {
                      "type": "boolean",
                      "description": "`false`: the text must contain a keyword. `true`: it must equal one."
                    },
                    "keywords": {
                      "description": "Keywords the text needs to get an answer.",
                      "type": "array",
                      "items": {
                        "type": "string"
                      }
                    }
                  },
                  "required": [
                    "isActive",
                    "isExactMatch",
                    "keywords"
                  ]
                },
                "delay": {
                  "type": "object",
                  "description": "Waits before replying, so replies do not arrive the same second as the comment.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the delay on."
                    },
                    "value": {
                      "type": "number",
                      "minimum": 0,
                      "maximum": 3600,
                      "description": "How long to wait, in seconds, up to 3600 (60 minutes). Values are rounded up to the next 10 seconds up to 60, and to the next minute above that. The dashboard offers 10 seconds ..."
                    },
                    "type": {
                      "type": "string",
                      "enum": [
                        "second",
                        "minute"
                      ],
                      "description": "Send `second`. The value is always read as seconds."
                    }
                  },
                  "required": [
                    "isActive",
                    "value",
                    "type"
                  ]
                },
                "limit": {
                  "type": "object",
                  "description": "Answers each person only once in a while: per post for comments, per account for DMs. When left out, the saved setting is kept.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the limit on."
                    },
                    "value": {
                      "type": "number",
                      "enum": [
                        3600,
                        21600,
                        86400,
                        604800,
                        2592000
                      ],
                      "description": "The period, in seconds, in which the same person is answered at most `count` times: 1 hour, 6 hours, 24 hours, 7 days, or 30 days. It starts at their first answer."
                    },
                    "count": {
                      "type": "number",
                      "minimum": 1,
                      "maximum": 100,
                      "description": "How many times the same person is answered within `value`, 1 to 100. Default 1. With 3, their 4th comment or message in the period is skipped."
                    }
                  },
                  "required": [
                    "isActive",
                    "value"
                  ]
                },
                "knowledgeIds": {
                  "description": "IDs of the knowledge the AI reads when `type` is `ai`, up to 5. When left out, the saved setting is kept.",
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                }
              },
              "required": [
                "isActive",
                "type",
                "text",
                "prompt",
                "isIncludeContentContext",
                "keyword",
                "condition",
                "delay"
              ]
            },
            "like": {
              "type": "object",
              "description": "Likes comments.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Likes every new comment from other people."
                }
              },
              "required": [
                "isActive"
              ]
            },
            "message": {
              "type": "object",
              "description": "Sends a DM to the people who comment.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the module on. With `false`, the other fields are saved but not used."
                },
                "type": {
                  "type": "string",
                  "enum": [
                    "ai",
                    "text",
                    "opening",
                    "keyword"
                  ],
                  "description": "What is sent: `text` sends `text`, `ai` lets the AI write it from `prompt`, `keyword` sends the matching item of `keyword.values`, `opening` sends the button flow in `opening`."
                },
                "text": {
                  "type": "string",
                  "description": "The DM for `text`. Supports `{name}` and spintax. Send `\"\"` for the other types."
                },
                "prompt": {
                  "type": "string",
                  "description": "Instructions for `ai`. Send `\"\"` for the other types."
                },
                "isIncludeLiveComment": {
                  "type": "boolean",
                  "description": "Instagram only. Also DM commenters on an Instagram Live, while it is on air. Off when left out."
                },
                "opening": {
                  "type": "object",
                  "description": "The button flow for `opening`: First Message, Additional Message, then Follow-up Message with your links. Send it for every `type`.",
                  "properties": {
                    "postback": {
                      "type": "object",
                      "description": "First Message, sent right after the comment. Its button only asks the person to tap, which lets Repliz send the rest.",
                      "properties": {
                        "isActive": {
                          "type": "boolean",
                          "description": "With `false`, the flow starts at `additional`, or at `webUrl` if that is off too."
                        },
                        "text": {
                          "type": "string",
                          "description": "Message text. Supports `{name}` and spintax."
                        },
                        "image": {
                          "type": "string",
                          "description": "Public image URL shown above the text."
                        },
                        "button": {
                          "type": "object",
                          "description": "The one button of this message.",
                          "properties": {
                            "type": {
                              "type": "string",
                              "enum": [
                                "postback",
                                "web_url"
                              ],
                              "description": "Send `postback`."
                            },
                            "title": {
                              "type": "string",
                              "description": "Button label, for example `Send me the link`."
                            },
                            "payload": {
                              "type": "string",
                              "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                            },
                            "url": {
                              "type": "string",
                              "description": "Not used by `postback` buttons. Send `\"\"`."
                            }
                          },
                          "required": [
                            "type",
                            "title"
                          ]
                        }
                      },
                      "required": [
                        "isActive",
                        "text",
                        "button"
                      ]
                    },
                    "additional": {
                      "type": "object",
                      "description": "Additional Message, sent when the person taps the First Message button. Same fields as `postback`, plus `isPreventBeforeFollow`.",
                      "properties": {
                        "isActive": {
                          "type": "boolean",
                          "description": "With `false`, tapping the First Message button sends `webUrl` straight away."
                        },
                        "isPreventBeforeFollow": {
                          "type": "boolean",
                          "description": "Instagram only. With `true`, the person must follow the account before getting `webUrl`. Until then, tapping the button sends this message again."
                        },
                        "text": {
                          "type": "string",
                          "description": "Message text, for example `Follow us first, then tap the button again`. Supports `{name}` and spintax."
                        },
                        "image": {
                          "type": "string",
                          "description": "Public image URL shown above the text."
                        },
                        "button": {
                          "type": "object",
                          "description": "The one button of this message, with the same fields as `opening.postback.button`.",
                          "properties": {
                            "type": {
                              "type": "string",
                              "enum": [
                                "postback",
                                "web_url"
                              ],
                              "description": "Send `postback`."
                            },
                            "title": {
                              "type": "string",
                              "description": "Button label, for example `Send me the link`."
                            },
                            "payload": {
                              "type": "string",
                              "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                            },
                            "url": {
                              "type": "string",
                              "description": "Not used by `postback` buttons. Send `\"\"`."
                            }
                          },
                          "required": [
                            "type",
                            "title"
                          ]
                        }
                      },
                      "required": [
                        "isActive",
                        "isPreventBeforeFollow",
                        "text",
                        "button"
                      ]
                    },
                    "webUrl": {
                      "type": "object",
                      "description": "Follow-up Message, the last step, with the links you want to give.",
                      "properties": {
                        "type": {
                          "type": "string",
                          "enum": [
                            "button",
                            "element"
                          ],
                          "description": "`button` (default) sends `text`, `image`, and `buttons`. `element` sends a carousel of `elements` instead."
                        },
                        "text": {
                          "type": "string",
                          "description": "Message text, used by `button`. Supports `{name}` and spintax."
                        },
                        "image": {
                          "type": "string",
                          "description": "Public image URL shown with the message, used by `button`."
                        },
                        "buttons": {
                          "description": "Up to 3 link buttons, used by `button`. Send `[]` when `type` is `element`.",
                          "type": "array",
                          "items": {
                            "type": "object",
                            "properties": {
                              "type": {
                                "type": "string",
                                "enum": [
                                  "web_url"
                                ],
                                "description": "Always `web_url`."
                              },
                              "title": {
                                "type": "string",
                                "description": "Button label."
                              },
                              "url": {
                                "type": "string",
                                "description": "The link opened when the button is tapped."
                              }
                            },
                            "required": [
                              "title",
                              "url"
                            ]
                          }
                        },
                        "elements": {
                          "description": "1 to 10 carousel cards, required when `type` is `element`.",
                          "type": "array",
                          "items": {
                            "type": "object",
                            "properties": {
                              "title": {
                                "type": "string",
                                "description": "Card title, cut to 80 characters. Supports `{name}` and spintax."
                              },
                              "subtitle": {
                                "type": "string",
                                "description": "Text under the title, cut to 80 characters. Supports `{name}` and spintax."
                              },
                              "image": {
                                "type": "string",
                                "description": "Public URL of the card image."
                              },
                              "url": {
                                "type": "string",
                                "description": "Link opened when the card itself is tapped."
                              },
                              "buttons": {
                                "description": "Up to 3 link buttons on the card. Can be `[]`.",
                                "type": "array",
                                "items": {
                                  "type": "object",
                                  "properties": {
                                    "type": {
                                      "type": "string",
                                      "enum": [
                                        "web_url"
                                      ],
                                      "description": "Always `web_url`."
                                    },
                                    "title": {
                                      "type": "string",
                                      "description": "Button label."
                                    },
                                    "url": {
                                      "type": "string",
                                      "description": "The link opened when the button is tapped."
                                    }
                                  },
                                  "required": [
                                    "type",
                                    "title",
                                    "url"
                                  ]
                                }
                              }
                            },
                            "required": [
                              "title",
                              "buttons"
                            ]
                          }
                        },
                        "isTrackLink": {
                          "type": "boolean",
                          "description": "Instagram and Facebook only. With `true`, the links in `buttons` and `elements` are sent as `rplz.link` short links, so their clicks show up in the link report. `true` when left..."
                        },
                        "followUp": {
                          "type": "object",
                          "description": "A reminder when no link was tapped, Instagram and Facebook only. When left out, no reminder is sent.",
                          "properties": {
                            "isActive": {
                              "type": "boolean",
                              "description": "Sends one reminder when the person has not tapped any link of this message after `delay`. Needs `isTrackLink`, and a first message with a button when the opening is a DM to a co..."
                            },
                            "delay": {
                              "type": "number",
                              "enum": [
                                600,
                                1800,
                                3600,
                                10800,
                                21600,
                                43200,
                                82800
                              ],
                              "description": "Seconds to wait before the reminder: `600`, `1800`, `3600`, `10800`, `21600`, `43200` or `82800`, within the 24 hours Meta allows after the last message of the person."
                            },
                            "text": {
                              "type": "string",
                              "maxLength": 640,
                              "description": "The reminder, sent with the same links again. Supports `{name}` and spintax."
                            }
                          },
                          "required": [
                            "isActive",
                            "delay",
                            "text"
                          ]
                        }
                      },
                      "required": [
                        "text",
                        "buttons"
                      ]
                    },
                    "input": {
                      "type": "object",
                      "description": "Asks for an email or phone number before the Follow-up Message, Instagram and Facebook only. Not asked when left out.",
                      "properties": {
                        "isActive": {
                          "type": "boolean",
                          "description": "Asks for an email or phone number after the person taps a button, before the Follow-up Message. A valid answer is saved to the contact, then the links are sent. After 3 invalid ..."
                        },
                        "type": {
                          "type": "string",
                          "enum": [
                            "email",
                            "phone"
                          ],
                          "description": "`email` or `phone`. On Facebook the question comes with a button that fills in the email or phone number from the profile of the person, when the profile has one. Instagram does..."
                        },
                        "text": {
                          "type": "string",
                          "maxLength": 640,
                          "description": "The question. Supports `{name}` and spintax. Nothing is asked while it is empty."
                        },
                        "retryText": {
                          "type": "string",
                          "maxLength": 640,
                          "description": "Sent when the answer is not a valid email or phone number. Supports `{name}` and spintax. `text` is sent again when it is empty."
                        },
                        "tag": {
                          "type": "string",
                          "maxLength": 30,
                          "description": "Tag added to the contact after a valid answer, to find the contacts of this automation. No tag when left out or empty."
                        }
                      },
                      "required": [
                        "isActive",
                        "type",
                        "text",
                        "retryText"
                      ]
                    }
                  },
                  "required": [
                    "postback",
                    "additional",
                    "webUrl"
                  ]
                },
                "keyword": {
                  "type": "object",
                  "description": "Keyword DMs, used by `keyword`. For the other types, send it with `values: []`.",
                  "properties": {
                    "isExactMatch": {
                      "type": "boolean",
                      "description": "`false`: a keyword matches when the text contains it. `true`: the whole text must equal the keyword. Case-insensitive either way."
                    },
                    "values": {
                      "description": "Keyword and answer pairs. They are checked in order and the first match is sent.",
                      "type": "array",
                      "items": {
                        "type": "object",
                        "properties": {
                          "id": {
                            "type": "string",
                            "description": "Identifies an opening keyword in its button payloads. Send it back unchanged so buttons already sent keep working; a missing, non-UUID or duplicate id is replaced with a new one..."
                          },
                          "keyword": {
                            "type": "string",
                            "description": "The word or phrase to match. Leave it empty for a fallback that answers every message no other keyword matches, wherever it sits in the list. With more than one empty keyword, t..."
                          },
                          "type": {
                            "type": "string",
                            "enum": [
                              "text",
                              "opening"
                            ],
                            "description": "text: reply with text, opening: reply with an opening message with buttons (Instagram and Facebook only). Text when left out"
                          },
                          "text": {
                            "type": "string",
                            "description": "Reply for this keyword, required unless type is 'opening'"
                          },
                          "opening": {
                            "type": "object",
                            "description": "Opening message for this keyword, for type 'opening'",
                            "properties": {
                              "postback": {
                                "type": "object",
                                "description": "First Message, sent right after the comment. Its button only asks the person to tap, which lets Repliz send the rest.",
                                "properties": {
                                  "isActive": {
                                    "type": "boolean",
                                    "description": "With `false`, the flow starts at `additional`, or at `webUrl` if that is off too."
                                  },
                                  "text": {
                                    "type": "string",
                                    "description": "Message text. Supports `{name}` and spintax."
                                  },
                                  "image": {
                                    "type": "string",
                                    "description": "Public image URL shown above the text."
                                  },
                                  "button": {
                                    "type": "object",
                                    "description": "The one button of this message.",
                                    "properties": {
                                      "type": {
                                        "type": "string",
                                        "enum": [
                                          "postback",
                                          "web_url"
                                        ],
                                        "description": "Send `postback`."
                                      },
                                      "title": {
                                        "type": "string",
                                        "description": "Button label, for example `Send me the link`."
                                      },
                                      "payload": {
                                        "type": "string",
                                        "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                                      },
                                      "url": {
                                        "type": "string",
                                        "description": "Not used by `postback` buttons. Send `\"\"`."
                                      }
                                    },
                                    "required": [
                                      "type",
                                      "title"
                                    ]
                                  }
                                },
                                "required": [
                                  "isActive",
                                  "text",
                                  "button"
                                ]
                              },
                              "additional": {
                                "type": "object",
                                "description": "Additional Message, sent when the person taps the First Message button. Same fields as `postback`, plus `isPreventBeforeFollow`.",
                                "properties": {
                                  "isActive": {
                                    "type": "boolean",
                                    "description": "With `false`, tapping the First Message button sends `webUrl` straight away."
                                  },
                                  "isPreventBeforeFollow": {
                                    "type": "boolean",
                                    "description": "Instagram only. With `true`, the person must follow the account before getting `webUrl`. Until then, tapping the button sends this message again."
                                  },
                                  "text": {
                                    "type": "string",
                                    "description": "Message text, for example `Follow us first, then tap the button again`. Supports `{name}` and spintax."
                                  },
                                  "image": {
                                    "type": "string",
                                    "description": "Public image URL shown above the text."
                                  },
                                  "button": {
                                    "type": "object",
                                    "description": "The one button of this message, with the same fields as `opening.postback.button`.",
                                    "properties": {
                                      "type": {
                                        "type": "string",
                                        "enum": [
                                          "postback",
                                          "web_url"
                                        ],
                                        "description": "Send `postback`."
                                      },
                                      "title": {
                                        "type": "string",
                                        "description": "Button label, for example `Send me the link`."
                                      },
                                      "payload": {
                                        "type": "string",
                                        "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                                      },
                                      "url": {
                                        "type": "string",
                                        "description": "Not used by `postback` buttons. Send `\"\"`."
                                      }
                                    },
                                    "required": [
                                      "type",
                                      "title"
                                    ]
                                  }
                                },
                                "required": [
                                  "isActive",
                                  "isPreventBeforeFollow",
                                  "text",
                                  "button"
                                ]
                              },
                              "webUrl": {
                                "type": "object",
                                "description": "Follow-up Message, the last step, with the links you want to give.",
                                "properties": {
                                  "type": {
                                    "type": "string",
                                    "enum": [
                                      "button",
                                      "element"
                                    ],
                                    "description": "`button` (default) sends `text`, `image`, and `buttons`. `element` sends a carousel of `elements` instead."
                                  },
                                  "text": {
                                    "type": "string",
                                    "description": "Message text, used by `button`. Supports `{name}` and spintax."
                                  },
                                  "image": {
                                    "type": "string",
                                    "description": "Public image URL shown with the message, used by `button`."
                                  },
                                  "buttons": {
                                    "description": "Up to 3 link buttons, used by `button`. Send `[]` when `type` is `element`.",
                                    "type": "array",
                                    "items": {
                                      "type": "object",
                                      "properties": {
                                        "type": {
                                          "type": "string",
                                          "enum": [
                                            "web_url"
                                          ],
                                          "description": "Always `web_url`."
                                        },
                                        "title": {
                                          "type": "string",
                                          "description": "Button label."
                                        },
                                        "url": {
                                          "type": "string",
                                          "description": "The link opened when the button is tapped."
                                        }
                                      },
                                      "required": [
                                        "title",
                                        "url"
                                      ]
                                    }
                                  },
                                  "elements": {
                                    "description": "1 to 10 carousel cards, required when `type` is `element`.",
                                    "type": "array",
                                    "items": {
                                      "type": "object",
                                      "properties": {
                                        "title": {
                                          "type": "string",
                                          "description": "Card title, cut to 80 characters. Supports `{name}` and spintax."
                                        },
                                        "subtitle": {
                                          "type": "string",
                                          "description": "Text under the title, cut to 80 characters. Supports `{name}` and spintax."
                                        },
                                        "image": {
                                          "type": "string",
                                          "description": "Public URL of the card image."
                                        },
                                        "url": {
                                          "type": "string",
                                          "description": "Link opened when the card itself is tapped."
                                        },
                                        "buttons": {
                                          "description": "Up to 3 link buttons on the card. Can be `[]`.",
                                          "type": "array",
                                          "items": {
                                            "type": "object",
                                            "properties": {
                                              "type": {
                                                "type": "string",
                                                "enum": [
                                                  "web_url"
                                                ],
                                                "description": "Always `web_url`."
                                              },
                                              "title": {
                                                "type": "string",
                                                "description": "Button label."
                                              },
                                              "url": {
                                                "type": "string",
                                                "description": "The link opened when the button is tapped."
                                              }
                                            },
                                            "required": [
                                              "type",
                                              "title",
                                              "url"
                                            ]
                                          }
                                        }
                                      },
                                      "required": [
                                        "title",
                                        "buttons"
                                      ]
                                    }
                                  },
                                  "isTrackLink": {
                                    "type": "boolean",
                                    "description": "Instagram and Facebook only. With `true`, the links in `buttons` and `elements` are sent as `rplz.link` short links, so their clicks show up in the link report. `true` when left..."
                                  },
                                  "followUp": {
                                    "type": "object",
                                    "description": "A reminder when no link was tapped, Instagram and Facebook only. When left out, no reminder is sent.",
                                    "properties": {
                                      "isActive": {
                                        "type": "boolean",
                                        "description": "Sends one reminder when the person has not tapped any link of this message after `delay`. Needs `isTrackLink`, and a first message with a button when the opening is a DM to a co..."
                                      },
                                      "delay": {
                                        "type": "number",
                                        "enum": [
                                          600,
                                          1800,
                                          3600,
                                          10800,
                                          21600,
                                          43200,
                                          82800
                                        ],
                                        "description": "Seconds to wait before the reminder: `600`, `1800`, `3600`, `10800`, `21600`, `43200` or `82800`, within the 24 hours Meta allows after the last message of the person."
                                      },
                                      "text": {
                                        "type": "string",
                                        "maxLength": 640,
                                        "description": "The reminder, sent with the same links again. Supports `{name}` and spintax."
                                      }
                                    },
                                    "required": [
                                      "isActive",
                                      "delay",
                                      "text"
                                    ]
                                  }
                                },
                                "required": [
                                  "text",
                                  "buttons"
                                ]
                              },
                              "input": {
                                "type": "object",
                                "description": "Asks for an email or phone number before the Follow-up Message, Instagram and Facebook only. Not asked when left out.",
                                "properties": {
                                  "isActive": {
                                    "type": "boolean",
                                    "description": "Asks for an email or phone number after the person taps a button, before the Follow-up Message. A valid answer is saved to the contact, then the links are sent. After 3 invalid ..."
                                  },
                                  "type": {
                                    "type": "string",
                                    "enum": [
                                      "email",
                                      "phone"
                                    ],
                                    "description": "`email` or `phone`. On Facebook the question comes with a button that fills in the email or phone number from the profile of the person, when the profile has one. Instagram does..."
                                  },
                                  "text": {
                                    "type": "string",
                                    "maxLength": 640,
                                    "description": "The question. Supports `{name}` and spintax. Nothing is asked while it is empty."
                                  },
                                  "retryText": {
                                    "type": "string",
                                    "maxLength": 640,
                                    "description": "Sent when the answer is not a valid email or phone number. Supports `{name}` and spintax. `text` is sent again when it is empty."
                                  },
                                  "tag": {
                                    "type": "string",
                                    "maxLength": 30,
                                    "description": "Tag added to the contact after a valid answer, to find the contacts of this automation. No tag when left out or empty."
                                  }
                                },
                                "required": [
                                  "isActive",
                                  "type",
                                  "text",
                                  "retryText"
                                ]
                              }
                            },
                            "required": [
                              "postback",
                              "additional",
                              "webUrl"
                            ]
                          }
                        },
                        "required": [
                          "keyword"
                        ]
                      }
                    }
                  },
                  "required": [
                    "isExactMatch",
                    "values"
                  ]
                },
                "condition": {
                  "type": "object",
                  "description": "DM only comments with one of these keywords. Ignored when `type` is `keyword`.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the condition on. With `false`, every comment that passes `exception` gets a reply."
                    },
                    "isExactMatch": {
                      "type": "boolean",
                      "description": "`false`: the text must contain a keyword. `true`: it must equal one."
                    },
                    "keywords": {
                      "description": "Keywords the text needs to get an answer.",
                      "type": "array",
                      "items": {
                        "type": "string"
                      }
                    }
                  },
                  "required": [
                    "isActive",
                    "isExactMatch",
                    "keywords"
                  ]
                },
                "delay": {
                  "type": "object",
                  "description": "Waits before sending. Keep it short for Instagram Live comments.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the delay on."
                    },
                    "value": {
                      "type": "number",
                      "minimum": 0,
                      "maximum": 3600,
                      "description": "How long to wait, in seconds, up to 3600 (60 minutes). Values are rounded up to the next 10 seconds up to 60, and to the next minute above that. The dashboard offers 10 seconds ..."
                    },
                    "type": {
                      "type": "string",
                      "enum": [
                        "second",
                        "minute"
                      ],
                      "description": "Send `second`. The value is always read as seconds."
                    }
                  },
                  "required": [
                    "isActive",
                    "value",
                    "type"
                  ]
                },
                "limit": {
                  "type": "object",
                  "description": "Answers each person only once in a while: per post for comments, per account for DMs. When left out, the saved setting is kept.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the limit on."
                    },
                    "value": {
                      "type": "number",
                      "enum": [
                        3600,
                        21600,
                        86400,
                        604800,
                        2592000
                      ],
                      "description": "The period, in seconds, in which the same person is answered at most `count` times: 1 hour, 6 hours, 24 hours, 7 days, or 30 days. It starts at their first answer."
                    },
                    "count": {
                      "type": "number",
                      "minimum": 1,
                      "maximum": 100,
                      "description": "How many times the same person is answered within `value`, 1 to 100. Default 1. With 3, their 4th comment or message in the period is skipped."
                    }
                  },
                  "required": [
                    "isActive",
                    "value"
                  ]
                },
                "knowledgeIds": {
                  "description": "IDs of the knowledge the AI reads when `type` is `ai`, up to 5. When left out, the saved setting is kept.",
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                }
              },
              "required": [
                "isActive",
                "type",
                "text",
                "prompt",
                "opening",
                "keyword",
                "condition",
                "delay"
              ]
            },
            "story": {
              "type": "object",
              "description": "Sends a DM to the people who reply to an Instagram Story.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the module on. With `false`, the other fields are saved but not used. Runs on Instagram only."
                },
                "type": {
                  "type": "string",
                  "enum": [
                    "ai",
                    "text",
                    "opening",
                    "keyword"
                  ],
                  "description": "What is sent: `text` sends `text`, `ai` lets the AI write it from `prompt`, `keyword` sends the matching item of `keyword.values`, `opening` sends the button flow in `opening`."
                },
                "text": {
                  "type": "string",
                  "description": "The DM for `text`. Supports `{name}` and spintax. Send `\"\"` for the other types."
                },
                "prompt": {
                  "type": "string",
                  "description": "Instructions for `ai`. Send `\"\"` for the other types."
                },
                "opening": {
                  "type": "object",
                  "description": "The button flow for `opening`, with the same fields as in the Message module. Send it for every `type`.",
                  "properties": {
                    "postback": {
                      "type": "object",
                      "description": "First Message, sent right after the comment. Its button only asks the person to tap, which lets Repliz send the rest.",
                      "properties": {
                        "isActive": {
                          "type": "boolean",
                          "description": "With `false`, the flow starts at `additional`, or at `webUrl` if that is off too."
                        },
                        "text": {
                          "type": "string",
                          "description": "Message text. Supports `{name}` and spintax."
                        },
                        "image": {
                          "type": "string",
                          "description": "Public image URL shown above the text."
                        },
                        "button": {
                          "type": "object",
                          "description": "The one button of this message.",
                          "properties": {
                            "type": {
                              "type": "string",
                              "enum": [
                                "postback",
                                "web_url"
                              ],
                              "description": "Send `postback`."
                            },
                            "title": {
                              "type": "string",
                              "description": "Button label, for example `Send me the link`."
                            },
                            "payload": {
                              "type": "string",
                              "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                            },
                            "url": {
                              "type": "string",
                              "description": "Not used by `postback` buttons. Send `\"\"`."
                            }
                          },
                          "required": [
                            "type",
                            "title"
                          ]
                        }
                      },
                      "required": [
                        "isActive",
                        "text",
                        "button"
                      ]
                    },
                    "additional": {
                      "type": "object",
                      "description": "Additional Message, sent when the person taps the First Message button. Same fields as `postback`, plus `isPreventBeforeFollow`.",
                      "properties": {
                        "isActive": {
                          "type": "boolean",
                          "description": "With `false`, tapping the First Message button sends `webUrl` straight away."
                        },
                        "isPreventBeforeFollow": {
                          "type": "boolean",
                          "description": "Instagram only. With `true`, the person must follow the account before getting `webUrl`. Until then, tapping the button sends this message again."
                        },
                        "text": {
                          "type": "string",
                          "description": "Message text, for example `Follow us first, then tap the button again`. Supports `{name}` and spintax."
                        },
                        "image": {
                          "type": "string",
                          "description": "Public image URL shown above the text."
                        },
                        "button": {
                          "type": "object",
                          "description": "The one button of this message, with the same fields as `opening.postback.button`.",
                          "properties": {
                            "type": {
                              "type": "string",
                              "enum": [
                                "postback",
                                "web_url"
                              ],
                              "description": "Send `postback`."
                            },
                            "title": {
                              "type": "string",
                              "description": "Button label, for example `Send me the link`."
                            },
                            "payload": {
                              "type": "string",
                              "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                            },
                            "url": {
                              "type": "string",
                              "description": "Not used by `postback` buttons. Send `\"\"`."
                            }
                          },
                          "required": [
                            "type",
                            "title"
                          ]
                        }
                      },
                      "required": [
                        "isActive",
                        "isPreventBeforeFollow",
                        "text",
                        "button"
                      ]
                    },
                    "webUrl": {
                      "type": "object",
                      "description": "Follow-up Message, the last step, with the links you want to give.",
                      "properties": {
                        "type": {
                          "type": "string",
                          "enum": [
                            "button",
                            "element"
                          ],
                          "description": "`button` (default) sends `text`, `image`, and `buttons`. `element` sends a carousel of `elements` instead."
                        },
                        "text": {
                          "type": "string",
                          "description": "Message text, used by `button`. Supports `{name}` and spintax."
                        },
                        "image": {
                          "type": "string",
                          "description": "Public image URL shown with the message, used by `button`."
                        },
                        "buttons": {
                          "description": "Up to 3 link buttons, used by `button`. Send `[]` when `type` is `element`.",
                          "type": "array",
                          "items": {
                            "type": "object",
                            "properties": {
                              "type": {
                                "type": "string",
                                "enum": [
                                  "web_url"
                                ],
                                "description": "Always `web_url`."
                              },
                              "title": {
                                "type": "string",
                                "description": "Button label."
                              },
                              "url": {
                                "type": "string",
                                "description": "The link opened when the button is tapped."
                              }
                            },
                            "required": [
                              "title",
                              "url"
                            ]
                          }
                        },
                        "elements": {
                          "description": "1 to 10 carousel cards, required when `type` is `element`.",
                          "type": "array",
                          "items": {
                            "type": "object",
                            "properties": {
                              "title": {
                                "type": "string",
                                "description": "Card title, cut to 80 characters. Supports `{name}` and spintax."
                              },
                              "subtitle": {
                                "type": "string",
                                "description": "Text under the title, cut to 80 characters. Supports `{name}` and spintax."
                              },
                              "image": {
                                "type": "string",
                                "description": "Public URL of the card image."
                              },
                              "url": {
                                "type": "string",
                                "description": "Link opened when the card itself is tapped."
                              },
                              "buttons": {
                                "description": "Up to 3 link buttons on the card. Can be `[]`.",
                                "type": "array",
                                "items": {
                                  "type": "object",
                                  "properties": {
                                    "type": {
                                      "type": "string",
                                      "enum": [
                                        "web_url"
                                      ],
                                      "description": "Always `web_url`."
                                    },
                                    "title": {
                                      "type": "string",
                                      "description": "Button label."
                                    },
                                    "url": {
                                      "type": "string",
                                      "description": "The link opened when the button is tapped."
                                    }
                                  },
                                  "required": [
                                    "type",
                                    "title",
                                    "url"
                                  ]
                                }
                              }
                            },
                            "required": [
                              "title",
                              "buttons"
                            ]
                          }
                        },
                        "isTrackLink": {
                          "type": "boolean",
                          "description": "Instagram and Facebook only. With `true`, the links in `buttons` and `elements` are sent as `rplz.link` short links, so their clicks show up in the link report. `true` when left..."
                        },
                        "followUp": {
                          "type": "object",
                          "description": "A reminder when no link was tapped, Instagram and Facebook only. When left out, no reminder is sent.",
                          "properties": {
                            "isActive": {
                              "type": "boolean",
                              "description": "Sends one reminder when the person has not tapped any link of this message after `delay`. Needs `isTrackLink`, and a first message with a button when the opening is a DM to a co..."
                            },
                            "delay": {
                              "type": "number",
                              "enum": [
                                600,
                                1800,
                                3600,
                                10800,
                                21600,
                                43200,
                                82800
                              ],
                              "description": "Seconds to wait before the reminder: `600`, `1800`, `3600`, `10800`, `21600`, `43200` or `82800`, within the 24 hours Meta allows after the last message of the person."
                            },
                            "text": {
                              "type": "string",
                              "maxLength": 640,
                              "description": "The reminder, sent with the same links again. Supports `{name}` and spintax."
                            }
                          },
                          "required": [
                            "isActive",
                            "delay",
                            "text"
                          ]
                        }
                      },
                      "required": [
                        "text",
                        "buttons"
                      ]
                    },
                    "input": {
                      "type": "object",
                      "description": "Asks for an email or phone number before the Follow-up Message, Instagram and Facebook only. Not asked when left out.",
                      "properties": {
                        "isActive": {
                          "type": "boolean",
                          "description": "Asks for an email or phone number after the person taps a button, before the Follow-up Message. A valid answer is saved to the contact, then the links are sent. After 3 invalid ..."
                        },
                        "type": {
                          "type": "string",
                          "enum": [
                            "email",
                            "phone"
                          ],
                          "description": "`email` or `phone`. On Facebook the question comes with a button that fills in the email or phone number from the profile of the person, when the profile has one. Instagram does..."
                        },
                        "text": {
                          "type": "string",
                          "maxLength": 640,
                          "description": "The question. Supports `{name}` and spintax. Nothing is asked while it is empty."
                        },
                        "retryText": {
                          "type": "string",
                          "maxLength": 640,
                          "description": "Sent when the answer is not a valid email or phone number. Supports `{name}` and spintax. `text` is sent again when it is empty."
                        },
                        "tag": {
                          "type": "string",
                          "maxLength": 30,
                          "description": "Tag added to the contact after a valid answer, to find the contacts of this automation. No tag when left out or empty."
                        }
                      },
                      "required": [
                        "isActive",
                        "type",
                        "text",
                        "retryText"
                      ]
                    }
                  },
                  "required": [
                    "postback",
                    "additional",
                    "webUrl"
                  ]
                },
                "keyword": {
                  "type": "object",
                  "description": "Keyword DMs, used by `keyword`, matched against the text of the story reply. For the other types, send it with `values: []`.",
                  "properties": {
                    "isExactMatch": {
                      "type": "boolean",
                      "description": "`false`: a keyword matches when the text contains it. `true`: the whole text must equal the keyword. Case-insensitive either way."
                    },
                    "values": {
                      "description": "Keyword and answer pairs. They are checked in order and the first match is sent.",
                      "type": "array",
                      "items": {
                        "type": "object",
                        "properties": {
                          "id": {
                            "type": "string",
                            "description": "Identifies an opening keyword in its button payloads. Send it back unchanged so buttons already sent keep working; a missing, non-UUID or duplicate id is replaced with a new one..."
                          },
                          "keyword": {
                            "type": "string",
                            "description": "The word or phrase to match. Leave it empty for a fallback that answers every message no other keyword matches, wherever it sits in the list. With more than one empty keyword, t..."
                          },
                          "type": {
                            "type": "string",
                            "enum": [
                              "text",
                              "opening"
                            ],
                            "description": "text: reply with text, opening: reply with an opening message with buttons (Instagram and Facebook only). Text when left out"
                          },
                          "text": {
                            "type": "string",
                            "description": "Reply for this keyword, required unless type is 'opening'"
                          },
                          "opening": {
                            "type": "object",
                            "description": "Opening message for this keyword, for type 'opening'",
                            "properties": {
                              "postback": {
                                "type": "object",
                                "description": "First Message, sent right after the comment. Its button only asks the person to tap, which lets Repliz send the rest.",
                                "properties": {
                                  "isActive": {
                                    "type": "boolean",
                                    "description": "With `false`, the flow starts at `additional`, or at `webUrl` if that is off too."
                                  },
                                  "text": {
                                    "type": "string",
                                    "description": "Message text. Supports `{name}` and spintax."
                                  },
                                  "image": {
                                    "type": "string",
                                    "description": "Public image URL shown above the text."
                                  },
                                  "button": {
                                    "type": "object",
                                    "description": "The one button of this message.",
                                    "properties": {
                                      "type": {
                                        "type": "string",
                                        "enum": [
                                          "postback",
                                          "web_url"
                                        ],
                                        "description": "Send `postback`."
                                      },
                                      "title": {
                                        "type": "string",
                                        "description": "Button label, for example `Send me the link`."
                                      },
                                      "payload": {
                                        "type": "string",
                                        "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                                      },
                                      "url": {
                                        "type": "string",
                                        "description": "Not used by `postback` buttons. Send `\"\"`."
                                      }
                                    },
                                    "required": [
                                      "type",
                                      "title"
                                    ]
                                  }
                                },
                                "required": [
                                  "isActive",
                                  "text",
                                  "button"
                                ]
                              },
                              "additional": {
                                "type": "object",
                                "description": "Additional Message, sent when the person taps the First Message button. Same fields as `postback`, plus `isPreventBeforeFollow`.",
                                "properties": {
                                  "isActive": {
                                    "type": "boolean",
                                    "description": "With `false`, tapping the First Message button sends `webUrl` straight away."
                                  },
                                  "isPreventBeforeFollow": {
                                    "type": "boolean",
                                    "description": "Instagram only. With `true`, the person must follow the account before getting `webUrl`. Until then, tapping the button sends this message again."
                                  },
                                  "text": {
                                    "type": "string",
                                    "description": "Message text, for example `Follow us first, then tap the button again`. Supports `{name}` and spintax."
                                  },
                                  "image": {
                                    "type": "string",
                                    "description": "Public image URL shown above the text."
                                  },
                                  "button": {
                                    "type": "object",
                                    "description": "The one button of this message, with the same fields as `opening.postback.button`.",
                                    "properties": {
                                      "type": {
                                        "type": "string",
                                        "enum": [
                                          "postback",
                                          "web_url"
                                        ],
                                        "description": "Send `postback`."
                                      },
                                      "title": {
                                        "type": "string",
                                        "description": "Button label, for example `Send me the link`."
                                      },
                                      "payload": {
                                        "type": "string",
                                        "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                                      },
                                      "url": {
                                        "type": "string",
                                        "description": "Not used by `postback` buttons. Send `\"\"`."
                                      }
                                    },
                                    "required": [
                                      "type",
                                      "title"
                                    ]
                                  }
                                },
                                "required": [
                                  "isActive",
                                  "isPreventBeforeFollow",
                                  "text",
                                  "button"
                                ]
                              },
                              "webUrl": {
                                "type": "object",
                                "description": "Follow-up Message, the last step, with the links you want to give.",
                                "properties": {
                                  "type": {
                                    "type": "string",
                                    "enum": [
                                      "button",
                                      "element"
                                    ],
                                    "description": "`button` (default) sends `text`, `image`, and `buttons`. `element` sends a carousel of `elements` instead."
                                  },
                                  "text": {
                                    "type": "string",
                                    "description": "Message text, used by `button`. Supports `{name}` and spintax."
                                  },
                                  "image": {
                                    "type": "string",
                                    "description": "Public image URL shown with the message, used by `button`."
                                  },
                                  "buttons": {
                                    "description": "Up to 3 link buttons, used by `button`. Send `[]` when `type` is `element`.",
                                    "type": "array",
                                    "items": {
                                      "type": "object",
                                      "properties": {
                                        "type": {
                                          "type": "string",
                                          "enum": [
                                            "web_url"
                                          ],
                                          "description": "Always `web_url`."
                                        },
                                        "title": {
                                          "type": "string",
                                          "description": "Button label."
                                        },
                                        "url": {
                                          "type": "string",
                                          "description": "The link opened when the button is tapped."
                                        }
                                      },
                                      "required": [
                                        "title",
                                        "url"
                                      ]
                                    }
                                  },
                                  "elements": {
                                    "description": "1 to 10 carousel cards, required when `type` is `element`.",
                                    "type": "array",
                                    "items": {
                                      "type": "object",
                                      "properties": {
                                        "title": {
                                          "type": "string",
                                          "description": "Card title, cut to 80 characters. Supports `{name}` and spintax."
                                        },
                                        "subtitle": {
                                          "type": "string",
                                          "description": "Text under the title, cut to 80 characters. Supports `{name}` and spintax."
                                        },
                                        "image": {
                                          "type": "string",
                                          "description": "Public URL of the card image."
                                        },
                                        "url": {
                                          "type": "string",
                                          "description": "Link opened when the card itself is tapped."
                                        },
                                        "buttons": {
                                          "description": "Up to 3 link buttons on the card. Can be `[]`.",
                                          "type": "array",
                                          "items": {
                                            "type": "object",
                                            "properties": {
                                              "type": {
                                                "type": "string",
                                                "enum": [
                                                  "web_url"
                                                ],
                                                "description": "Always `web_url`."
                                              },
                                              "title": {
                                                "type": "string",
                                                "description": "Button label."
                                              },
                                              "url": {
                                                "type": "string",
                                                "description": "The link opened when the button is tapped."
                                              }
                                            },
                                            "required": [
                                              "type",
                                              "title",
                                              "url"
                                            ]
                                          }
                                        }
                                      },
                                      "required": [
                                        "title",
                                        "buttons"
                                      ]
                                    }
                                  },
                                  "isTrackLink": {
                                    "type": "boolean",
                                    "description": "Instagram and Facebook only. With `true`, the links in `buttons` and `elements` are sent as `rplz.link` short links, so their clicks show up in the link report. `true` when left..."
                                  },
                                  "followUp": {
                                    "type": "object",
                                    "description": "A reminder when no link was tapped, Instagram and Facebook only. When left out, no reminder is sent.",
                                    "properties": {
                                      "isActive": {
                                        "type": "boolean",
                                        "description": "Sends one reminder when the person has not tapped any link of this message after `delay`. Needs `isTrackLink`, and a first message with a button when the opening is a DM to a co..."
                                      },
                                      "delay": {
                                        "type": "number",
                                        "enum": [
                                          600,
                                          1800,
                                          3600,
                                          10800,
                                          21600,
                                          43200,
                                          82800
                                        ],
                                        "description": "Seconds to wait before the reminder: `600`, `1800`, `3600`, `10800`, `21600`, `43200` or `82800`, within the 24 hours Meta allows after the last message of the person."
                                      },
                                      "text": {
                                        "type": "string",
                                        "maxLength": 640,
                                        "description": "The reminder, sent with the same links again. Supports `{name}` and spintax."
                                      }
                                    },
                                    "required": [
                                      "isActive",
                                      "delay",
                                      "text"
                                    ]
                                  }
                                },
                                "required": [
                                  "text",
                                  "buttons"
                                ]
                              },
                              "input": {
                                "type": "object",
                                "description": "Asks for an email or phone number before the Follow-up Message, Instagram and Facebook only. Not asked when left out.",
                                "properties": {
                                  "isActive": {
                                    "type": "boolean",
                                    "description": "Asks for an email or phone number after the person taps a button, before the Follow-up Message. A valid answer is saved to the contact, then the links are sent. After 3 invalid ..."
                                  },
                                  "type": {
                                    "type": "string",
                                    "enum": [
                                      "email",
                                      "phone"
                                    ],
                                    "description": "`email` or `phone`. On Facebook the question comes with a button that fills in the email or phone number from the profile of the person, when the profile has one. Instagram does..."
                                  },
                                  "text": {
                                    "type": "string",
                                    "maxLength": 640,
                                    "description": "The question. Supports `{name}` and spintax. Nothing is asked while it is empty."
                                  },
                                  "retryText": {
                                    "type": "string",
                                    "maxLength": 640,
                                    "description": "Sent when the answer is not a valid email or phone number. Supports `{name}` and spintax. `text` is sent again when it is empty."
                                  },
                                  "tag": {
                                    "type": "string",
                                    "maxLength": 30,
                                    "description": "Tag added to the contact after a valid answer, to find the contacts of this automation. No tag when left out or empty."
                                  }
                                },
                                "required": [
                                  "isActive",
                                  "type",
                                  "text",
                                  "retryText"
                                ]
                              }
                            },
                            "required": [
                              "postback",
                              "additional",
                              "webUrl"
                            ]
                          }
                        },
                        "required": [
                          "keyword"
                        ]
                      }
                    }
                  },
                  "required": [
                    "isExactMatch",
                    "values"
                  ]
                },
                "condition": {
                  "type": "object",
                  "description": "DM only story replies with one of these keywords. Ignored when `type` is `keyword`.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the condition on. With `false`, every comment that passes `exception` gets a reply."
                    },
                    "isExactMatch": {
                      "type": "boolean",
                      "description": "`false`: the text must contain a keyword. `true`: it must equal one."
                    },
                    "keywords": {
                      "description": "Keywords the text needs to get an answer.",
                      "type": "array",
                      "items": {
                        "type": "string"
                      }
                    }
                  },
                  "required": [
                    "isActive",
                    "isExactMatch",
                    "keywords"
                  ]
                },
                "delay": {
                  "type": "object",
                  "description": "Waits before sending.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the delay on."
                    },
                    "value": {
                      "type": "number",
                      "minimum": 0,
                      "maximum": 3600,
                      "description": "How long to wait, in seconds, up to 3600 (60 minutes). Values are rounded up to the next 10 seconds up to 60, and to the next minute above that. The dashboard offers 10 seconds ..."
                    },
                    "type": {
                      "type": "string",
                      "enum": [
                        "second",
                        "minute"
                      ],
                      "description": "Send `second`. The value is always read as seconds."
                    }
                  },
                  "required": [
                    "isActive",
                    "value",
                    "type"
                  ]
                },
                "limit": {
                  "type": "object",
                  "description": "Answers each person only once in a while: per post for comments, per account for DMs. When left out, the saved setting is kept.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the limit on."
                    },
                    "value": {
                      "type": "number",
                      "enum": [
                        3600,
                        21600,
                        86400,
                        604800,
                        2592000
                      ],
                      "description": "The period, in seconds, in which the same person is answered at most `count` times: 1 hour, 6 hours, 24 hours, 7 days, or 30 days. It starts at their first answer."
                    },
                    "count": {
                      "type": "number",
                      "minimum": 1,
                      "maximum": 100,
                      "description": "How many times the same person is answered within `value`, 1 to 100. Default 1. With 3, their 4th comment or message in the period is skipped."
                    }
                  },
                  "required": [
                    "isActive",
                    "value"
                  ]
                },
                "knowledgeIds": {
                  "description": "IDs of the knowledge the AI reads when `type` is `ai`, up to 5. When left out, the saved setting is kept.",
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                },
                "react": {
                  "type": "object",
                  "description": "Instagram only. Reacts to every story reply this action handles, together with the answer (after `delay`), also when `limit` skips the answer. When left out, the saved setting i...",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Reacts to the message of the person with `emoji`."
                    },
                    "emoji": {
                      "type": "string",
                      "enum": [
                        "❤️",
                        "🔥",
                        "😍",
                        "😂",
                        "👍",
                        "🙏"
                      ],
                      "description": "The reaction: ❤️, 🔥, 😍, 😂, 👍 or 🙏."
                    }
                  },
                  "required": [
                    "isActive",
                    "emoji"
                  ]
                }
              },
              "required": [
                "isActive",
                "type",
                "text",
                "prompt",
                "opening",
                "keyword",
                "condition",
                "delay"
              ]
            }
          },
          "required": [
            "delete",
            "reply",
            "like",
            "message",
            "story"
          ]
        }
      },
      "required": [
        "contentId",
        "accountId",
        "config"
      ]
    }
  },
  {
    "name": "repliz_get_automation_by_automationid",
    "description": "API Get One Automation — (GET /public/automation/{automationId}) — Retrieve detailed information of a specific automation. This endpoint is used to get the complete configuration of a content automation before viewing or modifying it. Parameter...",
    "method": "GET",
    "path": "/public/automation/{automationId}",
    "pathParams": [
      "automationId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "automationId": {
          "type": "string",
          "description": "ID of the automation, the `automationId` returned by Create Automation or the `_id` from Get Automation."
        }
      },
      "required": [
        "automationId"
      ]
    }
  },
  {
    "name": "repliz_update_automation_by_automationid",
    "description": "API Update Automation — (PUT /public/automation/{automationId}) — Update an existing content automation. This endpoint is used to modify an automation's configuration, including its trigger conditions, actions, or status. Parameters: - automat...",
    "method": "PUT",
    "path": "/public/automation/{automationId}",
    "pathParams": [
      "automationId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "config",
        "config"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "automationId": {
          "type": "string",
          "description": "ID of the automation, the `automationId` returned by Create Automation or the `_id` from Get Automation."
        },
        "config": {
          "type": "object",
          "description": "The automation modules for this post: `delete`, `reply`, `like`, `message`, and `story`. Send every module, with `isActive: false` for the ones you do not use.",
          "properties": {
            "delete": {
              "type": "object",
              "description": "Deletes matching comments.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the module on. With `false`, the other fields are saved but not used."
                },
                "type": {
                  "type": "string",
                  "enum": [
                    "ai",
                    "keyword"
                  ],
                  "description": "How a comment is picked: `keyword` deletes comments that contain one of `keywords`, `ai` asks the AI whether the comment fits `prompt`."
                },
                "keywords": {
                  "description": "Words or phrases to delete on, used by `keyword`. Case-insensitive, and a comment matches when it contains one anywhere. Send `[]` when `type` is `ai`.",
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                },
                "prompt": {
                  "type": "string",
                  "description": "What the AI should delete, used by `ai`, for example `Delete spam, scam links, and hate speech`. Send `\"\"` when `type` is `keyword`."
                }
              },
              "required": [
                "isActive",
                "type",
                "keywords",
                "prompt"
              ]
            },
            "reply": {
              "type": "object",
              "description": "Replies to comments in public.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the module on. With `false`, the other fields are saved but not used."
                },
                "type": {
                  "type": "string",
                  "enum": [
                    "ai",
                    "text",
                    "keyword"
                  ],
                  "description": "Where the reply comes from: `text` always sends `text`, `keyword` sends the matching item of `keyword.values`, `ai` lets the AI write it from `prompt`."
                },
                "text": {
                  "type": "string",
                  "description": "The reply for `text`. Supports `{name}` for the commenter name and spintax such as `{Hi|Hello}`. Send `\"\"` for the other types."
                },
                "image": {
                  "type": "object",
                  "description": "An image posted with every reply, whatever the `type`. Sent on Facebook, Threads, TikTok, and LinkedIn, and ignored on Instagram and YouTube.",
                  "properties": {
                    "url": {
                      "type": "string",
                      "description": "Public URL of the image. The platform downloads it from here."
                    },
                    "thumbnail": {
                      "type": "string",
                      "description": "Smaller preview shown in Repliz. It is not sent to the platform or the recipient."
                    },
                    "mimetype": {
                      "type": "string",
                      "description": "MIME type of the image, like `image/jpeg` or `image/png`."
                    }
                  },
                  "required": [
                    "url",
                    "mimetype"
                  ]
                },
                "prompt": {
                  "type": "string",
                  "description": "Instructions for `ai`: tone, language, and what the reply should say. Send `\"\"` for the other types."
                },
                "isIncludeContentContext": {
                  "type": "boolean",
                  "description": "Used by `ai`. With `true`, the AI also reads the post title, type, caption, and media, so it can answer questions about the post itself."
                },
                "isIncludeLiveComment": {
                  "type": "boolean",
                  "description": "Instagram only. Also reply to comments on an Instagram Live while it is on air. Off when left out."
                },
                "keyword": {
                  "type": "object",
                  "description": "Keyword replies, used by `keyword`. For the other types, send it with `values: []`.",
                  "properties": {
                    "isExactMatch": {
                      "type": "boolean",
                      "description": "`false`: a keyword matches when the comment contains it. `true`: the whole comment must equal the keyword. Case-insensitive either way."
                    },
                    "values": {
                      "description": "Keyword and reply pairs. They are checked in order and the first match is sent. A comment that matches none gets the item with an empty keyword, or no reply when there is none.",
                      "type": "array",
                      "items": {
                        "type": "object",
                        "properties": {
                          "keyword": {
                            "type": "string",
                            "description": "The word or phrase to match. Leave it empty for the default reply to comments no other keyword matches, wherever it sits in the list. With more than one empty keyword, the first..."
                          },
                          "text": {
                            "type": "string",
                            "description": "The reply for this keyword. Supports `{name}` and spintax."
                          }
                        },
                        "required": [
                          "keyword",
                          "text"
                        ]
                      }
                    }
                  },
                  "required": [
                    "isExactMatch",
                    "values"
                  ]
                },
                "exception": {
                  "type": "object",
                  "description": "Comments that never get a reply. Checked first, for every `type`. Off when left out.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the exception list on."
                    },
                    "isExactMatch": {
                      "type": "boolean",
                      "description": "`false`: skip comments that contain a keyword. `true`: skip only comments equal to a keyword."
                    },
                    "keywords": {
                      "description": "Keywords that block the reply, for example `[\"admin\", \"giveaway\"]`.",
                      "type": "array",
                      "items": {
                        "type": "string"
                      }
                    }
                  },
                  "required": [
                    "isActive",
                    "isExactMatch",
                    "keywords"
                  ]
                },
                "condition": {
                  "type": "object",
                  "description": "Reply only to comments with one of these keywords. Ignored when `type` is `keyword`, because `keyword.values` already decides.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the condition on. With `false`, every comment that passes `exception` gets a reply."
                    },
                    "isExactMatch": {
                      "type": "boolean",
                      "description": "`false`: the text must contain a keyword. `true`: it must equal one."
                    },
                    "keywords": {
                      "description": "Keywords the text needs to get an answer.",
                      "type": "array",
                      "items": {
                        "type": "string"
                      }
                    }
                  },
                  "required": [
                    "isActive",
                    "isExactMatch",
                    "keywords"
                  ]
                },
                "delay": {
                  "type": "object",
                  "description": "Waits before replying, so replies do not arrive the same second as the comment.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the delay on."
                    },
                    "value": {
                      "type": "number",
                      "minimum": 0,
                      "maximum": 3600,
                      "description": "How long to wait, in seconds, up to 3600 (60 minutes). Values are rounded up to the next 10 seconds up to 60, and to the next minute above that. The dashboard offers 10 seconds ..."
                    },
                    "type": {
                      "type": "string",
                      "enum": [
                        "second",
                        "minute"
                      ],
                      "description": "Send `second`. The value is always read as seconds."
                    }
                  },
                  "required": [
                    "isActive",
                    "value",
                    "type"
                  ]
                },
                "limit": {
                  "type": "object",
                  "description": "Answers each person only once in a while: per post for comments, per account for DMs. When left out, the saved setting is kept.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the limit on."
                    },
                    "value": {
                      "type": "number",
                      "enum": [
                        3600,
                        21600,
                        86400,
                        604800,
                        2592000
                      ],
                      "description": "The period, in seconds, in which the same person is answered at most `count` times: 1 hour, 6 hours, 24 hours, 7 days, or 30 days. It starts at their first answer."
                    },
                    "count": {
                      "type": "number",
                      "minimum": 1,
                      "maximum": 100,
                      "description": "How many times the same person is answered within `value`, 1 to 100. Default 1. With 3, their 4th comment or message in the period is skipped."
                    }
                  },
                  "required": [
                    "isActive",
                    "value"
                  ]
                },
                "knowledgeIds": {
                  "description": "IDs of the knowledge the AI reads when `type` is `ai`, up to 5. When left out, the saved setting is kept.",
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                }
              },
              "required": [
                "isActive",
                "type",
                "text",
                "prompt",
                "isIncludeContentContext",
                "keyword",
                "condition",
                "delay"
              ]
            },
            "like": {
              "type": "object",
              "description": "Likes comments.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Likes every new comment from other people."
                }
              },
              "required": [
                "isActive"
              ]
            },
            "message": {
              "type": "object",
              "description": "Sends a DM to the people who comment.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the module on. With `false`, the other fields are saved but not used."
                },
                "type": {
                  "type": "string",
                  "enum": [
                    "ai",
                    "text",
                    "opening",
                    "keyword"
                  ],
                  "description": "What is sent: `text` sends `text`, `ai` lets the AI write it from `prompt`, `keyword` sends the matching item of `keyword.values`, `opening` sends the button flow in `opening`."
                },
                "text": {
                  "type": "string",
                  "description": "The DM for `text`. Supports `{name}` and spintax. Send `\"\"` for the other types."
                },
                "prompt": {
                  "type": "string",
                  "description": "Instructions for `ai`. Send `\"\"` for the other types."
                },
                "isIncludeLiveComment": {
                  "type": "boolean",
                  "description": "Instagram only. Also DM commenters on an Instagram Live, while it is on air. Off when left out."
                },
                "opening": {
                  "type": "object",
                  "description": "The button flow for `opening`: First Message, Additional Message, then Follow-up Message with your links. Send it for every `type`.",
                  "properties": {
                    "postback": {
                      "type": "object",
                      "description": "First Message, sent right after the comment. Its button only asks the person to tap, which lets Repliz send the rest.",
                      "properties": {
                        "isActive": {
                          "type": "boolean",
                          "description": "With `false`, the flow starts at `additional`, or at `webUrl` if that is off too."
                        },
                        "text": {
                          "type": "string",
                          "description": "Message text. Supports `{name}` and spintax."
                        },
                        "image": {
                          "type": "string",
                          "description": "Public image URL shown above the text."
                        },
                        "button": {
                          "type": "object",
                          "description": "The one button of this message.",
                          "properties": {
                            "type": {
                              "type": "string",
                              "enum": [
                                "postback",
                                "web_url"
                              ],
                              "description": "Send `postback`."
                            },
                            "title": {
                              "type": "string",
                              "description": "Button label, for example `Send me the link`."
                            },
                            "payload": {
                              "type": "string",
                              "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                            },
                            "url": {
                              "type": "string",
                              "description": "Not used by `postback` buttons. Send `\"\"`."
                            }
                          },
                          "required": [
                            "type",
                            "title"
                          ]
                        }
                      },
                      "required": [
                        "isActive",
                        "text",
                        "button"
                      ]
                    },
                    "additional": {
                      "type": "object",
                      "description": "Additional Message, sent when the person taps the First Message button. Same fields as `postback`, plus `isPreventBeforeFollow`.",
                      "properties": {
                        "isActive": {
                          "type": "boolean",
                          "description": "With `false`, tapping the First Message button sends `webUrl` straight away."
                        },
                        "isPreventBeforeFollow": {
                          "type": "boolean",
                          "description": "Instagram only. With `true`, the person must follow the account before getting `webUrl`. Until then, tapping the button sends this message again."
                        },
                        "text": {
                          "type": "string",
                          "description": "Message text, for example `Follow us first, then tap the button again`. Supports `{name}` and spintax."
                        },
                        "image": {
                          "type": "string",
                          "description": "Public image URL shown above the text."
                        },
                        "button": {
                          "type": "object",
                          "description": "The one button of this message, with the same fields as `opening.postback.button`.",
                          "properties": {
                            "type": {
                              "type": "string",
                              "enum": [
                                "postback",
                                "web_url"
                              ],
                              "description": "Send `postback`."
                            },
                            "title": {
                              "type": "string",
                              "description": "Button label, for example `Send me the link`."
                            },
                            "payload": {
                              "type": "string",
                              "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                            },
                            "url": {
                              "type": "string",
                              "description": "Not used by `postback` buttons. Send `\"\"`."
                            }
                          },
                          "required": [
                            "type",
                            "title"
                          ]
                        }
                      },
                      "required": [
                        "isActive",
                        "isPreventBeforeFollow",
                        "text",
                        "button"
                      ]
                    },
                    "webUrl": {
                      "type": "object",
                      "description": "Follow-up Message, the last step, with the links you want to give.",
                      "properties": {
                        "type": {
                          "type": "string",
                          "enum": [
                            "button",
                            "element"
                          ],
                          "description": "`button` (default) sends `text`, `image`, and `buttons`. `element` sends a carousel of `elements` instead."
                        },
                        "text": {
                          "type": "string",
                          "description": "Message text, used by `button`. Supports `{name}` and spintax."
                        },
                        "image": {
                          "type": "string",
                          "description": "Public image URL shown with the message, used by `button`."
                        },
                        "buttons": {
                          "description": "Up to 3 link buttons, used by `button`. Send `[]` when `type` is `element`.",
                          "type": "array",
                          "items": {
                            "type": "object",
                            "properties": {
                              "type": {
                                "type": "string",
                                "enum": [
                                  "web_url"
                                ],
                                "description": "Always `web_url`."
                              },
                              "title": {
                                "type": "string",
                                "description": "Button label."
                              },
                              "url": {
                                "type": "string",
                                "description": "The link opened when the button is tapped."
                              }
                            },
                            "required": [
                              "title",
                              "url"
                            ]
                          }
                        },
                        "elements": {
                          "description": "1 to 10 carousel cards, required when `type` is `element`.",
                          "type": "array",
                          "items": {
                            "type": "object",
                            "properties": {
                              "title": {
                                "type": "string",
                                "description": "Card title, cut to 80 characters. Supports `{name}` and spintax."
                              },
                              "subtitle": {
                                "type": "string",
                                "description": "Text under the title, cut to 80 characters. Supports `{name}` and spintax."
                              },
                              "image": {
                                "type": "string",
                                "description": "Public URL of the card image."
                              },
                              "url": {
                                "type": "string",
                                "description": "Link opened when the card itself is tapped."
                              },
                              "buttons": {
                                "description": "Up to 3 link buttons on the card. Can be `[]`.",
                                "type": "array",
                                "items": {
                                  "type": "object",
                                  "properties": {
                                    "type": {
                                      "type": "string",
                                      "enum": [
                                        "web_url"
                                      ],
                                      "description": "Always `web_url`."
                                    },
                                    "title": {
                                      "type": "string",
                                      "description": "Button label."
                                    },
                                    "url": {
                                      "type": "string",
                                      "description": "The link opened when the button is tapped."
                                    }
                                  },
                                  "required": [
                                    "type",
                                    "title",
                                    "url"
                                  ]
                                }
                              }
                            },
                            "required": [
                              "title",
                              "buttons"
                            ]
                          }
                        },
                        "isTrackLink": {
                          "type": "boolean",
                          "description": "Instagram and Facebook only. With `true`, the links in `buttons` and `elements` are sent as `rplz.link` short links, so their clicks show up in the link report. `true` when left..."
                        },
                        "followUp": {
                          "type": "object",
                          "description": "A reminder when no link was tapped, Instagram and Facebook only. When left out, no reminder is sent.",
                          "properties": {
                            "isActive": {
                              "type": "boolean",
                              "description": "Sends one reminder when the person has not tapped any link of this message after `delay`. Needs `isTrackLink`, and a first message with a button when the opening is a DM to a co..."
                            },
                            "delay": {
                              "type": "number",
                              "enum": [
                                600,
                                1800,
                                3600,
                                10800,
                                21600,
                                43200,
                                82800
                              ],
                              "description": "Seconds to wait before the reminder: `600`, `1800`, `3600`, `10800`, `21600`, `43200` or `82800`, within the 24 hours Meta allows after the last message of the person."
                            },
                            "text": {
                              "type": "string",
                              "maxLength": 640,
                              "description": "The reminder, sent with the same links again. Supports `{name}` and spintax."
                            }
                          },
                          "required": [
                            "isActive",
                            "delay",
                            "text"
                          ]
                        }
                      },
                      "required": [
                        "text",
                        "buttons"
                      ]
                    },
                    "input": {
                      "type": "object",
                      "description": "Asks for an email or phone number before the Follow-up Message, Instagram and Facebook only. Not asked when left out.",
                      "properties": {
                        "isActive": {
                          "type": "boolean",
                          "description": "Asks for an email or phone number after the person taps a button, before the Follow-up Message. A valid answer is saved to the contact, then the links are sent. After 3 invalid ..."
                        },
                        "type": {
                          "type": "string",
                          "enum": [
                            "email",
                            "phone"
                          ],
                          "description": "`email` or `phone`. On Facebook the question comes with a button that fills in the email or phone number from the profile of the person, when the profile has one. Instagram does..."
                        },
                        "text": {
                          "type": "string",
                          "maxLength": 640,
                          "description": "The question. Supports `{name}` and spintax. Nothing is asked while it is empty."
                        },
                        "retryText": {
                          "type": "string",
                          "maxLength": 640,
                          "description": "Sent when the answer is not a valid email or phone number. Supports `{name}` and spintax. `text` is sent again when it is empty."
                        },
                        "tag": {
                          "type": "string",
                          "maxLength": 30,
                          "description": "Tag added to the contact after a valid answer, to find the contacts of this automation. No tag when left out or empty."
                        }
                      },
                      "required": [
                        "isActive",
                        "type",
                        "text",
                        "retryText"
                      ]
                    }
                  },
                  "required": [
                    "postback",
                    "additional",
                    "webUrl"
                  ]
                },
                "keyword": {
                  "type": "object",
                  "description": "Keyword DMs, used by `keyword`. For the other types, send it with `values: []`.",
                  "properties": {
                    "isExactMatch": {
                      "type": "boolean",
                      "description": "`false`: a keyword matches when the text contains it. `true`: the whole text must equal the keyword. Case-insensitive either way."
                    },
                    "values": {
                      "description": "Keyword and answer pairs. They are checked in order and the first match is sent.",
                      "type": "array",
                      "items": {
                        "type": "object",
                        "properties": {
                          "id": {
                            "type": "string",
                            "description": "Identifies an opening keyword in its button payloads. Send it back unchanged so buttons already sent keep working; a missing, non-UUID or duplicate id is replaced with a new one..."
                          },
                          "keyword": {
                            "type": "string",
                            "description": "The word or phrase to match. Leave it empty for a fallback that answers every message no other keyword matches, wherever it sits in the list. With more than one empty keyword, t..."
                          },
                          "type": {
                            "type": "string",
                            "enum": [
                              "text",
                              "opening"
                            ],
                            "description": "text: reply with text, opening: reply with an opening message with buttons (Instagram and Facebook only). Text when left out"
                          },
                          "text": {
                            "type": "string",
                            "description": "Reply for this keyword, required unless type is 'opening'"
                          },
                          "opening": {
                            "type": "object",
                            "description": "Opening message for this keyword, for type 'opening'",
                            "properties": {
                              "postback": {
                                "type": "object",
                                "description": "First Message, sent right after the comment. Its button only asks the person to tap, which lets Repliz send the rest.",
                                "properties": {
                                  "isActive": {
                                    "type": "boolean",
                                    "description": "With `false`, the flow starts at `additional`, or at `webUrl` if that is off too."
                                  },
                                  "text": {
                                    "type": "string",
                                    "description": "Message text. Supports `{name}` and spintax."
                                  },
                                  "image": {
                                    "type": "string",
                                    "description": "Public image URL shown above the text."
                                  },
                                  "button": {
                                    "type": "object",
                                    "description": "The one button of this message.",
                                    "properties": {
                                      "type": {
                                        "type": "string",
                                        "enum": [
                                          "postback",
                                          "web_url"
                                        ],
                                        "description": "Send `postback`."
                                      },
                                      "title": {
                                        "type": "string",
                                        "description": "Button label, for example `Send me the link`."
                                      },
                                      "payload": {
                                        "type": "string",
                                        "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                                      },
                                      "url": {
                                        "type": "string",
                                        "description": "Not used by `postback` buttons. Send `\"\"`."
                                      }
                                    },
                                    "required": [
                                      "type",
                                      "title"
                                    ]
                                  }
                                },
                                "required": [
                                  "isActive",
                                  "text",
                                  "button"
                                ]
                              },
                              "additional": {
                                "type": "object",
                                "description": "Additional Message, sent when the person taps the First Message button. Same fields as `postback`, plus `isPreventBeforeFollow`.",
                                "properties": {
                                  "isActive": {
                                    "type": "boolean",
                                    "description": "With `false`, tapping the First Message button sends `webUrl` straight away."
                                  },
                                  "isPreventBeforeFollow": {
                                    "type": "boolean",
                                    "description": "Instagram only. With `true`, the person must follow the account before getting `webUrl`. Until then, tapping the button sends this message again."
                                  },
                                  "text": {
                                    "type": "string",
                                    "description": "Message text, for example `Follow us first, then tap the button again`. Supports `{name}` and spintax."
                                  },
                                  "image": {
                                    "type": "string",
                                    "description": "Public image URL shown above the text."
                                  },
                                  "button": {
                                    "type": "object",
                                    "description": "The one button of this message, with the same fields as `opening.postback.button`.",
                                    "properties": {
                                      "type": {
                                        "type": "string",
                                        "enum": [
                                          "postback",
                                          "web_url"
                                        ],
                                        "description": "Send `postback`."
                                      },
                                      "title": {
                                        "type": "string",
                                        "description": "Button label, for example `Send me the link`."
                                      },
                                      "payload": {
                                        "type": "string",
                                        "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                                      },
                                      "url": {
                                        "type": "string",
                                        "description": "Not used by `postback` buttons. Send `\"\"`."
                                      }
                                    },
                                    "required": [
                                      "type",
                                      "title"
                                    ]
                                  }
                                },
                                "required": [
                                  "isActive",
                                  "isPreventBeforeFollow",
                                  "text",
                                  "button"
                                ]
                              },
                              "webUrl": {
                                "type": "object",
                                "description": "Follow-up Message, the last step, with the links you want to give.",
                                "properties": {
                                  "type": {
                                    "type": "string",
                                    "enum": [
                                      "button",
                                      "element"
                                    ],
                                    "description": "`button` (default) sends `text`, `image`, and `buttons`. `element` sends a carousel of `elements` instead."
                                  },
                                  "text": {
                                    "type": "string",
                                    "description": "Message text, used by `button`. Supports `{name}` and spintax."
                                  },
                                  "image": {
                                    "type": "string",
                                    "description": "Public image URL shown with the message, used by `button`."
                                  },
                                  "buttons": {
                                    "description": "Up to 3 link buttons, used by `button`. Send `[]` when `type` is `element`.",
                                    "type": "array",
                                    "items": {
                                      "type": "object",
                                      "properties": {
                                        "type": {
                                          "type": "string",
                                          "enum": [
                                            "web_url"
                                          ],
                                          "description": "Always `web_url`."
                                        },
                                        "title": {
                                          "type": "string",
                                          "description": "Button label."
                                        },
                                        "url": {
                                          "type": "string",
                                          "description": "The link opened when the button is tapped."
                                        }
                                      },
                                      "required": [
                                        "title",
                                        "url"
                                      ]
                                    }
                                  },
                                  "elements": {
                                    "description": "1 to 10 carousel cards, required when `type` is `element`.",
                                    "type": "array",
                                    "items": {
                                      "type": "object",
                                      "properties": {
                                        "title": {
                                          "type": "string",
                                          "description": "Card title, cut to 80 characters. Supports `{name}` and spintax."
                                        },
                                        "subtitle": {
                                          "type": "string",
                                          "description": "Text under the title, cut to 80 characters. Supports `{name}` and spintax."
                                        },
                                        "image": {
                                          "type": "string",
                                          "description": "Public URL of the card image."
                                        },
                                        "url": {
                                          "type": "string",
                                          "description": "Link opened when the card itself is tapped."
                                        },
                                        "buttons": {
                                          "description": "Up to 3 link buttons on the card. Can be `[]`.",
                                          "type": "array",
                                          "items": {
                                            "type": "object",
                                            "properties": {
                                              "type": {
                                                "type": "string",
                                                "enum": [
                                                  "web_url"
                                                ],
                                                "description": "Always `web_url`."
                                              },
                                              "title": {
                                                "type": "string",
                                                "description": "Button label."
                                              },
                                              "url": {
                                                "type": "string",
                                                "description": "The link opened when the button is tapped."
                                              }
                                            },
                                            "required": [
                                              "type",
                                              "title",
                                              "url"
                                            ]
                                          }
                                        }
                                      },
                                      "required": [
                                        "title",
                                        "buttons"
                                      ]
                                    }
                                  },
                                  "isTrackLink": {
                                    "type": "boolean",
                                    "description": "Instagram and Facebook only. With `true`, the links in `buttons` and `elements` are sent as `rplz.link` short links, so their clicks show up in the link report. `true` when left..."
                                  },
                                  "followUp": {
                                    "type": "object",
                                    "description": "A reminder when no link was tapped, Instagram and Facebook only. When left out, no reminder is sent.",
                                    "properties": {
                                      "isActive": {
                                        "type": "boolean",
                                        "description": "Sends one reminder when the person has not tapped any link of this message after `delay`. Needs `isTrackLink`, and a first message with a button when the opening is a DM to a co..."
                                      },
                                      "delay": {
                                        "type": "number",
                                        "enum": [
                                          600,
                                          1800,
                                          3600,
                                          10800,
                                          21600,
                                          43200,
                                          82800
                                        ],
                                        "description": "Seconds to wait before the reminder: `600`, `1800`, `3600`, `10800`, `21600`, `43200` or `82800`, within the 24 hours Meta allows after the last message of the person."
                                      },
                                      "text": {
                                        "type": "string",
                                        "maxLength": 640,
                                        "description": "The reminder, sent with the same links again. Supports `{name}` and spintax."
                                      }
                                    },
                                    "required": [
                                      "isActive",
                                      "delay",
                                      "text"
                                    ]
                                  }
                                },
                                "required": [
                                  "text",
                                  "buttons"
                                ]
                              },
                              "input": {
                                "type": "object",
                                "description": "Asks for an email or phone number before the Follow-up Message, Instagram and Facebook only. Not asked when left out.",
                                "properties": {
                                  "isActive": {
                                    "type": "boolean",
                                    "description": "Asks for an email or phone number after the person taps a button, before the Follow-up Message. A valid answer is saved to the contact, then the links are sent. After 3 invalid ..."
                                  },
                                  "type": {
                                    "type": "string",
                                    "enum": [
                                      "email",
                                      "phone"
                                    ],
                                    "description": "`email` or `phone`. On Facebook the question comes with a button that fills in the email or phone number from the profile of the person, when the profile has one. Instagram does..."
                                  },
                                  "text": {
                                    "type": "string",
                                    "maxLength": 640,
                                    "description": "The question. Supports `{name}` and spintax. Nothing is asked while it is empty."
                                  },
                                  "retryText": {
                                    "type": "string",
                                    "maxLength": 640,
                                    "description": "Sent when the answer is not a valid email or phone number. Supports `{name}` and spintax. `text` is sent again when it is empty."
                                  },
                                  "tag": {
                                    "type": "string",
                                    "maxLength": 30,
                                    "description": "Tag added to the contact after a valid answer, to find the contacts of this automation. No tag when left out or empty."
                                  }
                                },
                                "required": [
                                  "isActive",
                                  "type",
                                  "text",
                                  "retryText"
                                ]
                              }
                            },
                            "required": [
                              "postback",
                              "additional",
                              "webUrl"
                            ]
                          }
                        },
                        "required": [
                          "keyword"
                        ]
                      }
                    }
                  },
                  "required": [
                    "isExactMatch",
                    "values"
                  ]
                },
                "condition": {
                  "type": "object",
                  "description": "DM only comments with one of these keywords. Ignored when `type` is `keyword`.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the condition on. With `false`, every comment that passes `exception` gets a reply."
                    },
                    "isExactMatch": {
                      "type": "boolean",
                      "description": "`false`: the text must contain a keyword. `true`: it must equal one."
                    },
                    "keywords": {
                      "description": "Keywords the text needs to get an answer.",
                      "type": "array",
                      "items": {
                        "type": "string"
                      }
                    }
                  },
                  "required": [
                    "isActive",
                    "isExactMatch",
                    "keywords"
                  ]
                },
                "delay": {
                  "type": "object",
                  "description": "Waits before sending. Keep it short for Instagram Live comments.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the delay on."
                    },
                    "value": {
                      "type": "number",
                      "minimum": 0,
                      "maximum": 3600,
                      "description": "How long to wait, in seconds, up to 3600 (60 minutes). Values are rounded up to the next 10 seconds up to 60, and to the next minute above that. The dashboard offers 10 seconds ..."
                    },
                    "type": {
                      "type": "string",
                      "enum": [
                        "second",
                        "minute"
                      ],
                      "description": "Send `second`. The value is always read as seconds."
                    }
                  },
                  "required": [
                    "isActive",
                    "value",
                    "type"
                  ]
                },
                "limit": {
                  "type": "object",
                  "description": "Answers each person only once in a while: per post for comments, per account for DMs. When left out, the saved setting is kept.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the limit on."
                    },
                    "value": {
                      "type": "number",
                      "enum": [
                        3600,
                        21600,
                        86400,
                        604800,
                        2592000
                      ],
                      "description": "The period, in seconds, in which the same person is answered at most `count` times: 1 hour, 6 hours, 24 hours, 7 days, or 30 days. It starts at their first answer."
                    },
                    "count": {
                      "type": "number",
                      "minimum": 1,
                      "maximum": 100,
                      "description": "How many times the same person is answered within `value`, 1 to 100. Default 1. With 3, their 4th comment or message in the period is skipped."
                    }
                  },
                  "required": [
                    "isActive",
                    "value"
                  ]
                },
                "knowledgeIds": {
                  "description": "IDs of the knowledge the AI reads when `type` is `ai`, up to 5. When left out, the saved setting is kept.",
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                }
              },
              "required": [
                "isActive",
                "type",
                "text",
                "prompt",
                "opening",
                "keyword",
                "condition",
                "delay"
              ]
            },
            "story": {
              "type": "object",
              "description": "Sends a DM to the people who reply to an Instagram Story.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the module on. With `false`, the other fields are saved but not used. Runs on Instagram only."
                },
                "type": {
                  "type": "string",
                  "enum": [
                    "ai",
                    "text",
                    "opening",
                    "keyword"
                  ],
                  "description": "What is sent: `text` sends `text`, `ai` lets the AI write it from `prompt`, `keyword` sends the matching item of `keyword.values`, `opening` sends the button flow in `opening`."
                },
                "text": {
                  "type": "string",
                  "description": "The DM for `text`. Supports `{name}` and spintax. Send `\"\"` for the other types."
                },
                "prompt": {
                  "type": "string",
                  "description": "Instructions for `ai`. Send `\"\"` for the other types."
                },
                "opening": {
                  "type": "object",
                  "description": "The button flow for `opening`, with the same fields as in the Message module. Send it for every `type`.",
                  "properties": {
                    "postback": {
                      "type": "object",
                      "description": "First Message, sent right after the comment. Its button only asks the person to tap, which lets Repliz send the rest.",
                      "properties": {
                        "isActive": {
                          "type": "boolean",
                          "description": "With `false`, the flow starts at `additional`, or at `webUrl` if that is off too."
                        },
                        "text": {
                          "type": "string",
                          "description": "Message text. Supports `{name}` and spintax."
                        },
                        "image": {
                          "type": "string",
                          "description": "Public image URL shown above the text."
                        },
                        "button": {
                          "type": "object",
                          "description": "The one button of this message.",
                          "properties": {
                            "type": {
                              "type": "string",
                              "enum": [
                                "postback",
                                "web_url"
                              ],
                              "description": "Send `postback`."
                            },
                            "title": {
                              "type": "string",
                              "description": "Button label, for example `Send me the link`."
                            },
                            "payload": {
                              "type": "string",
                              "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                            },
                            "url": {
                              "type": "string",
                              "description": "Not used by `postback` buttons. Send `\"\"`."
                            }
                          },
                          "required": [
                            "type",
                            "title"
                          ]
                        }
                      },
                      "required": [
                        "isActive",
                        "text",
                        "button"
                      ]
                    },
                    "additional": {
                      "type": "object",
                      "description": "Additional Message, sent when the person taps the First Message button. Same fields as `postback`, plus `isPreventBeforeFollow`.",
                      "properties": {
                        "isActive": {
                          "type": "boolean",
                          "description": "With `false`, tapping the First Message button sends `webUrl` straight away."
                        },
                        "isPreventBeforeFollow": {
                          "type": "boolean",
                          "description": "Instagram only. With `true`, the person must follow the account before getting `webUrl`. Until then, tapping the button sends this message again."
                        },
                        "text": {
                          "type": "string",
                          "description": "Message text, for example `Follow us first, then tap the button again`. Supports `{name}` and spintax."
                        },
                        "image": {
                          "type": "string",
                          "description": "Public image URL shown above the text."
                        },
                        "button": {
                          "type": "object",
                          "description": "The one button of this message, with the same fields as `opening.postback.button`.",
                          "properties": {
                            "type": {
                              "type": "string",
                              "enum": [
                                "postback",
                                "web_url"
                              ],
                              "description": "Send `postback`."
                            },
                            "title": {
                              "type": "string",
                              "description": "Button label, for example `Send me the link`."
                            },
                            "payload": {
                              "type": "string",
                              "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                            },
                            "url": {
                              "type": "string",
                              "description": "Not used by `postback` buttons. Send `\"\"`."
                            }
                          },
                          "required": [
                            "type",
                            "title"
                          ]
                        }
                      },
                      "required": [
                        "isActive",
                        "isPreventBeforeFollow",
                        "text",
                        "button"
                      ]
                    },
                    "webUrl": {
                      "type": "object",
                      "description": "Follow-up Message, the last step, with the links you want to give.",
                      "properties": {
                        "type": {
                          "type": "string",
                          "enum": [
                            "button",
                            "element"
                          ],
                          "description": "`button` (default) sends `text`, `image`, and `buttons`. `element` sends a carousel of `elements` instead."
                        },
                        "text": {
                          "type": "string",
                          "description": "Message text, used by `button`. Supports `{name}` and spintax."
                        },
                        "image": {
                          "type": "string",
                          "description": "Public image URL shown with the message, used by `button`."
                        },
                        "buttons": {
                          "description": "Up to 3 link buttons, used by `button`. Send `[]` when `type` is `element`.",
                          "type": "array",
                          "items": {
                            "type": "object",
                            "properties": {
                              "type": {
                                "type": "string",
                                "enum": [
                                  "web_url"
                                ],
                                "description": "Always `web_url`."
                              },
                              "title": {
                                "type": "string",
                                "description": "Button label."
                              },
                              "url": {
                                "type": "string",
                                "description": "The link opened when the button is tapped."
                              }
                            },
                            "required": [
                              "title",
                              "url"
                            ]
                          }
                        },
                        "elements": {
                          "description": "1 to 10 carousel cards, required when `type` is `element`.",
                          "type": "array",
                          "items": {
                            "type": "object",
                            "properties": {
                              "title": {
                                "type": "string",
                                "description": "Card title, cut to 80 characters. Supports `{name}` and spintax."
                              },
                              "subtitle": {
                                "type": "string",
                                "description": "Text under the title, cut to 80 characters. Supports `{name}` and spintax."
                              },
                              "image": {
                                "type": "string",
                                "description": "Public URL of the card image."
                              },
                              "url": {
                                "type": "string",
                                "description": "Link opened when the card itself is tapped."
                              },
                              "buttons": {
                                "description": "Up to 3 link buttons on the card. Can be `[]`.",
                                "type": "array",
                                "items": {
                                  "type": "object",
                                  "properties": {
                                    "type": {
                                      "type": "string",
                                      "enum": [
                                        "web_url"
                                      ],
                                      "description": "Always `web_url`."
                                    },
                                    "title": {
                                      "type": "string",
                                      "description": "Button label."
                                    },
                                    "url": {
                                      "type": "string",
                                      "description": "The link opened when the button is tapped."
                                    }
                                  },
                                  "required": [
                                    "type",
                                    "title",
                                    "url"
                                  ]
                                }
                              }
                            },
                            "required": [
                              "title",
                              "buttons"
                            ]
                          }
                        },
                        "isTrackLink": {
                          "type": "boolean",
                          "description": "Instagram and Facebook only. With `true`, the links in `buttons` and `elements` are sent as `rplz.link` short links, so their clicks show up in the link report. `true` when left..."
                        },
                        "followUp": {
                          "type": "object",
                          "description": "A reminder when no link was tapped, Instagram and Facebook only. When left out, no reminder is sent.",
                          "properties": {
                            "isActive": {
                              "type": "boolean",
                              "description": "Sends one reminder when the person has not tapped any link of this message after `delay`. Needs `isTrackLink`, and a first message with a button when the opening is a DM to a co..."
                            },
                            "delay": {
                              "type": "number",
                              "enum": [
                                600,
                                1800,
                                3600,
                                10800,
                                21600,
                                43200,
                                82800
                              ],
                              "description": "Seconds to wait before the reminder: `600`, `1800`, `3600`, `10800`, `21600`, `43200` or `82800`, within the 24 hours Meta allows after the last message of the person."
                            },
                            "text": {
                              "type": "string",
                              "maxLength": 640,
                              "description": "The reminder, sent with the same links again. Supports `{name}` and spintax."
                            }
                          },
                          "required": [
                            "isActive",
                            "delay",
                            "text"
                          ]
                        }
                      },
                      "required": [
                        "text",
                        "buttons"
                      ]
                    },
                    "input": {
                      "type": "object",
                      "description": "Asks for an email or phone number before the Follow-up Message, Instagram and Facebook only. Not asked when left out.",
                      "properties": {
                        "isActive": {
                          "type": "boolean",
                          "description": "Asks for an email or phone number after the person taps a button, before the Follow-up Message. A valid answer is saved to the contact, then the links are sent. After 3 invalid ..."
                        },
                        "type": {
                          "type": "string",
                          "enum": [
                            "email",
                            "phone"
                          ],
                          "description": "`email` or `phone`. On Facebook the question comes with a button that fills in the email or phone number from the profile of the person, when the profile has one. Instagram does..."
                        },
                        "text": {
                          "type": "string",
                          "maxLength": 640,
                          "description": "The question. Supports `{name}` and spintax. Nothing is asked while it is empty."
                        },
                        "retryText": {
                          "type": "string",
                          "maxLength": 640,
                          "description": "Sent when the answer is not a valid email or phone number. Supports `{name}` and spintax. `text` is sent again when it is empty."
                        },
                        "tag": {
                          "type": "string",
                          "maxLength": 30,
                          "description": "Tag added to the contact after a valid answer, to find the contacts of this automation. No tag when left out or empty."
                        }
                      },
                      "required": [
                        "isActive",
                        "type",
                        "text",
                        "retryText"
                      ]
                    }
                  },
                  "required": [
                    "postback",
                    "additional",
                    "webUrl"
                  ]
                },
                "keyword": {
                  "type": "object",
                  "description": "Keyword DMs, used by `keyword`, matched against the text of the story reply. For the other types, send it with `values: []`.",
                  "properties": {
                    "isExactMatch": {
                      "type": "boolean",
                      "description": "`false`: a keyword matches when the text contains it. `true`: the whole text must equal the keyword. Case-insensitive either way."
                    },
                    "values": {
                      "description": "Keyword and answer pairs. They are checked in order and the first match is sent.",
                      "type": "array",
                      "items": {
                        "type": "object",
                        "properties": {
                          "id": {
                            "type": "string",
                            "description": "Identifies an opening keyword in its button payloads. Send it back unchanged so buttons already sent keep working; a missing, non-UUID or duplicate id is replaced with a new one..."
                          },
                          "keyword": {
                            "type": "string",
                            "description": "The word or phrase to match. Leave it empty for a fallback that answers every message no other keyword matches, wherever it sits in the list. With more than one empty keyword, t..."
                          },
                          "type": {
                            "type": "string",
                            "enum": [
                              "text",
                              "opening"
                            ],
                            "description": "text: reply with text, opening: reply with an opening message with buttons (Instagram and Facebook only). Text when left out"
                          },
                          "text": {
                            "type": "string",
                            "description": "Reply for this keyword, required unless type is 'opening'"
                          },
                          "opening": {
                            "type": "object",
                            "description": "Opening message for this keyword, for type 'opening'",
                            "properties": {
                              "postback": {
                                "type": "object",
                                "description": "First Message, sent right after the comment. Its button only asks the person to tap, which lets Repliz send the rest.",
                                "properties": {
                                  "isActive": {
                                    "type": "boolean",
                                    "description": "With `false`, the flow starts at `additional`, or at `webUrl` if that is off too."
                                  },
                                  "text": {
                                    "type": "string",
                                    "description": "Message text. Supports `{name}` and spintax."
                                  },
                                  "image": {
                                    "type": "string",
                                    "description": "Public image URL shown above the text."
                                  },
                                  "button": {
                                    "type": "object",
                                    "description": "The one button of this message.",
                                    "properties": {
                                      "type": {
                                        "type": "string",
                                        "enum": [
                                          "postback",
                                          "web_url"
                                        ],
                                        "description": "Send `postback`."
                                      },
                                      "title": {
                                        "type": "string",
                                        "description": "Button label, for example `Send me the link`."
                                      },
                                      "payload": {
                                        "type": "string",
                                        "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                                      },
                                      "url": {
                                        "type": "string",
                                        "description": "Not used by `postback` buttons. Send `\"\"`."
                                      }
                                    },
                                    "required": [
                                      "type",
                                      "title"
                                    ]
                                  }
                                },
                                "required": [
                                  "isActive",
                                  "text",
                                  "button"
                                ]
                              },
                              "additional": {
                                "type": "object",
                                "description": "Additional Message, sent when the person taps the First Message button. Same fields as `postback`, plus `isPreventBeforeFollow`.",
                                "properties": {
                                  "isActive": {
                                    "type": "boolean",
                                    "description": "With `false`, tapping the First Message button sends `webUrl` straight away."
                                  },
                                  "isPreventBeforeFollow": {
                                    "type": "boolean",
                                    "description": "Instagram only. With `true`, the person must follow the account before getting `webUrl`. Until then, tapping the button sends this message again."
                                  },
                                  "text": {
                                    "type": "string",
                                    "description": "Message text, for example `Follow us first, then tap the button again`. Supports `{name}` and spintax."
                                  },
                                  "image": {
                                    "type": "string",
                                    "description": "Public image URL shown above the text."
                                  },
                                  "button": {
                                    "type": "object",
                                    "description": "The one button of this message, with the same fields as `opening.postback.button`.",
                                    "properties": {
                                      "type": {
                                        "type": "string",
                                        "enum": [
                                          "postback",
                                          "web_url"
                                        ],
                                        "description": "Send `postback`."
                                      },
                                      "title": {
                                        "type": "string",
                                        "description": "Button label, for example `Send me the link`."
                                      },
                                      "payload": {
                                        "type": "string",
                                        "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                                      },
                                      "url": {
                                        "type": "string",
                                        "description": "Not used by `postback` buttons. Send `\"\"`."
                                      }
                                    },
                                    "required": [
                                      "type",
                                      "title"
                                    ]
                                  }
                                },
                                "required": [
                                  "isActive",
                                  "isPreventBeforeFollow",
                                  "text",
                                  "button"
                                ]
                              },
                              "webUrl": {
                                "type": "object",
                                "description": "Follow-up Message, the last step, with the links you want to give.",
                                "properties": {
                                  "type": {
                                    "type": "string",
                                    "enum": [
                                      "button",
                                      "element"
                                    ],
                                    "description": "`button` (default) sends `text`, `image`, and `buttons`. `element` sends a carousel of `elements` instead."
                                  },
                                  "text": {
                                    "type": "string",
                                    "description": "Message text, used by `button`. Supports `{name}` and spintax."
                                  },
                                  "image": {
                                    "type": "string",
                                    "description": "Public image URL shown with the message, used by `button`."
                                  },
                                  "buttons": {
                                    "description": "Up to 3 link buttons, used by `button`. Send `[]` when `type` is `element`.",
                                    "type": "array",
                                    "items": {
                                      "type": "object",
                                      "properties": {
                                        "type": {
                                          "type": "string",
                                          "enum": [
                                            "web_url"
                                          ],
                                          "description": "Always `web_url`."
                                        },
                                        "title": {
                                          "type": "string",
                                          "description": "Button label."
                                        },
                                        "url": {
                                          "type": "string",
                                          "description": "The link opened when the button is tapped."
                                        }
                                      },
                                      "required": [
                                        "title",
                                        "url"
                                      ]
                                    }
                                  },
                                  "elements": {
                                    "description": "1 to 10 carousel cards, required when `type` is `element`.",
                                    "type": "array",
                                    "items": {
                                      "type": "object",
                                      "properties": {
                                        "title": {
                                          "type": "string",
                                          "description": "Card title, cut to 80 characters. Supports `{name}` and spintax."
                                        },
                                        "subtitle": {
                                          "type": "string",
                                          "description": "Text under the title, cut to 80 characters. Supports `{name}` and spintax."
                                        },
                                        "image": {
                                          "type": "string",
                                          "description": "Public URL of the card image."
                                        },
                                        "url": {
                                          "type": "string",
                                          "description": "Link opened when the card itself is tapped."
                                        },
                                        "buttons": {
                                          "description": "Up to 3 link buttons on the card. Can be `[]`.",
                                          "type": "array",
                                          "items": {
                                            "type": "object",
                                            "properties": {
                                              "type": {
                                                "type": "string",
                                                "enum": [
                                                  "web_url"
                                                ],
                                                "description": "Always `web_url`."
                                              },
                                              "title": {
                                                "type": "string",
                                                "description": "Button label."
                                              },
                                              "url": {
                                                "type": "string",
                                                "description": "The link opened when the button is tapped."
                                              }
                                            },
                                            "required": [
                                              "type",
                                              "title",
                                              "url"
                                            ]
                                          }
                                        }
                                      },
                                      "required": [
                                        "title",
                                        "buttons"
                                      ]
                                    }
                                  },
                                  "isTrackLink": {
                                    "type": "boolean",
                                    "description": "Instagram and Facebook only. With `true`, the links in `buttons` and `elements` are sent as `rplz.link` short links, so their clicks show up in the link report. `true` when left..."
                                  },
                                  "followUp": {
                                    "type": "object",
                                    "description": "A reminder when no link was tapped, Instagram and Facebook only. When left out, no reminder is sent.",
                                    "properties": {
                                      "isActive": {
                                        "type": "boolean",
                                        "description": "Sends one reminder when the person has not tapped any link of this message after `delay`. Needs `isTrackLink`, and a first message with a button when the opening is a DM to a co..."
                                      },
                                      "delay": {
                                        "type": "number",
                                        "enum": [
                                          600,
                                          1800,
                                          3600,
                                          10800,
                                          21600,
                                          43200,
                                          82800
                                        ],
                                        "description": "Seconds to wait before the reminder: `600`, `1800`, `3600`, `10800`, `21600`, `43200` or `82800`, within the 24 hours Meta allows after the last message of the person."
                                      },
                                      "text": {
                                        "type": "string",
                                        "maxLength": 640,
                                        "description": "The reminder, sent with the same links again. Supports `{name}` and spintax."
                                      }
                                    },
                                    "required": [
                                      "isActive",
                                      "delay",
                                      "text"
                                    ]
                                  }
                                },
                                "required": [
                                  "text",
                                  "buttons"
                                ]
                              },
                              "input": {
                                "type": "object",
                                "description": "Asks for an email or phone number before the Follow-up Message, Instagram and Facebook only. Not asked when left out.",
                                "properties": {
                                  "isActive": {
                                    "type": "boolean",
                                    "description": "Asks for an email or phone number after the person taps a button, before the Follow-up Message. A valid answer is saved to the contact, then the links are sent. After 3 invalid ..."
                                  },
                                  "type": {
                                    "type": "string",
                                    "enum": [
                                      "email",
                                      "phone"
                                    ],
                                    "description": "`email` or `phone`. On Facebook the question comes with a button that fills in the email or phone number from the profile of the person, when the profile has one. Instagram does..."
                                  },
                                  "text": {
                                    "type": "string",
                                    "maxLength": 640,
                                    "description": "The question. Supports `{name}` and spintax. Nothing is asked while it is empty."
                                  },
                                  "retryText": {
                                    "type": "string",
                                    "maxLength": 640,
                                    "description": "Sent when the answer is not a valid email or phone number. Supports `{name}` and spintax. `text` is sent again when it is empty."
                                  },
                                  "tag": {
                                    "type": "string",
                                    "maxLength": 30,
                                    "description": "Tag added to the contact after a valid answer, to find the contacts of this automation. No tag when left out or empty."
                                  }
                                },
                                "required": [
                                  "isActive",
                                  "type",
                                  "text",
                                  "retryText"
                                ]
                              }
                            },
                            "required": [
                              "postback",
                              "additional",
                              "webUrl"
                            ]
                          }
                        },
                        "required": [
                          "keyword"
                        ]
                      }
                    }
                  },
                  "required": [
                    "isExactMatch",
                    "values"
                  ]
                },
                "condition": {
                  "type": "object",
                  "description": "DM only story replies with one of these keywords. Ignored when `type` is `keyword`.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the condition on. With `false`, every comment that passes `exception` gets a reply."
                    },
                    "isExactMatch": {
                      "type": "boolean",
                      "description": "`false`: the text must contain a keyword. `true`: it must equal one."
                    },
                    "keywords": {
                      "description": "Keywords the text needs to get an answer.",
                      "type": "array",
                      "items": {
                        "type": "string"
                      }
                    }
                  },
                  "required": [
                    "isActive",
                    "isExactMatch",
                    "keywords"
                  ]
                },
                "delay": {
                  "type": "object",
                  "description": "Waits before sending.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the delay on."
                    },
                    "value": {
                      "type": "number",
                      "minimum": 0,
                      "maximum": 3600,
                      "description": "How long to wait, in seconds, up to 3600 (60 minutes). Values are rounded up to the next 10 seconds up to 60, and to the next minute above that. The dashboard offers 10 seconds ..."
                    },
                    "type": {
                      "type": "string",
                      "enum": [
                        "second",
                        "minute"
                      ],
                      "description": "Send `second`. The value is always read as seconds."
                    }
                  },
                  "required": [
                    "isActive",
                    "value",
                    "type"
                  ]
                },
                "limit": {
                  "type": "object",
                  "description": "Answers each person only once in a while: per post for comments, per account for DMs. When left out, the saved setting is kept.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the limit on."
                    },
                    "value": {
                      "type": "number",
                      "enum": [
                        3600,
                        21600,
                        86400,
                        604800,
                        2592000
                      ],
                      "description": "The period, in seconds, in which the same person is answered at most `count` times: 1 hour, 6 hours, 24 hours, 7 days, or 30 days. It starts at their first answer."
                    },
                    "count": {
                      "type": "number",
                      "minimum": 1,
                      "maximum": 100,
                      "description": "How many times the same person is answered within `value`, 1 to 100. Default 1. With 3, their 4th comment or message in the period is skipped."
                    }
                  },
                  "required": [
                    "isActive",
                    "value"
                  ]
                },
                "knowledgeIds": {
                  "description": "IDs of the knowledge the AI reads when `type` is `ai`, up to 5. When left out, the saved setting is kept.",
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                },
                "react": {
                  "type": "object",
                  "description": "Instagram only. Reacts to every story reply this action handles, together with the answer (after `delay`), also when `limit` skips the answer. When left out, the saved setting i...",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Reacts to the message of the person with `emoji`."
                    },
                    "emoji": {
                      "type": "string",
                      "enum": [
                        "❤️",
                        "🔥",
                        "😍",
                        "😂",
                        "👍",
                        "🙏"
                      ],
                      "description": "The reaction: ❤️, 🔥, 😍, 😂, 👍 or 🙏."
                    }
                  },
                  "required": [
                    "isActive",
                    "emoji"
                  ]
                }
              },
              "required": [
                "isActive",
                "type",
                "text",
                "prompt",
                "opening",
                "keyword",
                "condition",
                "delay"
              ]
            }
          },
          "required": [
            "delete",
            "reply",
            "like",
            "message",
            "story"
          ]
        }
      },
      "required": [
        "automationId",
        "config"
      ]
    }
  },
  {
    "name": "repliz_delete_automation_by_automationid",
    "description": "API Remove Automation — (DELETE /public/automation/{automationId}) — Delete a content automation. This endpoint is used to permanently remove an automation so it will no longer be executed. Parameters: - automationId (string) — The unique identif...",
    "method": "DELETE",
    "path": "/public/automation/{automationId}",
    "pathParams": [
      "automationId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "automationId": {
          "type": "string",
          "description": "ID of the automation, the `automationId` returned by Create Automation or the `_id` from Get Automation."
        }
      },
      "required": [
        "automationId"
      ]
    }
  },
  {
    "name": "repliz_get_listener",
    "description": "API Get Comment Sync — (GET /public/listener) — Retrieve the comment syncs, newest first. Each item has the post (`content`), `status` (`active` or `paused`), `cursor.isSwept` (`false` while reading old comments), `cursor.sca...",
    "method": "GET",
    "path": "/public/listener",
    "pathParams": [],
    "queryParams": [
      "page",
      "limit",
      "accountIds",
      "search"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "page": {
          "minimum": 1,
          "type": "number",
          "description": "Page to return, starting from `1`. Comment syncs are sorted newest first."
        },
        "limit": {
          "minimum": 1,
          "maximum": 100,
          "type": "number",
          "description": "Items per page, for example `20`. The response says how many pages there are in `totalPages`."
        },
        "accountIds": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Only return items of these accounts, as `_id`s from Get Account. Send each one as `accountIds[]=ID`. All accounts when left out."
        },
        "search": {
          "type": "string",
          "description": "Matches the title, caption, or URL of the post, case-insensitive."
        }
      },
      "required": [
        "page",
        "limit"
      ]
    }
  },
  {
    "name": "repliz_create_listener",
    "description": "API Create Comment Sync — (POST /public/listener) — Run the automation on a post's old comments, including the ones from before the account was connected, and on comments the platform never sent. Repliz reads all old comments fir...",
    "method": "POST",
    "path": "/public/listener",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [
      [
        "contentId",
        "contentId"
      ],
      [
        "accountId",
        "accountId"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "contentId": {
          "type": "string",
          "description": "ID of the post on the platform, the `id` from Get Content. The automation runs on its old and missed top-level comments. A post has one comment sync, a second one fails with `409`."
        },
        "accountId": {
          "type": "string",
          "description": "ID of the account that published the post, the `_id` from Get Account. Instagram, Facebook, Threads, TikTok, YouTube, or LinkedIn."
        }
      },
      "required": [
        "contentId",
        "accountId"
      ]
    }
  },
  {
    "name": "repliz_update_listener_by_listenerid_status",
    "description": "API Update Status Comment Sync — (PUT /public/listener/{listenerId}/status) — Pause or resume a comment sync. A paused sync keeps its progress. Response: - No content is returned on success (204 No Content)",
    "method": "PUT",
    "path": "/public/listener/{listenerId}/status",
    "pathParams": [
      "listenerId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "status",
        "status"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "listenerId": {
          "type": "string",
          "description": "ID of the comment sync, the `_id` from Get Comment Sync."
        },
        "status": {
          "type": "string",
          "enum": [
            "active",
            "paused"
          ],
          "description": "`paused` stops it and keeps its progress, `active` resumes it."
        }
      },
      "required": [
        "listenerId",
        "status"
      ]
    }
  },
  {
    "name": "repliz_delete_listener_by_listenerid",
    "description": "API Remove Comment Sync — (DELETE /public/listener/{listenerId}) — Remove a comment sync. Synced comments stay in the inbox. Response: - No content is returned on success (204 No Content)",
    "method": "DELETE",
    "path": "/public/listener/{listenerId}",
    "pathParams": [
      "listenerId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "listenerId": {
          "type": "string",
          "description": "ID of the comment sync, the `_id` from Get Comment Sync."
        }
      },
      "required": [
        "listenerId"
      ]
    }
  },
  {
    "name": "repliz_get_watcher",
    "description": "API Get Keyword Watch — (GET /public/watcher) — Retrieve the keyword watches, newest first. Each item has `keyword`, `filter`, `excludes`, `criteria`, `status` (`active` or `paused`), `token` (AI tokens the criteria filter us...",
    "method": "GET",
    "path": "/public/watcher",
    "pathParams": [],
    "queryParams": [
      "page",
      "limit",
      "accountIds",
      "search"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "page": {
          "minimum": 1,
          "type": "number",
          "description": "Page to return, starting from `1`. Keyword watches are sorted newest first."
        },
        "limit": {
          "minimum": 1,
          "maximum": 100,
          "type": "number",
          "description": "Items per page, for example `20`."
        },
        "accountIds": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Only return watches that use one of these accounts, as `_id`s from Get Account. Send each one as `accountIds[]=ID`."
        },
        "search": {
          "type": "string",
          "description": "Matches the keyword or the description, case-insensitive."
        }
      },
      "required": [
        "page",
        "limit"
      ]
    }
  },
  {
    "name": "repliz_create_watcher",
    "description": "API Create Keyword Watch — (POST /public/watcher) — Watch Threads for new posts by other people that contain one keyword and fit a description, and reply to them. The account searches Threads with its own token for posts publishe...",
    "method": "POST",
    "path": "/public/watcher",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [
      [
        "keyword",
        "keyword"
      ],
      [
        "filter",
        "filter"
      ],
      [
        "excludes",
        "excludes"
      ],
      [
        "criteria",
        "criteria"
      ],
      [
        "accountId",
        "accountId"
      ],
      [
        "reply",
        "reply"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "keyword": {
          "type": "string",
          "description": "One keyword (or phrase) to search Threads for. With mode KEYWORD, a post is kept only when it contains every word of it (text, image description, article, or topic tag)."
        },
        "filter": {
          "type": "object",
          "description": "Narrows the search. The newest posts are always used.",
          "properties": {
            "mode": {
              "type": "string",
              "enum": [
                "KEYWORD",
                "TAG"
              ],
              "description": "`KEYWORD` (default) searches the text, `TAG` searches topic tags. Empty means `KEYWORD`."
            },
            "type": {
              "type": "string",
              "enum": [
                "TEXT",
                "IMAGE",
                "VIDEO"
              ],
              "description": "Only posts of this media type. All types when empty."
            },
            "username": {
              "type": "string",
              "description": "Only posts by this Threads username. Everyone when empty."
            },
            "isIncludeReplies": {
              "type": "boolean",
              "description": "Also keep posts that are replies inside someone else's thread. `false` (default) keeps only main posts."
            }
          }
        },
        "excludes": {
          "description": "Posts containing any of these words or phrases are skipped before anything else, case-insensitive. Up to 20.",
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        "criteria": {
          "type": "string",
          "description": "Which of the found posts to keep, described in plain words. Read by the AI of Setting AI (own key or Repliz tokens), which must be set up first (400). Empty keeps every post wit..."
        },
        "accountId": {
          "type": "string",
          "description": "ID of the Threads account that searches and replies, the `_id` from Get Account."
        },
        "reply": {
          "type": "object",
          "description": "What the account does with the posts it finds.",
          "properties": {
            "type": {
              "type": "string",
              "enum": [
                "none",
                "text",
                "ai"
              ],
              "description": "`none` only collects the posts (and sends the webhook), `text` replies with `text`, `ai` writes a reply from `prompt`."
            },
            "text": {
              "type": "string",
              "description": "Reply text when `type` is `text`. `{name}` becomes the author and `{a|b}` picks one at random."
            },
            "prompt": {
              "type": "string",
              "description": "How the AI writes the reply when `type` is `ai`."
            },
            "knowledgeIds": {
              "description": "IDs of the knowledge the AI reads when `type` is `ai`, up to 5.",
              "type": "array",
              "items": {
                "type": "string"
              }
            },
            "approval": {
              "type": "string",
              "enum": [
                "auto",
                "review"
              ],
              "description": "Required unless `type` is `none`: `auto` sends the reply by itself, `review` keeps it as a draft until you send it."
            }
          },
          "required": [
            "type"
          ]
        }
      },
      "required": [
        "keyword",
        "accountId",
        "reply"
      ]
    }
  },
  {
    "name": "repliz_get_watcher_by_watcherid",
    "description": "API Get One Keyword Watch — (GET /public/watcher/{watcherId}) — Retrieve one keyword watch, in the same shape as an item of Get Keyword Watch.",
    "method": "GET",
    "path": "/public/watcher/{watcherId}",
    "pathParams": [
      "watcherId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "watcherId": {
          "type": "string",
          "description": "ID of the keyword watch, the `_id` from Get Keyword Watch."
        }
      },
      "required": [
        "watcherId"
      ]
    }
  },
  {
    "name": "repliz_update_watcher_by_watcherid",
    "description": "API Update Keyword Watch — (PUT /public/watcher/{watcherId}) — Replace the settings of a keyword watch. Send every field, as for Create Keyword Watch. Keeping the same `accountId` keeps the progress. Changing it starts over: the posts found...",
    "method": "PUT",
    "path": "/public/watcher/{watcherId}",
    "pathParams": [
      "watcherId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "keyword",
        "keyword"
      ],
      [
        "filter",
        "filter"
      ],
      [
        "excludes",
        "excludes"
      ],
      [
        "criteria",
        "criteria"
      ],
      [
        "accountId",
        "accountId"
      ],
      [
        "reply",
        "reply"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "watcherId": {
          "type": "string",
          "description": "ID of the keyword watch, the `_id` from Get Keyword Watch."
        },
        "keyword": {
          "type": "string",
          "description": "One keyword (or phrase) to search Threads for. With mode KEYWORD, a post is kept only when it contains every word of it (text, image description, article, or topic tag)."
        },
        "filter": {
          "type": "object",
          "description": "Narrows the search. The newest posts are always used.",
          "properties": {
            "mode": {
              "type": "string",
              "enum": [
                "KEYWORD",
                "TAG"
              ],
              "description": "`KEYWORD` (default) searches the text, `TAG` searches topic tags. Empty means `KEYWORD`."
            },
            "type": {
              "type": "string",
              "enum": [
                "TEXT",
                "IMAGE",
                "VIDEO"
              ],
              "description": "Only posts of this media type. All types when empty."
            },
            "username": {
              "type": "string",
              "description": "Only posts by this Threads username. Everyone when empty."
            },
            "isIncludeReplies": {
              "type": "boolean",
              "description": "Also keep posts that are replies inside someone else's thread. `false` (default) keeps only main posts."
            }
          }
        },
        "excludes": {
          "description": "Posts containing any of these words or phrases are skipped before anything else, case-insensitive. Up to 20.",
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        "criteria": {
          "type": "string",
          "description": "Which of the found posts to keep, described in plain words. Read by the AI of Setting AI (own key or Repliz tokens), which must be set up first (400). Empty keeps every post wit..."
        },
        "accountId": {
          "type": "string",
          "description": "ID of the Threads account that searches and replies, the `_id` from Get Account."
        },
        "reply": {
          "type": "object",
          "description": "What the account does with the posts it finds.",
          "properties": {
            "type": {
              "type": "string",
              "enum": [
                "none",
                "text",
                "ai"
              ],
              "description": "`none` only collects the posts (and sends the webhook), `text` replies with `text`, `ai` writes a reply from `prompt`."
            },
            "text": {
              "type": "string",
              "description": "Reply text when `type` is `text`. `{name}` becomes the author and `{a|b}` picks one at random."
            },
            "prompt": {
              "type": "string",
              "description": "How the AI writes the reply when `type` is `ai`."
            },
            "knowledgeIds": {
              "description": "IDs of the knowledge the AI reads when `type` is `ai`, up to 5.",
              "type": "array",
              "items": {
                "type": "string"
              }
            },
            "approval": {
              "type": "string",
              "enum": [
                "auto",
                "review"
              ],
              "description": "Required unless `type` is `none`: `auto` sends the reply by itself, `review` keeps it as a draft until you send it."
            }
          },
          "required": [
            "type"
          ]
        }
      },
      "required": [
        "watcherId",
        "keyword",
        "accountId",
        "reply"
      ]
    }
  },
  {
    "name": "repliz_delete_watcher_by_watcherid",
    "description": "API Remove Keyword Watch — (DELETE /public/watcher/{watcherId}) — Remove a keyword watch with the posts it found and their drafts. Replies already sent stay on Threads. Response: - No content is returned on success (204 No Content)",
    "method": "DELETE",
    "path": "/public/watcher/{watcherId}",
    "pathParams": [
      "watcherId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "watcherId": {
          "type": "string",
          "description": "ID of the keyword watch, the `_id` from Get Keyword Watch."
        }
      },
      "required": [
        "watcherId"
      ]
    }
  },
  {
    "name": "repliz_update_watcher_by_watcherid_status",
    "description": "API Update Status Keyword Watch — (PUT /public/watcher/{watcherId}/status) — Pause or resume a keyword watch. While paused, nothing is searched and queued automatic replies are skipped. Resuming searches right away. Response: - No content is returned on ...",
    "method": "PUT",
    "path": "/public/watcher/{watcherId}/status",
    "pathParams": [
      "watcherId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "status",
        "status"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "watcherId": {
          "type": "string",
          "description": "ID of the keyword watch, the `_id` from Get Keyword Watch."
        },
        "status": {
          "type": "string",
          "enum": [
            "active",
            "paused"
          ],
          "description": "`paused` stops searching, `active` resumes it."
        }
      },
      "required": [
        "watcherId",
        "status"
      ]
    }
  },
  {
    "name": "repliz_get_watcher_by_watcherid_match",
    "description": "API Get Keyword Watch Post — (GET /public/watcher/{watcherId}/match) — Retrieve the posts a keyword watch found, newest first. Each item has the post in `content`, why it was kept in `reason`, the account that found it in `account`, `status`, and t...",
    "method": "GET",
    "path": "/public/watcher/{watcherId}/match",
    "pathParams": [
      "watcherId"
    ],
    "queryParams": [
      "page",
      "limit",
      "status"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "watcherId": {
          "type": "string",
          "description": "ID of the keyword watch, the `_id` from Get Keyword Watch."
        },
        "page": {
          "minimum": 1,
          "type": "number",
          "description": "Page to return, starting from `1`. Newest found posts first."
        },
        "limit": {
          "minimum": 1,
          "maximum": 100,
          "type": "number",
          "description": "Items per page, for example `20`."
        },
        "status": {
          "type": "string",
          "enum": [
            "found",
            "draft",
            "queued",
            "replied",
            "failed",
            "skipped"
          ],
          "description": "`found` (no reply), `draft` (waiting for review), `queued`, `replied`, `failed`, or `skipped`. All when empty."
        }
      },
      "required": [
        "watcherId",
        "page",
        "limit"
      ]
    }
  },
  {
    "name": "repliz_update_watcher_by_watcherid_match_by_matchid",
    "description": "API Update Keyword Watch Draft — (PUT /public/watcher/{watcherId}/match/{matchId}) — Change the reply text of a found post before sending it. Works on `found`, `draft`, `failed`, and `skipped` posts (409 otherwise). Response: - No content is returned on success ...",
    "method": "PUT",
    "path": "/public/watcher/{watcherId}/match/{matchId}",
    "pathParams": [
      "watcherId",
      "matchId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "text",
        "text"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "watcherId": {
          "type": "string",
          "description": "ID of the keyword watch, the `_id` from Get Keyword Watch."
        },
        "matchId": {
          "type": "string",
          "description": "ID of the found post, the `_id` from Get Keyword Watch Post."
        },
        "text": {
          "type": "string",
          "description": "The reply text to send."
        }
      },
      "required": [
        "watcherId",
        "matchId",
        "text"
      ]
    }
  },
  {
    "name": "repliz_create_watcher_by_watcherid_match_by_matchid_send",
    "description": "API Send Keyword Watch Reply — (POST /public/watcher/{watcherId}/match/{matchId}/send) — Send the reply of a found post. Works on `found`, `draft`, `failed`, and `skipped` posts (409 otherwise). `text` replaces the draft first. The reply joins the account's reply qu...",
    "method": "POST",
    "path": "/public/watcher/{watcherId}/match/{matchId}/send",
    "pathParams": [
      "watcherId",
      "matchId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "text",
        "text"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "watcherId": {
          "type": "string",
          "description": "ID of the keyword watch, the `_id` from Get Keyword Watch."
        },
        "matchId": {
          "type": "string",
          "description": "ID of the found post, the `_id` from Get Keyword Watch Post."
        },
        "text": {
          "type": "string",
          "description": "Replaces the draft text before sending. The draft is sent when left out."
        }
      },
      "required": [
        "watcherId",
        "matchId"
      ]
    }
  },
  {
    "name": "repliz_create_watcher_by_watcherid_match_by_matchid_skip",
    "description": "API Skip Keyword Watch Post — (POST /public/watcher/{watcherId}/match/{matchId}/skip) — Skip a found post so it gets no reply. Works on `found`, `draft`, and `failed` posts (409 otherwise). Response: - No content is returned on success (204 No Content)",
    "method": "POST",
    "path": "/public/watcher/{watcherId}/match/{matchId}/skip",
    "pathParams": [
      "watcherId",
      "matchId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "watcherId": {
          "type": "string",
          "description": "ID of the keyword watch, the `_id` from Get Keyword Watch."
        },
        "matchId": {
          "type": "string",
          "description": "ID of the found post, the `_id` from Get Keyword Watch Post."
        }
      },
      "required": [
        "watcherId",
        "matchId"
      ]
    }
  },
  {
    "name": "repliz_get_template",
    "description": "API Get Template — (GET /public/template) — Retrieve a list of automation templates. This endpoint is used to fetch available templates that can be used to configure content automations. It is useful for browsing and sele...",
    "method": "GET",
    "path": "/public/template",
    "pathParams": [],
    "queryParams": [
      "page",
      "limit",
      "search"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "page": {
          "minimum": 1,
          "type": "number",
          "description": "Page to return, starting from `1`. Templates are sorted newest first."
        },
        "limit": {
          "minimum": 1,
          "maximum": 100,
          "type": "number",
          "description": "Items per page, for example `20`. The response says how many pages there are in `totalPages`."
        },
        "search": {
          "type": "string",
          "description": "Matches the template name, case-insensitive."
        }
      },
      "required": [
        "page",
        "limit"
      ]
    }
  },
  {
    "name": "repliz_create_template",
    "description": "API Create Template — (POST /public/template) — Create a new automation template. This endpoint is used to create a reusable template containing the configuration and content rules that can be applied to content automations. ...",
    "method": "POST",
    "path": "/public/template",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [
      [
        "name",
        "name"
      ],
      [
        "config",
        "config"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "name": {
          "type": "string",
          "description": "Name shown in the template list, for example `Giveaway replies`. Search in Get Template matches it."
        },
        "config": {
          "type": "object",
          "description": "The automation modules saved in the template: `delete`, `reply`, `like`, `message`, `chat`, `story`, `storyMention`, and `mention`. Send every module, with `isActive: false` for...",
          "properties": {
            "delete": {
              "type": "object",
              "description": "Deletes matching comments.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the module on. With `false`, the other fields are saved but not used."
                },
                "type": {
                  "type": "string",
                  "enum": [
                    "ai",
                    "keyword"
                  ],
                  "description": "How a comment is picked: `keyword` deletes comments that contain one of `keywords`, `ai` asks the AI whether the comment fits `prompt`."
                },
                "keywords": {
                  "description": "Words or phrases to delete on, used by `keyword`. Case-insensitive, and a comment matches when it contains one anywhere. Send `[]` when `type` is `ai`.",
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                },
                "prompt": {
                  "type": "string",
                  "description": "What the AI should delete, used by `ai`, for example `Delete spam, scam links, and hate speech`. Send `\"\"` when `type` is `keyword`."
                }
              },
              "required": [
                "isActive",
                "type",
                "keywords",
                "prompt"
              ]
            },
            "reply": {
              "type": "object",
              "description": "Replies to comments in public.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the module on. With `false`, the other fields are saved but not used."
                },
                "type": {
                  "type": "string",
                  "enum": [
                    "ai",
                    "text",
                    "keyword"
                  ],
                  "description": "Where the reply comes from: `text` always sends `text`, `keyword` sends the matching item of `keyword.values`, `ai` lets the AI write it from `prompt`."
                },
                "text": {
                  "type": "string",
                  "description": "The reply for `text`. Supports `{name}` for the commenter name and spintax such as `{Hi|Hello}`. Send `\"\"` for the other types."
                },
                "image": {
                  "type": "object",
                  "description": "An image posted with every reply, whatever the `type`. Sent on Facebook, Threads, TikTok, and LinkedIn, and ignored on Instagram and YouTube.",
                  "properties": {
                    "url": {
                      "type": "string",
                      "description": "Public URL of the image. The platform downloads it from here."
                    },
                    "thumbnail": {
                      "type": "string",
                      "description": "Smaller preview shown in Repliz. It is not sent to the platform or the recipient."
                    },
                    "mimetype": {
                      "type": "string",
                      "description": "MIME type of the image, like `image/jpeg` or `image/png`."
                    }
                  },
                  "required": [
                    "url",
                    "mimetype"
                  ]
                },
                "prompt": {
                  "type": "string",
                  "description": "Instructions for `ai`: tone, language, and what the reply should say. Send `\"\"` for the other types."
                },
                "isIncludeContentContext": {
                  "type": "boolean",
                  "description": "Used by `ai`. With `true`, the AI also reads the post title, type, caption, and media, so it can answer questions about the post itself."
                },
                "isIncludeLiveComment": {
                  "type": "boolean",
                  "description": "Instagram only. Also reply to comments on an Instagram Live while it is on air. Off when left out."
                },
                "keyword": {
                  "type": "object",
                  "description": "Keyword replies, used by `keyword`. For the other types, send it with `values: []`.",
                  "properties": {
                    "isExactMatch": {
                      "type": "boolean",
                      "description": "`false`: a keyword matches when the comment contains it. `true`: the whole comment must equal the keyword. Case-insensitive either way."
                    },
                    "values": {
                      "description": "Keyword and reply pairs. They are checked in order and the first match is sent. A comment that matches none gets the item with an empty keyword, or no reply when there is none.",
                      "type": "array",
                      "items": {
                        "type": "object",
                        "properties": {
                          "keyword": {
                            "type": "string",
                            "description": "The word or phrase to match. Leave it empty for the default reply to comments no other keyword matches, wherever it sits in the list. With more than one empty keyword, the first..."
                          },
                          "text": {
                            "type": "string",
                            "description": "The reply for this keyword. Supports `{name}` and spintax."
                          }
                        },
                        "required": [
                          "keyword",
                          "text"
                        ]
                      }
                    }
                  },
                  "required": [
                    "isExactMatch",
                    "values"
                  ]
                },
                "exception": {
                  "type": "object",
                  "description": "Comments that never get a reply. Checked first, for every `type`. Off when left out.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the exception list on."
                    },
                    "isExactMatch": {
                      "type": "boolean",
                      "description": "`false`: skip comments that contain a keyword. `true`: skip only comments equal to a keyword."
                    },
                    "keywords": {
                      "description": "Keywords that block the reply, for example `[\"admin\", \"giveaway\"]`.",
                      "type": "array",
                      "items": {
                        "type": "string"
                      }
                    }
                  },
                  "required": [
                    "isActive",
                    "isExactMatch",
                    "keywords"
                  ]
                },
                "condition": {
                  "type": "object",
                  "description": "Reply only to comments with one of these keywords. Ignored when `type` is `keyword`, because `keyword.values` already decides.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the condition on. With `false`, every comment that passes `exception` gets a reply."
                    },
                    "isExactMatch": {
                      "type": "boolean",
                      "description": "`false`: the text must contain a keyword. `true`: it must equal one."
                    },
                    "keywords": {
                      "description": "Keywords the text needs to get an answer.",
                      "type": "array",
                      "items": {
                        "type": "string"
                      }
                    }
                  },
                  "required": [
                    "isActive",
                    "isExactMatch",
                    "keywords"
                  ]
                },
                "delay": {
                  "type": "object",
                  "description": "Waits before replying, so replies do not arrive the same second as the comment.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the delay on."
                    },
                    "value": {
                      "type": "number",
                      "minimum": 0,
                      "maximum": 3600,
                      "description": "How long to wait, in seconds, up to 3600 (60 minutes). Values are rounded up to the next 10 seconds up to 60, and to the next minute above that. The dashboard offers 10 seconds ..."
                    },
                    "type": {
                      "type": "string",
                      "enum": [
                        "second",
                        "minute"
                      ],
                      "description": "Send `second`. The value is always read as seconds."
                    }
                  },
                  "required": [
                    "isActive",
                    "value",
                    "type"
                  ]
                },
                "limit": {
                  "type": "object",
                  "description": "Answers each person only once in a while: per post for comments, per account for DMs. When left out, the saved setting is kept.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the limit on."
                    },
                    "value": {
                      "type": "number",
                      "enum": [
                        3600,
                        21600,
                        86400,
                        604800,
                        2592000
                      ],
                      "description": "The period, in seconds, in which the same person is answered at most `count` times: 1 hour, 6 hours, 24 hours, 7 days, or 30 days. It starts at their first answer."
                    },
                    "count": {
                      "type": "number",
                      "minimum": 1,
                      "maximum": 100,
                      "description": "How many times the same person is answered within `value`, 1 to 100. Default 1. With 3, their 4th comment or message in the period is skipped."
                    }
                  },
                  "required": [
                    "isActive",
                    "value"
                  ]
                },
                "knowledgeIds": {
                  "description": "IDs of the knowledge the AI reads when `type` is `ai`, up to 5. When left out, the saved setting is kept.",
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                }
              },
              "required": [
                "isActive",
                "type",
                "text",
                "prompt",
                "isIncludeContentContext",
                "keyword",
                "condition",
                "delay"
              ]
            },
            "like": {
              "type": "object",
              "description": "Likes comments.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Likes every new comment from other people."
                }
              },
              "required": [
                "isActive"
              ]
            },
            "message": {
              "type": "object",
              "description": "Sends a DM to the people who comment.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the module on. With `false`, the other fields are saved but not used."
                },
                "type": {
                  "type": "string",
                  "enum": [
                    "ai",
                    "text",
                    "opening",
                    "keyword"
                  ],
                  "description": "What is sent: `text` sends `text`, `ai` lets the AI write it from `prompt`, `keyword` sends the matching item of `keyword.values`, `opening` sends the button flow in `opening`."
                },
                "text": {
                  "type": "string",
                  "description": "The DM for `text`. Supports `{name}` and spintax. Send `\"\"` for the other types."
                },
                "prompt": {
                  "type": "string",
                  "description": "Instructions for `ai`. Send `\"\"` for the other types."
                },
                "isIncludeLiveComment": {
                  "type": "boolean",
                  "description": "Instagram only. Also DM commenters on an Instagram Live, while it is on air. Off when left out."
                },
                "opening": {
                  "type": "object",
                  "description": "The button flow for `opening`: First Message, Additional Message, then Follow-up Message with your links. Send it for every `type`.",
                  "properties": {
                    "postback": {
                      "type": "object",
                      "description": "First Message, sent right after the comment. Its button only asks the person to tap, which lets Repliz send the rest.",
                      "properties": {
                        "isActive": {
                          "type": "boolean",
                          "description": "With `false`, the flow starts at `additional`, or at `webUrl` if that is off too."
                        },
                        "text": {
                          "type": "string",
                          "description": "Message text. Supports `{name}` and spintax."
                        },
                        "image": {
                          "type": "string",
                          "description": "Public image URL shown above the text."
                        },
                        "button": {
                          "type": "object",
                          "description": "The one button of this message.",
                          "properties": {
                            "type": {
                              "type": "string",
                              "enum": [
                                "postback",
                                "web_url"
                              ],
                              "description": "Send `postback`."
                            },
                            "title": {
                              "type": "string",
                              "description": "Button label, for example `Send me the link`."
                            },
                            "payload": {
                              "type": "string",
                              "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                            },
                            "url": {
                              "type": "string",
                              "description": "Not used by `postback` buttons. Send `\"\"`."
                            }
                          },
                          "required": [
                            "type",
                            "title"
                          ]
                        }
                      },
                      "required": [
                        "isActive",
                        "text",
                        "button"
                      ]
                    },
                    "additional": {
                      "type": "object",
                      "description": "Additional Message, sent when the person taps the First Message button. Same fields as `postback`, plus `isPreventBeforeFollow`.",
                      "properties": {
                        "isActive": {
                          "type": "boolean",
                          "description": "With `false`, tapping the First Message button sends `webUrl` straight away."
                        },
                        "isPreventBeforeFollow": {
                          "type": "boolean",
                          "description": "Instagram only. With `true`, the person must follow the account before getting `webUrl`. Until then, tapping the button sends this message again."
                        },
                        "text": {
                          "type": "string",
                          "description": "Message text, for example `Follow us first, then tap the button again`. Supports `{name}` and spintax."
                        },
                        "image": {
                          "type": "string",
                          "description": "Public image URL shown above the text."
                        },
                        "button": {
                          "type": "object",
                          "description": "The one button of this message, with the same fields as `opening.postback.button`.",
                          "properties": {
                            "type": {
                              "type": "string",
                              "enum": [
                                "postback",
                                "web_url"
                              ],
                              "description": "Send `postback`."
                            },
                            "title": {
                              "type": "string",
                              "description": "Button label, for example `Send me the link`."
                            },
                            "payload": {
                              "type": "string",
                              "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                            },
                            "url": {
                              "type": "string",
                              "description": "Not used by `postback` buttons. Send `\"\"`."
                            }
                          },
                          "required": [
                            "type",
                            "title"
                          ]
                        }
                      },
                      "required": [
                        "isActive",
                        "isPreventBeforeFollow",
                        "text",
                        "button"
                      ]
                    },
                    "webUrl": {
                      "type": "object",
                      "description": "Follow-up Message, the last step, with the links you want to give.",
                      "properties": {
                        "type": {
                          "type": "string",
                          "enum": [
                            "button",
                            "element"
                          ],
                          "description": "`button` (default) sends `text`, `image`, and `buttons`. `element` sends a carousel of `elements` instead."
                        },
                        "text": {
                          "type": "string",
                          "description": "Message text, used by `button`. Supports `{name}` and spintax."
                        },
                        "image": {
                          "type": "string",
                          "description": "Public image URL shown with the message, used by `button`."
                        },
                        "buttons": {
                          "description": "Up to 3 link buttons, used by `button`. Send `[]` when `type` is `element`.",
                          "type": "array",
                          "items": {
                            "type": "object",
                            "properties": {
                              "type": {
                                "type": "string",
                                "enum": [
                                  "web_url"
                                ],
                                "description": "Always `web_url`."
                              },
                              "title": {
                                "type": "string",
                                "description": "Button label."
                              },
                              "url": {
                                "type": "string",
                                "description": "The link opened when the button is tapped."
                              }
                            },
                            "required": [
                              "title",
                              "url"
                            ]
                          }
                        },
                        "elements": {
                          "description": "1 to 10 carousel cards, required when `type` is `element`.",
                          "type": "array",
                          "items": {
                            "type": "object",
                            "properties": {
                              "title": {
                                "type": "string",
                                "description": "Card title, cut to 80 characters. Supports `{name}` and spintax."
                              },
                              "subtitle": {
                                "type": "string",
                                "description": "Text under the title, cut to 80 characters. Supports `{name}` and spintax."
                              },
                              "image": {
                                "type": "string",
                                "description": "Public URL of the card image."
                              },
                              "url": {
                                "type": "string",
                                "description": "Link opened when the card itself is tapped."
                              },
                              "buttons": {
                                "description": "Up to 3 link buttons on the card. Can be `[]`.",
                                "type": "array",
                                "items": {
                                  "type": "object",
                                  "properties": {
                                    "type": {
                                      "type": "string",
                                      "enum": [
                                        "web_url"
                                      ],
                                      "description": "Always `web_url`."
                                    },
                                    "title": {
                                      "type": "string",
                                      "description": "Button label."
                                    },
                                    "url": {
                                      "type": "string",
                                      "description": "The link opened when the button is tapped."
                                    }
                                  },
                                  "required": [
                                    "type",
                                    "title",
                                    "url"
                                  ]
                                }
                              }
                            },
                            "required": [
                              "title",
                              "buttons"
                            ]
                          }
                        },
                        "isTrackLink": {
                          "type": "boolean",
                          "description": "Instagram and Facebook only. With `true`, the links in `buttons` and `elements` are sent as `rplz.link` short links, so their clicks show up in the link report. `true` when left..."
                        },
                        "followUp": {
                          "type": "object",
                          "description": "A reminder when no link was tapped, Instagram and Facebook only. When left out, no reminder is sent.",
                          "properties": {
                            "isActive": {
                              "type": "boolean",
                              "description": "Sends one reminder when the person has not tapped any link of this message after `delay`. Needs `isTrackLink`, and a first message with a button when the opening is a DM to a co..."
                            },
                            "delay": {
                              "type": "number",
                              "enum": [
                                600,
                                1800,
                                3600,
                                10800,
                                21600,
                                43200,
                                82800
                              ],
                              "description": "Seconds to wait before the reminder: `600`, `1800`, `3600`, `10800`, `21600`, `43200` or `82800`, within the 24 hours Meta allows after the last message of the person."
                            },
                            "text": {
                              "type": "string",
                              "maxLength": 640,
                              "description": "The reminder, sent with the same links again. Supports `{name}` and spintax."
                            }
                          },
                          "required": [
                            "isActive",
                            "delay",
                            "text"
                          ]
                        }
                      },
                      "required": [
                        "text",
                        "buttons"
                      ]
                    },
                    "input": {
                      "type": "object",
                      "description": "Asks for an email or phone number before the Follow-up Message, Instagram and Facebook only. Not asked when left out.",
                      "properties": {
                        "isActive": {
                          "type": "boolean",
                          "description": "Asks for an email or phone number after the person taps a button, before the Follow-up Message. A valid answer is saved to the contact, then the links are sent. After 3 invalid ..."
                        },
                        "type": {
                          "type": "string",
                          "enum": [
                            "email",
                            "phone"
                          ],
                          "description": "`email` or `phone`. On Facebook the question comes with a button that fills in the email or phone number from the profile of the person, when the profile has one. Instagram does..."
                        },
                        "text": {
                          "type": "string",
                          "maxLength": 640,
                          "description": "The question. Supports `{name}` and spintax. Nothing is asked while it is empty."
                        },
                        "retryText": {
                          "type": "string",
                          "maxLength": 640,
                          "description": "Sent when the answer is not a valid email or phone number. Supports `{name}` and spintax. `text` is sent again when it is empty."
                        },
                        "tag": {
                          "type": "string",
                          "maxLength": 30,
                          "description": "Tag added to the contact after a valid answer, to find the contacts of this automation. No tag when left out or empty."
                        }
                      },
                      "required": [
                        "isActive",
                        "type",
                        "text",
                        "retryText"
                      ]
                    }
                  },
                  "required": [
                    "postback",
                    "additional",
                    "webUrl"
                  ]
                },
                "keyword": {
                  "type": "object",
                  "description": "Keyword DMs, used by `keyword`. For the other types, send it with `values: []`.",
                  "properties": {
                    "isExactMatch": {
                      "type": "boolean",
                      "description": "`false`: a keyword matches when the text contains it. `true`: the whole text must equal the keyword. Case-insensitive either way."
                    },
                    "values": {
                      "description": "Keyword and answer pairs. They are checked in order and the first match is sent.",
                      "type": "array",
                      "items": {
                        "type": "object",
                        "properties": {
                          "id": {
                            "type": "string",
                            "description": "Identifies an opening keyword in its button payloads. Send it back unchanged so buttons already sent keep working; a missing, non-UUID or duplicate id is replaced with a new one..."
                          },
                          "keyword": {
                            "type": "string",
                            "description": "The word or phrase to match. Leave it empty for a fallback that answers every message no other keyword matches, wherever it sits in the list. With more than one empty keyword, t..."
                          },
                          "type": {
                            "type": "string",
                            "enum": [
                              "text",
                              "opening"
                            ],
                            "description": "text: reply with text, opening: reply with an opening message with buttons (Instagram and Facebook only). Text when left out"
                          },
                          "text": {
                            "type": "string",
                            "description": "Reply for this keyword, required unless type is 'opening'"
                          },
                          "opening": {
                            "type": "object",
                            "description": "Opening message for this keyword, for type 'opening'",
                            "properties": {
                              "postback": {
                                "type": "object",
                                "description": "First Message, sent right after the comment. Its button only asks the person to tap, which lets Repliz send the rest.",
                                "properties": {
                                  "isActive": {
                                    "type": "boolean",
                                    "description": "With `false`, the flow starts at `additional`, or at `webUrl` if that is off too."
                                  },
                                  "text": {
                                    "type": "string",
                                    "description": "Message text. Supports `{name}` and spintax."
                                  },
                                  "image": {
                                    "type": "string",
                                    "description": "Public image URL shown above the text."
                                  },
                                  "button": {
                                    "type": "object",
                                    "description": "The one button of this message.",
                                    "properties": {
                                      "type": {
                                        "type": "string",
                                        "enum": [
                                          "postback",
                                          "web_url"
                                        ],
                                        "description": "Send `postback`."
                                      },
                                      "title": {
                                        "type": "string",
                                        "description": "Button label, for example `Send me the link`."
                                      },
                                      "payload": {
                                        "type": "string",
                                        "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                                      },
                                      "url": {
                                        "type": "string",
                                        "description": "Not used by `postback` buttons. Send `\"\"`."
                                      }
                                    },
                                    "required": [
                                      "type",
                                      "title"
                                    ]
                                  }
                                },
                                "required": [
                                  "isActive",
                                  "text",
                                  "button"
                                ]
                              },
                              "additional": {
                                "type": "object",
                                "description": "Additional Message, sent when the person taps the First Message button. Same fields as `postback`, plus `isPreventBeforeFollow`.",
                                "properties": {
                                  "isActive": {
                                    "type": "boolean",
                                    "description": "With `false`, tapping the First Message button sends `webUrl` straight away."
                                  },
                                  "isPreventBeforeFollow": {
                                    "type": "boolean",
                                    "description": "Instagram only. With `true`, the person must follow the account before getting `webUrl`. Until then, tapping the button sends this message again."
                                  },
                                  "text": {
                                    "type": "string",
                                    "description": "Message text, for example `Follow us first, then tap the button again`. Supports `{name}` and spintax."
                                  },
                                  "image": {
                                    "type": "string",
                                    "description": "Public image URL shown above the text."
                                  },
                                  "button": {
                                    "type": "object",
                                    "description": "The one button of this message, with the same fields as `opening.postback.button`.",
                                    "properties": {
                                      "type": {
                                        "type": "string",
                                        "enum": [
                                          "postback",
                                          "web_url"
                                        ],
                                        "description": "Send `postback`."
                                      },
                                      "title": {
                                        "type": "string",
                                        "description": "Button label, for example `Send me the link`."
                                      },
                                      "payload": {
                                        "type": "string",
                                        "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                                      },
                                      "url": {
                                        "type": "string",
                                        "description": "Not used by `postback` buttons. Send `\"\"`."
                                      }
                                    },
                                    "required": [
                                      "type",
                                      "title"
                                    ]
                                  }
                                },
                                "required": [
                                  "isActive",
                                  "isPreventBeforeFollow",
                                  "text",
                                  "button"
                                ]
                              },
                              "webUrl": {
                                "type": "object",
                                "description": "Follow-up Message, the last step, with the links you want to give.",
                                "properties": {
                                  "type": {
                                    "type": "string",
                                    "enum": [
                                      "button",
                                      "element"
                                    ],
                                    "description": "`button` (default) sends `text`, `image`, and `buttons`. `element` sends a carousel of `elements` instead."
                                  },
                                  "text": {
                                    "type": "string",
                                    "description": "Message text, used by `button`. Supports `{name}` and spintax."
                                  },
                                  "image": {
                                    "type": "string",
                                    "description": "Public image URL shown with the message, used by `button`."
                                  },
                                  "buttons": {
                                    "description": "Up to 3 link buttons, used by `button`. Send `[]` when `type` is `element`.",
                                    "type": "array",
                                    "items": {
                                      "type": "object",
                                      "properties": {
                                        "type": {
                                          "type": "string",
                                          "enum": [
                                            "web_url"
                                          ],
                                          "description": "Always `web_url`."
                                        },
                                        "title": {
                                          "type": "string",
                                          "description": "Button label."
                                        },
                                        "url": {
                                          "type": "string",
                                          "description": "The link opened when the button is tapped."
                                        }
                                      },
                                      "required": [
                                        "title",
                                        "url"
                                      ]
                                    }
                                  },
                                  "elements": {
                                    "description": "1 to 10 carousel cards, required when `type` is `element`.",
                                    "type": "array",
                                    "items": {
                                      "type": "object",
                                      "properties": {
                                        "title": {
                                          "type": "string",
                                          "description": "Card title, cut to 80 characters. Supports `{name}` and spintax."
                                        },
                                        "subtitle": {
                                          "type": "string",
                                          "description": "Text under the title, cut to 80 characters. Supports `{name}` and spintax."
                                        },
                                        "image": {
                                          "type": "string",
                                          "description": "Public URL of the card image."
                                        },
                                        "url": {
                                          "type": "string",
                                          "description": "Link opened when the card itself is tapped."
                                        },
                                        "buttons": {
                                          "description": "Up to 3 link buttons on the card. Can be `[]`.",
                                          "type": "array",
                                          "items": {
                                            "type": "object",
                                            "properties": {
                                              "type": {
                                                "type": "string",
                                                "enum": [
                                                  "web_url"
                                                ],
                                                "description": "Always `web_url`."
                                              },
                                              "title": {
                                                "type": "string",
                                                "description": "Button label."
                                              },
                                              "url": {
                                                "type": "string",
                                                "description": "The link opened when the button is tapped."
                                              }
                                            },
                                            "required": [
                                              "type",
                                              "title",
                                              "url"
                                            ]
                                          }
                                        }
                                      },
                                      "required": [
                                        "title",
                                        "buttons"
                                      ]
                                    }
                                  },
                                  "isTrackLink": {
                                    "type": "boolean",
                                    "description": "Instagram and Facebook only. With `true`, the links in `buttons` and `elements` are sent as `rplz.link` short links, so their clicks show up in the link report. `true` when left..."
                                  },
                                  "followUp": {
                                    "type": "object",
                                    "description": "A reminder when no link was tapped, Instagram and Facebook only. When left out, no reminder is sent.",
                                    "properties": {
                                      "isActive": {
                                        "type": "boolean",
                                        "description": "Sends one reminder when the person has not tapped any link of this message after `delay`. Needs `isTrackLink`, and a first message with a button when the opening is a DM to a co..."
                                      },
                                      "delay": {
                                        "type": "number",
                                        "enum": [
                                          600,
                                          1800,
                                          3600,
                                          10800,
                                          21600,
                                          43200,
                                          82800
                                        ],
                                        "description": "Seconds to wait before the reminder: `600`, `1800`, `3600`, `10800`, `21600`, `43200` or `82800`, within the 24 hours Meta allows after the last message of the person."
                                      },
                                      "text": {
                                        "type": "string",
                                        "maxLength": 640,
                                        "description": "The reminder, sent with the same links again. Supports `{name}` and spintax."
                                      }
                                    },
                                    "required": [
                                      "isActive",
                                      "delay",
                                      "text"
                                    ]
                                  }
                                },
                                "required": [
                                  "text",
                                  "buttons"
                                ]
                              },
                              "input": {
                                "type": "object",
                                "description": "Asks for an email or phone number before the Follow-up Message, Instagram and Facebook only. Not asked when left out.",
                                "properties": {
                                  "isActive": {
                                    "type": "boolean",
                                    "description": "Asks for an email or phone number after the person taps a button, before the Follow-up Message. A valid answer is saved to the contact, then the links are sent. After 3 invalid ..."
                                  },
                                  "type": {
                                    "type": "string",
                                    "enum": [
                                      "email",
                                      "phone"
                                    ],
                                    "description": "`email` or `phone`. On Facebook the question comes with a button that fills in the email or phone number from the profile of the person, when the profile has one. Instagram does..."
                                  },
                                  "text": {
                                    "type": "string",
                                    "maxLength": 640,
                                    "description": "The question. Supports `{name}` and spintax. Nothing is asked while it is empty."
                                  },
                                  "retryText": {
                                    "type": "string",
                                    "maxLength": 640,
                                    "description": "Sent when the answer is not a valid email or phone number. Supports `{name}` and spintax. `text` is sent again when it is empty."
                                  },
                                  "tag": {
                                    "type": "string",
                                    "maxLength": 30,
                                    "description": "Tag added to the contact after a valid answer, to find the contacts of this automation. No tag when left out or empty."
                                  }
                                },
                                "required": [
                                  "isActive",
                                  "type",
                                  "text",
                                  "retryText"
                                ]
                              }
                            },
                            "required": [
                              "postback",
                              "additional",
                              "webUrl"
                            ]
                          }
                        },
                        "required": [
                          "keyword"
                        ]
                      }
                    }
                  },
                  "required": [
                    "isExactMatch",
                    "values"
                  ]
                },
                "condition": {
                  "type": "object",
                  "description": "DM only comments with one of these keywords. Ignored when `type` is `keyword`.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the condition on. With `false`, every comment that passes `exception` gets a reply."
                    },
                    "isExactMatch": {
                      "type": "boolean",
                      "description": "`false`: the text must contain a keyword. `true`: it must equal one."
                    },
                    "keywords": {
                      "description": "Keywords the text needs to get an answer.",
                      "type": "array",
                      "items": {
                        "type": "string"
                      }
                    }
                  },
                  "required": [
                    "isActive",
                    "isExactMatch",
                    "keywords"
                  ]
                },
                "delay": {
                  "type": "object",
                  "description": "Waits before sending. Keep it short for Instagram Live comments.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the delay on."
                    },
                    "value": {
                      "type": "number",
                      "minimum": 0,
                      "maximum": 3600,
                      "description": "How long to wait, in seconds, up to 3600 (60 minutes). Values are rounded up to the next 10 seconds up to 60, and to the next minute above that. The dashboard offers 10 seconds ..."
                    },
                    "type": {
                      "type": "string",
                      "enum": [
                        "second",
                        "minute"
                      ],
                      "description": "Send `second`. The value is always read as seconds."
                    }
                  },
                  "required": [
                    "isActive",
                    "value",
                    "type"
                  ]
                },
                "limit": {
                  "type": "object",
                  "description": "Answers each person only once in a while: per post for comments, per account for DMs. When left out, the saved setting is kept.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the limit on."
                    },
                    "value": {
                      "type": "number",
                      "enum": [
                        3600,
                        21600,
                        86400,
                        604800,
                        2592000
                      ],
                      "description": "The period, in seconds, in which the same person is answered at most `count` times: 1 hour, 6 hours, 24 hours, 7 days, or 30 days. It starts at their first answer."
                    },
                    "count": {
                      "type": "number",
                      "minimum": 1,
                      "maximum": 100,
                      "description": "How many times the same person is answered within `value`, 1 to 100. Default 1. With 3, their 4th comment or message in the period is skipped."
                    }
                  },
                  "required": [
                    "isActive",
                    "value"
                  ]
                },
                "knowledgeIds": {
                  "description": "IDs of the knowledge the AI reads when `type` is `ai`, up to 5. When left out, the saved setting is kept.",
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                }
              },
              "required": [
                "isActive",
                "type",
                "text",
                "prompt",
                "opening",
                "keyword",
                "condition",
                "delay"
              ]
            },
            "chat": {
              "type": "object",
              "description": "Answers direct messages sent to the account.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the module on. With `false`, the other fields are saved but not used."
                },
                "type": {
                  "type": "string",
                  "enum": [
                    "ai",
                    "text",
                    "keyword"
                  ],
                  "description": "What is sent: `text` sends `text`, `ai` lets the AI write it from `prompt`, `keyword` sends the matching item of `keyword.values`."
                },
                "text": {
                  "type": "string",
                  "description": "The answer for `text`. Supports `{name}` and spintax. Send `\"\"` for the other types."
                },
                "prompt": {
                  "type": "string",
                  "description": "Instructions for `ai`, for example what the business sells and how to answer. Send `\"\"` for the other types."
                },
                "keyword": {
                  "type": "object",
                  "description": "Keyword answers, used by `keyword`, including the empty fallback keyword. On Facebook and Instagram, an item can answer with buttons.",
                  "properties": {
                    "isExactMatch": {
                      "type": "boolean",
                      "description": "`false`: a keyword matches when the text contains it. `true`: the whole text must equal the keyword. Case-insensitive either way."
                    },
                    "values": {
                      "description": "Keyword and answer pairs. They are checked in order and the first match is sent.",
                      "type": "array",
                      "items": {
                        "type": "object",
                        "properties": {
                          "id": {
                            "type": "string",
                            "description": "Identifies an opening keyword in its button payloads. Send it back unchanged so buttons already sent keep working; a missing, non-UUID or duplicate id is replaced with a new one..."
                          },
                          "keyword": {
                            "type": "string",
                            "description": "The word or phrase to match. Leave it empty for a fallback that answers every message no other keyword matches, wherever it sits in the list. With more than one empty keyword, t..."
                          },
                          "type": {
                            "type": "string",
                            "enum": [
                              "text",
                              "opening"
                            ],
                            "description": "text: reply with text, opening: reply with an opening message with buttons (Instagram and Facebook only). Text when left out"
                          },
                          "text": {
                            "type": "string",
                            "description": "Reply for this keyword, required unless type is 'opening'"
                          },
                          "opening": {
                            "type": "object",
                            "description": "Opening message for this keyword, for type 'opening'",
                            "properties": {
                              "postback": {
                                "type": "object",
                                "description": "First Message, sent right after the comment. Its button only asks the person to tap, which lets Repliz send the rest.",
                                "properties": {
                                  "isActive": {
                                    "type": "boolean",
                                    "description": "With `false`, the flow starts at `additional`, or at `webUrl` if that is off too."
                                  },
                                  "text": {
                                    "type": "string",
                                    "description": "Message text. Supports `{name}` and spintax."
                                  },
                                  "image": {
                                    "type": "string",
                                    "description": "Public image URL shown above the text."
                                  },
                                  "button": {
                                    "type": "object",
                                    "description": "The one button of this message.",
                                    "properties": {
                                      "type": {
                                        "type": "string",
                                        "enum": [
                                          "postback",
                                          "web_url"
                                        ],
                                        "description": "Send `postback`."
                                      },
                                      "title": {
                                        "type": "string",
                                        "description": "Button label, for example `Send me the link`."
                                      },
                                      "payload": {
                                        "type": "string",
                                        "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                                      },
                                      "url": {
                                        "type": "string",
                                        "description": "Not used by `postback` buttons. Send `\"\"`."
                                      }
                                    },
                                    "required": [
                                      "type",
                                      "title"
                                    ]
                                  }
                                },
                                "required": [
                                  "isActive",
                                  "text",
                                  "button"
                                ]
                              },
                              "additional": {
                                "type": "object",
                                "description": "Additional Message, sent when the person taps the First Message button. Same fields as `postback`, plus `isPreventBeforeFollow`.",
                                "properties": {
                                  "isActive": {
                                    "type": "boolean",
                                    "description": "With `false`, tapping the First Message button sends `webUrl` straight away."
                                  },
                                  "isPreventBeforeFollow": {
                                    "type": "boolean",
                                    "description": "Instagram only. With `true`, the person must follow the account before getting `webUrl`. Until then, tapping the button sends this message again."
                                  },
                                  "text": {
                                    "type": "string",
                                    "description": "Message text, for example `Follow us first, then tap the button again`. Supports `{name}` and spintax."
                                  },
                                  "image": {
                                    "type": "string",
                                    "description": "Public image URL shown above the text."
                                  },
                                  "button": {
                                    "type": "object",
                                    "description": "The one button of this message, with the same fields as `opening.postback.button`.",
                                    "properties": {
                                      "type": {
                                        "type": "string",
                                        "enum": [
                                          "postback",
                                          "web_url"
                                        ],
                                        "description": "Send `postback`."
                                      },
                                      "title": {
                                        "type": "string",
                                        "description": "Button label, for example `Send me the link`."
                                      },
                                      "payload": {
                                        "type": "string",
                                        "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                                      },
                                      "url": {
                                        "type": "string",
                                        "description": "Not used by `postback` buttons. Send `\"\"`."
                                      }
                                    },
                                    "required": [
                                      "type",
                                      "title"
                                    ]
                                  }
                                },
                                "required": [
                                  "isActive",
                                  "isPreventBeforeFollow",
                                  "text",
                                  "button"
                                ]
                              },
                              "webUrl": {
                                "type": "object",
                                "description": "Follow-up Message, the last step, with the links you want to give.",
                                "properties": {
                                  "type": {
                                    "type": "string",
                                    "enum": [
                                      "button",
                                      "element"
                                    ],
                                    "description": "`button` (default) sends `text`, `image`, and `buttons`. `element` sends a carousel of `elements` instead."
                                  },
                                  "text": {
                                    "type": "string",
                                    "description": "Message text, used by `button`. Supports `{name}` and spintax."
                                  },
                                  "image": {
                                    "type": "string",
                                    "description": "Public image URL shown with the message, used by `button`."
                                  },
                                  "buttons": {
                                    "description": "Up to 3 link buttons, used by `button`. Send `[]` when `type` is `element`.",
                                    "type": "array",
                                    "items": {
                                      "type": "object",
                                      "properties": {
                                        "type": {
                                          "type": "string",
                                          "enum": [
                                            "web_url"
                                          ],
                                          "description": "Always `web_url`."
                                        },
                                        "title": {
                                          "type": "string",
                                          "description": "Button label."
                                        },
                                        "url": {
                                          "type": "string",
                                          "description": "The link opened when the button is tapped."
                                        }
                                      },
                                      "required": [
                                        "title",
                                        "url"
                                      ]
                                    }
                                  },
                                  "elements": {
                                    "description": "1 to 10 carousel cards, required when `type` is `element`.",
                                    "type": "array",
                                    "items": {
                                      "type": "object",
                                      "properties": {
                                        "title": {
                                          "type": "string",
                                          "description": "Card title, cut to 80 characters. Supports `{name}` and spintax."
                                        },
                                        "subtitle": {
                                          "type": "string",
                                          "description": "Text under the title, cut to 80 characters. Supports `{name}` and spintax."
                                        },
                                        "image": {
                                          "type": "string",
                                          "description": "Public URL of the card image."
                                        },
                                        "url": {
                                          "type": "string",
                                          "description": "Link opened when the card itself is tapped."
                                        },
                                        "buttons": {
                                          "description": "Up to 3 link buttons on the card. Can be `[]`.",
                                          "type": "array",
                                          "items": {
                                            "type": "object",
                                            "properties": {
                                              "type": {
                                                "type": "string",
                                                "enum": [
                                                  "web_url"
                                                ],
                                                "description": "Always `web_url`."
                                              },
                                              "title": {
                                                "type": "string",
                                                "description": "Button label."
                                              },
                                              "url": {
                                                "type": "string",
                                                "description": "The link opened when the button is tapped."
                                              }
                                            },
                                            "required": [
                                              "type",
                                              "title",
                                              "url"
                                            ]
                                          }
                                        }
                                      },
                                      "required": [
                                        "title",
                                        "buttons"
                                      ]
                                    }
                                  },
                                  "isTrackLink": {
                                    "type": "boolean",
                                    "description": "Instagram and Facebook only. With `true`, the links in `buttons` and `elements` are sent as `rplz.link` short links, so their clicks show up in the link report. `true` when left..."
                                  },
                                  "followUp": {
                                    "type": "object",
                                    "description": "A reminder when no link was tapped, Instagram and Facebook only. When left out, no reminder is sent.",
                                    "properties": {
                                      "isActive": {
                                        "type": "boolean",
                                        "description": "Sends one reminder when the person has not tapped any link of this message after `delay`. Needs `isTrackLink`, and a first message with a button when the opening is a DM to a co..."
                                      },
                                      "delay": {
                                        "type": "number",
                                        "enum": [
                                          600,
                                          1800,
                                          3600,
                                          10800,
                                          21600,
                                          43200,
                                          82800
                                        ],
                                        "description": "Seconds to wait before the reminder: `600`, `1800`, `3600`, `10800`, `21600`, `43200` or `82800`, within the 24 hours Meta allows after the last message of the person."
                                      },
                                      "text": {
                                        "type": "string",
                                        "maxLength": 640,
                                        "description": "The reminder, sent with the same links again. Supports `{name}` and spintax."
                                      }
                                    },
                                    "required": [
                                      "isActive",
                                      "delay",
                                      "text"
                                    ]
                                  }
                                },
                                "required": [
                                  "text",
                                  "buttons"
                                ]
                              },
                              "input": {
                                "type": "object",
                                "description": "Asks for an email or phone number before the Follow-up Message, Instagram and Facebook only. Not asked when left out.",
                                "properties": {
                                  "isActive": {
                                    "type": "boolean",
                                    "description": "Asks for an email or phone number after the person taps a button, before the Follow-up Message. A valid answer is saved to the contact, then the links are sent. After 3 invalid ..."
                                  },
                                  "type": {
                                    "type": "string",
                                    "enum": [
                                      "email",
                                      "phone"
                                    ],
                                    "description": "`email` or `phone`. On Facebook the question comes with a button that fills in the email or phone number from the profile of the person, when the profile has one. Instagram does..."
                                  },
                                  "text": {
                                    "type": "string",
                                    "maxLength": 640,
                                    "description": "The question. Supports `{name}` and spintax. Nothing is asked while it is empty."
                                  },
                                  "retryText": {
                                    "type": "string",
                                    "maxLength": 640,
                                    "description": "Sent when the answer is not a valid email or phone number. Supports `{name}` and spintax. `text` is sent again when it is empty."
                                  },
                                  "tag": {
                                    "type": "string",
                                    "maxLength": 30,
                                    "description": "Tag added to the contact after a valid answer, to find the contacts of this automation. No tag when left out or empty."
                                  }
                                },
                                "required": [
                                  "isActive",
                                  "type",
                                  "text",
                                  "retryText"
                                ]
                              }
                            },
                            "required": [
                              "postback",
                              "additional",
                              "webUrl"
                            ]
                          }
                        },
                        "required": [
                          "keyword"
                        ]
                      }
                    }
                  },
                  "required": [
                    "isExactMatch",
                    "values"
                  ]
                },
                "delay": {
                  "type": "object",
                  "description": "Waits before answering.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the delay on."
                    },
                    "value": {
                      "type": "number",
                      "minimum": 0,
                      "maximum": 3600,
                      "description": "How long to wait, in seconds, up to 3600 (60 minutes). Values are rounded up to the next 10 seconds up to 60, and to the next minute above that. The dashboard offers 10 seconds ..."
                    },
                    "type": {
                      "type": "string",
                      "enum": [
                        "second",
                        "minute"
                      ],
                      "description": "Send `second`. The value is always read as seconds."
                    }
                  },
                  "required": [
                    "isActive",
                    "value",
                    "type"
                  ]
                },
                "limit": {
                  "type": "object",
                  "description": "Answers each person only once in a while: per post for comments, per account for DMs. When left out, the saved setting is kept.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the limit on."
                    },
                    "value": {
                      "type": "number",
                      "enum": [
                        3600,
                        21600,
                        86400,
                        604800,
                        2592000
                      ],
                      "description": "The period, in seconds, in which the same person is answered at most `count` times: 1 hour, 6 hours, 24 hours, 7 days, or 30 days. It starts at their first answer."
                    },
                    "count": {
                      "type": "number",
                      "minimum": 1,
                      "maximum": 100,
                      "description": "How many times the same person is answered within `value`, 1 to 100. Default 1. With 3, their 4th comment or message in the period is skipped."
                    }
                  },
                  "required": [
                    "isActive",
                    "value"
                  ]
                },
                "knowledgeIds": {
                  "description": "IDs of the knowledge the AI reads when `type` is `ai`, up to 5. When left out, the saved setting is kept.",
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                }
              },
              "required": [
                "isActive",
                "type",
                "text",
                "prompt",
                "keyword",
                "delay"
              ]
            },
            "story": {
              "type": "object",
              "description": "Sends a DM to the people who reply to an Instagram Story.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the module on. With `false`, the other fields are saved but not used. Runs on Instagram only."
                },
                "type": {
                  "type": "string",
                  "enum": [
                    "ai",
                    "text",
                    "opening",
                    "keyword"
                  ],
                  "description": "What is sent: `text` sends `text`, `ai` lets the AI write it from `prompt`, `keyword` sends the matching item of `keyword.values`, `opening` sends the button flow in `opening`."
                },
                "text": {
                  "type": "string",
                  "description": "The DM for `text`. Supports `{name}` and spintax. Send `\"\"` for the other types."
                },
                "prompt": {
                  "type": "string",
                  "description": "Instructions for `ai`. Send `\"\"` for the other types."
                },
                "opening": {
                  "type": "object",
                  "description": "The button flow for `opening`, with the same fields as in the Message module. Send it for every `type`.",
                  "properties": {
                    "postback": {
                      "type": "object",
                      "description": "First Message, sent right after the comment. Its button only asks the person to tap, which lets Repliz send the rest.",
                      "properties": {
                        "isActive": {
                          "type": "boolean",
                          "description": "With `false`, the flow starts at `additional`, or at `webUrl` if that is off too."
                        },
                        "text": {
                          "type": "string",
                          "description": "Message text. Supports `{name}` and spintax."
                        },
                        "image": {
                          "type": "string",
                          "description": "Public image URL shown above the text."
                        },
                        "button": {
                          "type": "object",
                          "description": "The one button of this message.",
                          "properties": {
                            "type": {
                              "type": "string",
                              "enum": [
                                "postback",
                                "web_url"
                              ],
                              "description": "Send `postback`."
                            },
                            "title": {
                              "type": "string",
                              "description": "Button label, for example `Send me the link`."
                            },
                            "payload": {
                              "type": "string",
                              "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                            },
                            "url": {
                              "type": "string",
                              "description": "Not used by `postback` buttons. Send `\"\"`."
                            }
                          },
                          "required": [
                            "type",
                            "title"
                          ]
                        }
                      },
                      "required": [
                        "isActive",
                        "text",
                        "button"
                      ]
                    },
                    "additional": {
                      "type": "object",
                      "description": "Additional Message, sent when the person taps the First Message button. Same fields as `postback`, plus `isPreventBeforeFollow`.",
                      "properties": {
                        "isActive": {
                          "type": "boolean",
                          "description": "With `false`, tapping the First Message button sends `webUrl` straight away."
                        },
                        "isPreventBeforeFollow": {
                          "type": "boolean",
                          "description": "Instagram only. With `true`, the person must follow the account before getting `webUrl`. Until then, tapping the button sends this message again."
                        },
                        "text": {
                          "type": "string",
                          "description": "Message text, for example `Follow us first, then tap the button again`. Supports `{name}` and spintax."
                        },
                        "image": {
                          "type": "string",
                          "description": "Public image URL shown above the text."
                        },
                        "button": {
                          "type": "object",
                          "description": "The one button of this message, with the same fields as `opening.postback.button`.",
                          "properties": {
                            "type": {
                              "type": "string",
                              "enum": [
                                "postback",
                                "web_url"
                              ],
                              "description": "Send `postback`."
                            },
                            "title": {
                              "type": "string",
                              "description": "Button label, for example `Send me the link`."
                            },
                            "payload": {
                              "type": "string",
                              "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                            },
                            "url": {
                              "type": "string",
                              "description": "Not used by `postback` buttons. Send `\"\"`."
                            }
                          },
                          "required": [
                            "type",
                            "title"
                          ]
                        }
                      },
                      "required": [
                        "isActive",
                        "isPreventBeforeFollow",
                        "text",
                        "button"
                      ]
                    },
                    "webUrl": {
                      "type": "object",
                      "description": "Follow-up Message, the last step, with the links you want to give.",
                      "properties": {
                        "type": {
                          "type": "string",
                          "enum": [
                            "button",
                            "element"
                          ],
                          "description": "`button` (default) sends `text`, `image`, and `buttons`. `element` sends a carousel of `elements` instead."
                        },
                        "text": {
                          "type": "string",
                          "description": "Message text, used by `button`. Supports `{name}` and spintax."
                        },
                        "image": {
                          "type": "string",
                          "description": "Public image URL shown with the message, used by `button`."
                        },
                        "buttons": {
                          "description": "Up to 3 link buttons, used by `button`. Send `[]` when `type` is `element`.",
                          "type": "array",
                          "items": {
                            "type": "object",
                            "properties": {
                              "type": {
                                "type": "string",
                                "enum": [
                                  "web_url"
                                ],
                                "description": "Always `web_url`."
                              },
                              "title": {
                                "type": "string",
                                "description": "Button label."
                              },
                              "url": {
                                "type": "string",
                                "description": "The link opened when the button is tapped."
                              }
                            },
                            "required": [
                              "title",
                              "url"
                            ]
                          }
                        },
                        "elements": {
                          "description": "1 to 10 carousel cards, required when `type` is `element`.",
                          "type": "array",
                          "items": {
                            "type": "object",
                            "properties": {
                              "title": {
                                "type": "string",
                                "description": "Card title, cut to 80 characters. Supports `{name}` and spintax."
                              },
                              "subtitle": {
                                "type": "string",
                                "description": "Text under the title, cut to 80 characters. Supports `{name}` and spintax."
                              },
                              "image": {
                                "type": "string",
                                "description": "Public URL of the card image."
                              },
                              "url": {
                                "type": "string",
                                "description": "Link opened when the card itself is tapped."
                              },
                              "buttons": {
                                "description": "Up to 3 link buttons on the card. Can be `[]`.",
                                "type": "array",
                                "items": {
                                  "type": "object",
                                  "properties": {
                                    "type": {
                                      "type": "string",
                                      "enum": [
                                        "web_url"
                                      ],
                                      "description": "Always `web_url`."
                                    },
                                    "title": {
                                      "type": "string",
                                      "description": "Button label."
                                    },
                                    "url": {
                                      "type": "string",
                                      "description": "The link opened when the button is tapped."
                                    }
                                  },
                                  "required": [
                                    "type",
                                    "title",
                                    "url"
                                  ]
                                }
                              }
                            },
                            "required": [
                              "title",
                              "buttons"
                            ]
                          }
                        },
                        "isTrackLink": {
                          "type": "boolean",
                          "description": "Instagram and Facebook only. With `true`, the links in `buttons` and `elements` are sent as `rplz.link` short links, so their clicks show up in the link report. `true` when left..."
                        },
                        "followUp": {
                          "type": "object",
                          "description": "A reminder when no link was tapped, Instagram and Facebook only. When left out, no reminder is sent.",
                          "properties": {
                            "isActive": {
                              "type": "boolean",
                              "description": "Sends one reminder when the person has not tapped any link of this message after `delay`. Needs `isTrackLink`, and a first message with a button when the opening is a DM to a co..."
                            },
                            "delay": {
                              "type": "number",
                              "enum": [
                                600,
                                1800,
                                3600,
                                10800,
                                21600,
                                43200,
                                82800
                              ],
                              "description": "Seconds to wait before the reminder: `600`, `1800`, `3600`, `10800`, `21600`, `43200` or `82800`, within the 24 hours Meta allows after the last message of the person."
                            },
                            "text": {
                              "type": "string",
                              "maxLength": 640,
                              "description": "The reminder, sent with the same links again. Supports `{name}` and spintax."
                            }
                          },
                          "required": [
                            "isActive",
                            "delay",
                            "text"
                          ]
                        }
                      },
                      "required": [
                        "text",
                        "buttons"
                      ]
                    },
                    "input": {
                      "type": "object",
                      "description": "Asks for an email or phone number before the Follow-up Message, Instagram and Facebook only. Not asked when left out.",
                      "properties": {
                        "isActive": {
                          "type": "boolean",
                          "description": "Asks for an email or phone number after the person taps a button, before the Follow-up Message. A valid answer is saved to the contact, then the links are sent. After 3 invalid ..."
                        },
                        "type": {
                          "type": "string",
                          "enum": [
                            "email",
                            "phone"
                          ],
                          "description": "`email` or `phone`. On Facebook the question comes with a button that fills in the email or phone number from the profile of the person, when the profile has one. Instagram does..."
                        },
                        "text": {
                          "type": "string",
                          "maxLength": 640,
                          "description": "The question. Supports `{name}` and spintax. Nothing is asked while it is empty."
                        },
                        "retryText": {
                          "type": "string",
                          "maxLength": 640,
                          "description": "Sent when the answer is not a valid email or phone number. Supports `{name}` and spintax. `text` is sent again when it is empty."
                        },
                        "tag": {
                          "type": "string",
                          "maxLength": 30,
                          "description": "Tag added to the contact after a valid answer, to find the contacts of this automation. No tag when left out or empty."
                        }
                      },
                      "required": [
                        "isActive",
                        "type",
                        "text",
                        "retryText"
                      ]
                    }
                  },
                  "required": [
                    "postback",
                    "additional",
                    "webUrl"
                  ]
                },
                "keyword": {
                  "type": "object",
                  "description": "Keyword DMs, used by `keyword`, matched against the text of the story reply. For the other types, send it with `values: []`.",
                  "properties": {
                    "isExactMatch": {
                      "type": "boolean",
                      "description": "`false`: a keyword matches when the text contains it. `true`: the whole text must equal the keyword. Case-insensitive either way."
                    },
                    "values": {
                      "description": "Keyword and answer pairs. They are checked in order and the first match is sent.",
                      "type": "array",
                      "items": {
                        "type": "object",
                        "properties": {
                          "id": {
                            "type": "string",
                            "description": "Identifies an opening keyword in its button payloads. Send it back unchanged so buttons already sent keep working; a missing, non-UUID or duplicate id is replaced with a new one..."
                          },
                          "keyword": {
                            "type": "string",
                            "description": "The word or phrase to match. Leave it empty for a fallback that answers every message no other keyword matches, wherever it sits in the list. With more than one empty keyword, t..."
                          },
                          "type": {
                            "type": "string",
                            "enum": [
                              "text",
                              "opening"
                            ],
                            "description": "text: reply with text, opening: reply with an opening message with buttons (Instagram and Facebook only). Text when left out"
                          },
                          "text": {
                            "type": "string",
                            "description": "Reply for this keyword, required unless type is 'opening'"
                          },
                          "opening": {
                            "type": "object",
                            "description": "Opening message for this keyword, for type 'opening'",
                            "properties": {
                              "postback": {
                                "type": "object",
                                "description": "First Message, sent right after the comment. Its button only asks the person to tap, which lets Repliz send the rest.",
                                "properties": {
                                  "isActive": {
                                    "type": "boolean",
                                    "description": "With `false`, the flow starts at `additional`, or at `webUrl` if that is off too."
                                  },
                                  "text": {
                                    "type": "string",
                                    "description": "Message text. Supports `{name}` and spintax."
                                  },
                                  "image": {
                                    "type": "string",
                                    "description": "Public image URL shown above the text."
                                  },
                                  "button": {
                                    "type": "object",
                                    "description": "The one button of this message.",
                                    "properties": {
                                      "type": {
                                        "type": "string",
                                        "enum": [
                                          "postback",
                                          "web_url"
                                        ],
                                        "description": "Send `postback`."
                                      },
                                      "title": {
                                        "type": "string",
                                        "description": "Button label, for example `Send me the link`."
                                      },
                                      "payload": {
                                        "type": "string",
                                        "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                                      },
                                      "url": {
                                        "type": "string",
                                        "description": "Not used by `postback` buttons. Send `\"\"`."
                                      }
                                    },
                                    "required": [
                                      "type",
                                      "title"
                                    ]
                                  }
                                },
                                "required": [
                                  "isActive",
                                  "text",
                                  "button"
                                ]
                              },
                              "additional": {
                                "type": "object",
                                "description": "Additional Message, sent when the person taps the First Message button. Same fields as `postback`, plus `isPreventBeforeFollow`.",
                                "properties": {
                                  "isActive": {
                                    "type": "boolean",
                                    "description": "With `false`, tapping the First Message button sends `webUrl` straight away."
                                  },
                                  "isPreventBeforeFollow": {
                                    "type": "boolean",
                                    "description": "Instagram only. With `true`, the person must follow the account before getting `webUrl`. Until then, tapping the button sends this message again."
                                  },
                                  "text": {
                                    "type": "string",
                                    "description": "Message text, for example `Follow us first, then tap the button again`. Supports `{name}` and spintax."
                                  },
                                  "image": {
                                    "type": "string",
                                    "description": "Public image URL shown above the text."
                                  },
                                  "button": {
                                    "type": "object",
                                    "description": "The one button of this message, with the same fields as `opening.postback.button`.",
                                    "properties": {
                                      "type": {
                                        "type": "string",
                                        "enum": [
                                          "postback",
                                          "web_url"
                                        ],
                                        "description": "Send `postback`."
                                      },
                                      "title": {
                                        "type": "string",
                                        "description": "Button label, for example `Send me the link`."
                                      },
                                      "payload": {
                                        "type": "string",
                                        "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                                      },
                                      "url": {
                                        "type": "string",
                                        "description": "Not used by `postback` buttons. Send `\"\"`."
                                      }
                                    },
                                    "required": [
                                      "type",
                                      "title"
                                    ]
                                  }
                                },
                                "required": [
                                  "isActive",
                                  "isPreventBeforeFollow",
                                  "text",
                                  "button"
                                ]
                              },
                              "webUrl": {
                                "type": "object",
                                "description": "Follow-up Message, the last step, with the links you want to give.",
                                "properties": {
                                  "type": {
                                    "type": "string",
                                    "enum": [
                                      "button",
                                      "element"
                                    ],
                                    "description": "`button` (default) sends `text`, `image`, and `buttons`. `element` sends a carousel of `elements` instead."
                                  },
                                  "text": {
                                    "type": "string",
                                    "description": "Message text, used by `button`. Supports `{name}` and spintax."
                                  },
                                  "image": {
                                    "type": "string",
                                    "description": "Public image URL shown with the message, used by `button`."
                                  },
                                  "buttons": {
                                    "description": "Up to 3 link buttons, used by `button`. Send `[]` when `type` is `element`.",
                                    "type": "array",
                                    "items": {
                                      "type": "object",
                                      "properties": {
                                        "type": {
                                          "type": "string",
                                          "enum": [
                                            "web_url"
                                          ],
                                          "description": "Always `web_url`."
                                        },
                                        "title": {
                                          "type": "string",
                                          "description": "Button label."
                                        },
                                        "url": {
                                          "type": "string",
                                          "description": "The link opened when the button is tapped."
                                        }
                                      },
                                      "required": [
                                        "title",
                                        "url"
                                      ]
                                    }
                                  },
                                  "elements": {
                                    "description": "1 to 10 carousel cards, required when `type` is `element`.",
                                    "type": "array",
                                    "items": {
                                      "type": "object",
                                      "properties": {
                                        "title": {
                                          "type": "string",
                                          "description": "Card title, cut to 80 characters. Supports `{name}` and spintax."
                                        },
                                        "subtitle": {
                                          "type": "string",
                                          "description": "Text under the title, cut to 80 characters. Supports `{name}` and spintax."
                                        },
                                        "image": {
                                          "type": "string",
                                          "description": "Public URL of the card image."
                                        },
                                        "url": {
                                          "type": "string",
                                          "description": "Link opened when the card itself is tapped."
                                        },
                                        "buttons": {
                                          "description": "Up to 3 link buttons on the card. Can be `[]`.",
                                          "type": "array",
                                          "items": {
                                            "type": "object",
                                            "properties": {
                                              "type": {
                                                "type": "string",
                                                "enum": [
                                                  "web_url"
                                                ],
                                                "description": "Always `web_url`."
                                              },
                                              "title": {
                                                "type": "string",
                                                "description": "Button label."
                                              },
                                              "url": {
                                                "type": "string",
                                                "description": "The link opened when the button is tapped."
                                              }
                                            },
                                            "required": [
                                              "type",
                                              "title",
                                              "url"
                                            ]
                                          }
                                        }
                                      },
                                      "required": [
                                        "title",
                                        "buttons"
                                      ]
                                    }
                                  },
                                  "isTrackLink": {
                                    "type": "boolean",
                                    "description": "Instagram and Facebook only. With `true`, the links in `buttons` and `elements` are sent as `rplz.link` short links, so their clicks show up in the link report. `true` when left..."
                                  },
                                  "followUp": {
                                    "type": "object",
                                    "description": "A reminder when no link was tapped, Instagram and Facebook only. When left out, no reminder is sent.",
                                    "properties": {
                                      "isActive": {
                                        "type": "boolean",
                                        "description": "Sends one reminder when the person has not tapped any link of this message after `delay`. Needs `isTrackLink`, and a first message with a button when the opening is a DM to a co..."
                                      },
                                      "delay": {
                                        "type": "number",
                                        "enum": [
                                          600,
                                          1800,
                                          3600,
                                          10800,
                                          21600,
                                          43200,
                                          82800
                                        ],
                                        "description": "Seconds to wait before the reminder: `600`, `1800`, `3600`, `10800`, `21600`, `43200` or `82800`, within the 24 hours Meta allows after the last message of the person."
                                      },
                                      "text": {
                                        "type": "string",
                                        "maxLength": 640,
                                        "description": "The reminder, sent with the same links again. Supports `{name}` and spintax."
                                      }
                                    },
                                    "required": [
                                      "isActive",
                                      "delay",
                                      "text"
                                    ]
                                  }
                                },
                                "required": [
                                  "text",
                                  "buttons"
                                ]
                              },
                              "input": {
                                "type": "object",
                                "description": "Asks for an email or phone number before the Follow-up Message, Instagram and Facebook only. Not asked when left out.",
                                "properties": {
                                  "isActive": {
                                    "type": "boolean",
                                    "description": "Asks for an email or phone number after the person taps a button, before the Follow-up Message. A valid answer is saved to the contact, then the links are sent. After 3 invalid ..."
                                  },
                                  "type": {
                                    "type": "string",
                                    "enum": [
                                      "email",
                                      "phone"
                                    ],
                                    "description": "`email` or `phone`. On Facebook the question comes with a button that fills in the email or phone number from the profile of the person, when the profile has one. Instagram does..."
                                  },
                                  "text": {
                                    "type": "string",
                                    "maxLength": 640,
                                    "description": "The question. Supports `{name}` and spintax. Nothing is asked while it is empty."
                                  },
                                  "retryText": {
                                    "type": "string",
                                    "maxLength": 640,
                                    "description": "Sent when the answer is not a valid email or phone number. Supports `{name}` and spintax. `text` is sent again when it is empty."
                                  },
                                  "tag": {
                                    "type": "string",
                                    "maxLength": 30,
                                    "description": "Tag added to the contact after a valid answer, to find the contacts of this automation. No tag when left out or empty."
                                  }
                                },
                                "required": [
                                  "isActive",
                                  "type",
                                  "text",
                                  "retryText"
                                ]
                              }
                            },
                            "required": [
                              "postback",
                              "additional",
                              "webUrl"
                            ]
                          }
                        },
                        "required": [
                          "keyword"
                        ]
                      }
                    }
                  },
                  "required": [
                    "isExactMatch",
                    "values"
                  ]
                },
                "condition": {
                  "type": "object",
                  "description": "DM only story replies with one of these keywords. Ignored when `type` is `keyword`.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the condition on. With `false`, every comment that passes `exception` gets a reply."
                    },
                    "isExactMatch": {
                      "type": "boolean",
                      "description": "`false`: the text must contain a keyword. `true`: it must equal one."
                    },
                    "keywords": {
                      "description": "Keywords the text needs to get an answer.",
                      "type": "array",
                      "items": {
                        "type": "string"
                      }
                    }
                  },
                  "required": [
                    "isActive",
                    "isExactMatch",
                    "keywords"
                  ]
                },
                "delay": {
                  "type": "object",
                  "description": "Waits before sending.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the delay on."
                    },
                    "value": {
                      "type": "number",
                      "minimum": 0,
                      "maximum": 3600,
                      "description": "How long to wait, in seconds, up to 3600 (60 minutes). Values are rounded up to the next 10 seconds up to 60, and to the next minute above that. The dashboard offers 10 seconds ..."
                    },
                    "type": {
                      "type": "string",
                      "enum": [
                        "second",
                        "minute"
                      ],
                      "description": "Send `second`. The value is always read as seconds."
                    }
                  },
                  "required": [
                    "isActive",
                    "value",
                    "type"
                  ]
                },
                "limit": {
                  "type": "object",
                  "description": "Answers each person only once in a while: per post for comments, per account for DMs. When left out, the saved setting is kept.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the limit on."
                    },
                    "value": {
                      "type": "number",
                      "enum": [
                        3600,
                        21600,
                        86400,
                        604800,
                        2592000
                      ],
                      "description": "The period, in seconds, in which the same person is answered at most `count` times: 1 hour, 6 hours, 24 hours, 7 days, or 30 days. It starts at their first answer."
                    },
                    "count": {
                      "type": "number",
                      "minimum": 1,
                      "maximum": 100,
                      "description": "How many times the same person is answered within `value`, 1 to 100. Default 1. With 3, their 4th comment or message in the period is skipped."
                    }
                  },
                  "required": [
                    "isActive",
                    "value"
                  ]
                },
                "knowledgeIds": {
                  "description": "IDs of the knowledge the AI reads when `type` is `ai`, up to 5. When left out, the saved setting is kept.",
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                },
                "react": {
                  "type": "object",
                  "description": "Instagram only. Reacts to every story reply this action handles, together with the answer (after `delay`), also when `limit` skips the answer. When left out, the saved setting i...",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Reacts to the message of the person with `emoji`."
                    },
                    "emoji": {
                      "type": "string",
                      "enum": [
                        "❤️",
                        "🔥",
                        "😍",
                        "😂",
                        "👍",
                        "🙏"
                      ],
                      "description": "The reaction: ❤️, 🔥, 😍, 😂, 👍 or 🙏."
                    }
                  },
                  "required": [
                    "isActive",
                    "emoji"
                  ]
                }
              },
              "required": [
                "isActive",
                "type",
                "text",
                "prompt",
                "opening",
                "keyword",
                "condition",
                "delay"
              ]
            },
            "storyMention": {
              "type": "object",
              "description": "Sends a DM to the people who mention the account in their Instagram Story. When left out, the saved setting is kept.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the module on. With `false`, the other fields are saved but not used. Runs on Instagram only."
                },
                "type": {
                  "type": "string",
                  "enum": [
                    "ai",
                    "text",
                    "opening"
                  ],
                  "description": "What is sent: `text` sends `text`, `ai` lets the AI write it from `prompt`, `opening` sends the button flow in `opening`. A mention has no text, so there is no `keyword` type."
                },
                "text": {
                  "type": "string",
                  "description": "The DM for `text`. Supports `{name}` and spintax. Send `\"\"` for the other types."
                },
                "prompt": {
                  "type": "string",
                  "description": "Instructions for `ai`. The AI only knows the name of the person who mentioned the account. Send `\"\"` for the other types."
                },
                "opening": {
                  "type": "object",
                  "description": "The button flow for `opening`, with the same fields as in the Message module. Send it for every `type`.",
                  "properties": {
                    "postback": {
                      "type": "object",
                      "description": "First Message, sent right after the comment. Its button only asks the person to tap, which lets Repliz send the rest.",
                      "properties": {
                        "isActive": {
                          "type": "boolean",
                          "description": "With `false`, the flow starts at `additional`, or at `webUrl` if that is off too."
                        },
                        "text": {
                          "type": "string",
                          "description": "Message text. Supports `{name}` and spintax."
                        },
                        "image": {
                          "type": "string",
                          "description": "Public image URL shown above the text."
                        },
                        "button": {
                          "type": "object",
                          "description": "The one button of this message.",
                          "properties": {
                            "type": {
                              "type": "string",
                              "enum": [
                                "postback",
                                "web_url"
                              ],
                              "description": "Send `postback`."
                            },
                            "title": {
                              "type": "string",
                              "description": "Button label, for example `Send me the link`."
                            },
                            "payload": {
                              "type": "string",
                              "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                            },
                            "url": {
                              "type": "string",
                              "description": "Not used by `postback` buttons. Send `\"\"`."
                            }
                          },
                          "required": [
                            "type",
                            "title"
                          ]
                        }
                      },
                      "required": [
                        "isActive",
                        "text",
                        "button"
                      ]
                    },
                    "additional": {
                      "type": "object",
                      "description": "Additional Message, sent when the person taps the First Message button. Same fields as `postback`, plus `isPreventBeforeFollow`.",
                      "properties": {
                        "isActive": {
                          "type": "boolean",
                          "description": "With `false`, tapping the First Message button sends `webUrl` straight away."
                        },
                        "isPreventBeforeFollow": {
                          "type": "boolean",
                          "description": "Instagram only. With `true`, the person must follow the account before getting `webUrl`. Until then, tapping the button sends this message again."
                        },
                        "text": {
                          "type": "string",
                          "description": "Message text, for example `Follow us first, then tap the button again`. Supports `{name}` and spintax."
                        },
                        "image": {
                          "type": "string",
                          "description": "Public image URL shown above the text."
                        },
                        "button": {
                          "type": "object",
                          "description": "The one button of this message, with the same fields as `opening.postback.button`.",
                          "properties": {
                            "type": {
                              "type": "string",
                              "enum": [
                                "postback",
                                "web_url"
                              ],
                              "description": "Send `postback`."
                            },
                            "title": {
                              "type": "string",
                              "description": "Button label, for example `Send me the link`."
                            },
                            "payload": {
                              "type": "string",
                              "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                            },
                            "url": {
                              "type": "string",
                              "description": "Not used by `postback` buttons. Send `\"\"`."
                            }
                          },
                          "required": [
                            "type",
                            "title"
                          ]
                        }
                      },
                      "required": [
                        "isActive",
                        "isPreventBeforeFollow",
                        "text",
                        "button"
                      ]
                    },
                    "webUrl": {
                      "type": "object",
                      "description": "Follow-up Message, the last step, with the links you want to give.",
                      "properties": {
                        "type": {
                          "type": "string",
                          "enum": [
                            "button",
                            "element"
                          ],
                          "description": "`button` (default) sends `text`, `image`, and `buttons`. `element` sends a carousel of `elements` instead."
                        },
                        "text": {
                          "type": "string",
                          "description": "Message text, used by `button`. Supports `{name}` and spintax."
                        },
                        "image": {
                          "type": "string",
                          "description": "Public image URL shown with the message, used by `button`."
                        },
                        "buttons": {
                          "description": "Up to 3 link buttons, used by `button`. Send `[]` when `type` is `element`.",
                          "type": "array",
                          "items": {
                            "type": "object",
                            "properties": {
                              "type": {
                                "type": "string",
                                "enum": [
                                  "web_url"
                                ],
                                "description": "Always `web_url`."
                              },
                              "title": {
                                "type": "string",
                                "description": "Button label."
                              },
                              "url": {
                                "type": "string",
                                "description": "The link opened when the button is tapped."
                              }
                            },
                            "required": [
                              "title",
                              "url"
                            ]
                          }
                        },
                        "elements": {
                          "description": "1 to 10 carousel cards, required when `type` is `element`.",
                          "type": "array",
                          "items": {
                            "type": "object",
                            "properties": {
                              "title": {
                                "type": "string",
                                "description": "Card title, cut to 80 characters. Supports `{name}` and spintax."
                              },
                              "subtitle": {
                                "type": "string",
                                "description": "Text under the title, cut to 80 characters. Supports `{name}` and spintax."
                              },
                              "image": {
                                "type": "string",
                                "description": "Public URL of the card image."
                              },
                              "url": {
                                "type": "string",
                                "description": "Link opened when the card itself is tapped."
                              },
                              "buttons": {
                                "description": "Up to 3 link buttons on the card. Can be `[]`.",
                                "type": "array",
                                "items": {
                                  "type": "object",
                                  "properties": {
                                    "type": {
                                      "type": "string",
                                      "enum": [
                                        "web_url"
                                      ],
                                      "description": "Always `web_url`."
                                    },
                                    "title": {
                                      "type": "string",
                                      "description": "Button label."
                                    },
                                    "url": {
                                      "type": "string",
                                      "description": "The link opened when the button is tapped."
                                    }
                                  },
                                  "required": [
                                    "type",
                                    "title",
                                    "url"
                                  ]
                                }
                              }
                            },
                            "required": [
                              "title",
                              "buttons"
                            ]
                          }
                        },
                        "isTrackLink": {
                          "type": "boolean",
                          "description": "Instagram and Facebook only. With `true`, the links in `buttons` and `elements` are sent as `rplz.link` short links, so their clicks show up in the link report. `true` when left..."
                        },
                        "followUp": {
                          "type": "object",
                          "description": "A reminder when no link was tapped, Instagram and Facebook only. When left out, no reminder is sent.",
                          "properties": {
                            "isActive": {
                              "type": "boolean",
                              "description": "Sends one reminder when the person has not tapped any link of this message after `delay`. Needs `isTrackLink`, and a first message with a button when the opening is a DM to a co..."
                            },
                            "delay": {
                              "type": "number",
                              "enum": [
                                600,
                                1800,
                                3600,
                                10800,
                                21600,
                                43200,
                                82800
                              ],
                              "description": "Seconds to wait before the reminder: `600`, `1800`, `3600`, `10800`, `21600`, `43200` or `82800`, within the 24 hours Meta allows after the last message of the person."
                            },
                            "text": {
                              "type": "string",
                              "maxLength": 640,
                              "description": "The reminder, sent with the same links again. Supports `{name}` and spintax."
                            }
                          },
                          "required": [
                            "isActive",
                            "delay",
                            "text"
                          ]
                        }
                      },
                      "required": [
                        "text",
                        "buttons"
                      ]
                    },
                    "input": {
                      "type": "object",
                      "description": "Asks for an email or phone number before the Follow-up Message, Instagram and Facebook only. Not asked when left out.",
                      "properties": {
                        "isActive": {
                          "type": "boolean",
                          "description": "Asks for an email or phone number after the person taps a button, before the Follow-up Message. A valid answer is saved to the contact, then the links are sent. After 3 invalid ..."
                        },
                        "type": {
                          "type": "string",
                          "enum": [
                            "email",
                            "phone"
                          ],
                          "description": "`email` or `phone`. On Facebook the question comes with a button that fills in the email or phone number from the profile of the person, when the profile has one. Instagram does..."
                        },
                        "text": {
                          "type": "string",
                          "maxLength": 640,
                          "description": "The question. Supports `{name}` and spintax. Nothing is asked while it is empty."
                        },
                        "retryText": {
                          "type": "string",
                          "maxLength": 640,
                          "description": "Sent when the answer is not a valid email or phone number. Supports `{name}` and spintax. `text` is sent again when it is empty."
                        },
                        "tag": {
                          "type": "string",
                          "maxLength": 30,
                          "description": "Tag added to the contact after a valid answer, to find the contacts of this automation. No tag when left out or empty."
                        }
                      },
                      "required": [
                        "isActive",
                        "type",
                        "text",
                        "retryText"
                      ]
                    }
                  },
                  "required": [
                    "postback",
                    "additional",
                    "webUrl"
                  ]
                },
                "delay": {
                  "type": "object",
                  "description": "Waits before sending.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the delay on."
                    },
                    "value": {
                      "type": "number",
                      "minimum": 0,
                      "maximum": 3600,
                      "description": "How long to wait, in seconds, up to 3600 (60 minutes). Values are rounded up to the next 10 seconds up to 60, and to the next minute above that. The dashboard offers 10 seconds ..."
                    },
                    "type": {
                      "type": "string",
                      "enum": [
                        "second",
                        "minute"
                      ],
                      "description": "Send `second`. The value is always read as seconds."
                    }
                  },
                  "required": [
                    "isActive",
                    "value",
                    "type"
                  ]
                },
                "limit": {
                  "type": "object",
                  "description": "Answers each person only once in a while: per post for comments, per account for DMs. When left out, the saved setting is kept.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the limit on."
                    },
                    "value": {
                      "type": "number",
                      "enum": [
                        3600,
                        21600,
                        86400,
                        604800,
                        2592000
                      ],
                      "description": "The period, in seconds, in which the same person is answered at most `count` times: 1 hour, 6 hours, 24 hours, 7 days, or 30 days. It starts at their first answer."
                    },
                    "count": {
                      "type": "number",
                      "minimum": 1,
                      "maximum": 100,
                      "description": "How many times the same person is answered within `value`, 1 to 100. Default 1. With 3, their 4th comment or message in the period is skipped."
                    }
                  },
                  "required": [
                    "isActive",
                    "value"
                  ]
                },
                "knowledgeIds": {
                  "description": "IDs of the knowledge the AI reads when `type` is `ai`, up to 5. When left out, the saved setting is kept.",
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                },
                "react": {
                  "type": "object",
                  "description": "Instagram only. Reacts to every story mention this action handles, together with the answer (after `delay`), also when `limit` skips the answer. When left out, the saved setting...",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Reacts to the message of the person with `emoji`."
                    },
                    "emoji": {
                      "type": "string",
                      "enum": [
                        "❤️",
                        "🔥",
                        "😍",
                        "😂",
                        "👍",
                        "🙏"
                      ],
                      "description": "The reaction: ❤️, 🔥, 😍, 😂, 👍 or 🙏."
                    }
                  },
                  "required": [
                    "isActive",
                    "emoji"
                  ]
                }
              },
              "required": [
                "isActive",
                "type",
                "text",
                "prompt",
                "opening",
                "delay"
              ]
            },
            "mention": {
              "type": "object",
              "description": "Threads only. Replies under the posts that mention the account, with the same fields as `reply`. `limit` counts per person for the whole account. When left out, the saved settin...",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the module on. With `false`, the other fields are saved but not used."
                },
                "type": {
                  "type": "string",
                  "enum": [
                    "ai",
                    "text",
                    "keyword"
                  ],
                  "description": "Where the reply comes from: `text` always sends `text`, `keyword` sends the matching item of `keyword.values`, `ai` lets the AI write it from `prompt`."
                },
                "text": {
                  "type": "string",
                  "description": "The reply for `text`. Supports `{name}` for the commenter name and spintax such as `{Hi|Hello}`. Send `\"\"` for the other types."
                },
                "image": {
                  "type": "object",
                  "description": "An image posted with every reply, whatever the `type`. Sent on Facebook, Threads, TikTok, and LinkedIn, and ignored on Instagram and YouTube.",
                  "properties": {
                    "url": {
                      "type": "string",
                      "description": "Public URL of the image. The platform downloads it from here."
                    },
                    "thumbnail": {
                      "type": "string",
                      "description": "Smaller preview shown in Repliz. It is not sent to the platform or the recipient."
                    },
                    "mimetype": {
                      "type": "string",
                      "description": "MIME type of the image, like `image/jpeg` or `image/png`."
                    }
                  },
                  "required": [
                    "url",
                    "mimetype"
                  ]
                },
                "prompt": {
                  "type": "string",
                  "description": "Instructions for `ai`: tone, language, and what the reply should say. Send `\"\"` for the other types."
                },
                "isIncludeContentContext": {
                  "type": "boolean",
                  "description": "Used by `ai`. With `true`, the AI also reads the post title, type, caption, and media, so it can answer questions about the post itself."
                },
                "isIncludeLiveComment": {
                  "type": "boolean",
                  "description": "Instagram only. Also reply to comments on an Instagram Live while it is on air. Off when left out."
                },
                "keyword": {
                  "type": "object",
                  "description": "Keyword replies, used by `keyword`. For the other types, send it with `values: []`.",
                  "properties": {
                    "isExactMatch": {
                      "type": "boolean",
                      "description": "`false`: a keyword matches when the comment contains it. `true`: the whole comment must equal the keyword. Case-insensitive either way."
                    },
                    "values": {
                      "description": "Keyword and reply pairs. They are checked in order and the first match is sent. A comment that matches none gets the item with an empty keyword, or no reply when there is none.",
                      "type": "array",
                      "items": {
                        "type": "object",
                        "properties": {
                          "keyword": {
                            "type": "string",
                            "description": "The word or phrase to match. Leave it empty for the default reply to comments no other keyword matches, wherever it sits in the list. With more than one empty keyword, the first..."
                          },
                          "text": {
                            "type": "string",
                            "description": "The reply for this keyword. Supports `{name}` and spintax."
                          }
                        },
                        "required": [
                          "keyword",
                          "text"
                        ]
                      }
                    }
                  },
                  "required": [
                    "isExactMatch",
                    "values"
                  ]
                },
                "exception": {
                  "type": "object",
                  "description": "Comments that never get a reply. Checked first, for every `type`. Off when left out.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the exception list on."
                    },
                    "isExactMatch": {
                      "type": "boolean",
                      "description": "`false`: skip comments that contain a keyword. `true`: skip only comments equal to a keyword."
                    },
                    "keywords": {
                      "description": "Keywords that block the reply, for example `[\"admin\", \"giveaway\"]`.",
                      "type": "array",
                      "items": {
                        "type": "string"
                      }
                    }
                  },
                  "required": [
                    "isActive",
                    "isExactMatch",
                    "keywords"
                  ]
                },
                "condition": {
                  "type": "object",
                  "description": "Reply only to comments with one of these keywords. Ignored when `type` is `keyword`, because `keyword.values` already decides.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the condition on. With `false`, every comment that passes `exception` gets a reply."
                    },
                    "isExactMatch": {
                      "type": "boolean",
                      "description": "`false`: the text must contain a keyword. `true`: it must equal one."
                    },
                    "keywords": {
                      "description": "Keywords the text needs to get an answer.",
                      "type": "array",
                      "items": {
                        "type": "string"
                      }
                    }
                  },
                  "required": [
                    "isActive",
                    "isExactMatch",
                    "keywords"
                  ]
                },
                "delay": {
                  "type": "object",
                  "description": "Waits before replying, so replies do not arrive the same second as the comment.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the delay on."
                    },
                    "value": {
                      "type": "number",
                      "minimum": 0,
                      "maximum": 3600,
                      "description": "How long to wait, in seconds, up to 3600 (60 minutes). Values are rounded up to the next 10 seconds up to 60, and to the next minute above that. The dashboard offers 10 seconds ..."
                    },
                    "type": {
                      "type": "string",
                      "enum": [
                        "second",
                        "minute"
                      ],
                      "description": "Send `second`. The value is always read as seconds."
                    }
                  },
                  "required": [
                    "isActive",
                    "value",
                    "type"
                  ]
                },
                "limit": {
                  "type": "object",
                  "description": "Answers each person only once in a while: per post for comments, per account for DMs. When left out, the saved setting is kept.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the limit on."
                    },
                    "value": {
                      "type": "number",
                      "enum": [
                        3600,
                        21600,
                        86400,
                        604800,
                        2592000
                      ],
                      "description": "The period, in seconds, in which the same person is answered at most `count` times: 1 hour, 6 hours, 24 hours, 7 days, or 30 days. It starts at their first answer."
                    },
                    "count": {
                      "type": "number",
                      "minimum": 1,
                      "maximum": 100,
                      "description": "How many times the same person is answered within `value`, 1 to 100. Default 1. With 3, their 4th comment or message in the period is skipped."
                    }
                  },
                  "required": [
                    "isActive",
                    "value"
                  ]
                },
                "knowledgeIds": {
                  "description": "IDs of the knowledge the AI reads when `type` is `ai`, up to 5. When left out, the saved setting is kept.",
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                }
              },
              "required": [
                "isActive",
                "type",
                "text",
                "prompt",
                "isIncludeContentContext",
                "keyword",
                "condition",
                "delay"
              ]
            }
          },
          "required": [
            "delete",
            "reply",
            "like",
            "message",
            "chat",
            "story"
          ]
        }
      },
      "required": [
        "name",
        "config"
      ]
    }
  },
  {
    "name": "repliz_get_template_by_templateid",
    "description": "API Get One Template — (GET /public/template/{templateId}) — Retrieve detailed information of a specific automation template. This endpoint is used to get the complete configuration of a template before using or modifying it. Parameters: ...",
    "method": "GET",
    "path": "/public/template/{templateId}",
    "pathParams": [
      "templateId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "templateId": {
          "type": "string",
          "description": "ID of the template, the `templateId` returned by Create Template or the `_id` from Get Template."
        }
      },
      "required": [
        "templateId"
      ]
    }
  },
  {
    "name": "repliz_update_template_by_templateid",
    "description": "API Update Template — (PUT /public/template/{templateId}) — Update an existing automation template. This endpoint is used to modify the configuration or content rules of an existing automation template. Parameters: - templateId (string) ...",
    "method": "PUT",
    "path": "/public/template/{templateId}",
    "pathParams": [
      "templateId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "name",
        "name"
      ],
      [
        "config",
        "config"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "templateId": {
          "type": "string",
          "description": "ID of the template, the `templateId` returned by Create Template or the `_id` from Get Template."
        },
        "name": {
          "type": "string",
          "description": "Name shown in the template list, for example `Giveaway replies`. Search in Get Template matches it."
        },
        "config": {
          "type": "object",
          "description": "The automation modules saved in the template: `delete`, `reply`, `like`, `message`, `chat`, `story`, `storyMention`, and `mention`. Send every module, with `isActive: false` for...",
          "properties": {
            "delete": {
              "type": "object",
              "description": "Deletes matching comments.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the module on. With `false`, the other fields are saved but not used."
                },
                "type": {
                  "type": "string",
                  "enum": [
                    "ai",
                    "keyword"
                  ],
                  "description": "How a comment is picked: `keyword` deletes comments that contain one of `keywords`, `ai` asks the AI whether the comment fits `prompt`."
                },
                "keywords": {
                  "description": "Words or phrases to delete on, used by `keyword`. Case-insensitive, and a comment matches when it contains one anywhere. Send `[]` when `type` is `ai`.",
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                },
                "prompt": {
                  "type": "string",
                  "description": "What the AI should delete, used by `ai`, for example `Delete spam, scam links, and hate speech`. Send `\"\"` when `type` is `keyword`."
                }
              },
              "required": [
                "isActive",
                "type",
                "keywords",
                "prompt"
              ]
            },
            "reply": {
              "type": "object",
              "description": "Replies to comments in public.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the module on. With `false`, the other fields are saved but not used."
                },
                "type": {
                  "type": "string",
                  "enum": [
                    "ai",
                    "text",
                    "keyword"
                  ],
                  "description": "Where the reply comes from: `text` always sends `text`, `keyword` sends the matching item of `keyword.values`, `ai` lets the AI write it from `prompt`."
                },
                "text": {
                  "type": "string",
                  "description": "The reply for `text`. Supports `{name}` for the commenter name and spintax such as `{Hi|Hello}`. Send `\"\"` for the other types."
                },
                "image": {
                  "type": "object",
                  "description": "An image posted with every reply, whatever the `type`. Sent on Facebook, Threads, TikTok, and LinkedIn, and ignored on Instagram and YouTube.",
                  "properties": {
                    "url": {
                      "type": "string",
                      "description": "Public URL of the image. The platform downloads it from here."
                    },
                    "thumbnail": {
                      "type": "string",
                      "description": "Smaller preview shown in Repliz. It is not sent to the platform or the recipient."
                    },
                    "mimetype": {
                      "type": "string",
                      "description": "MIME type of the image, like `image/jpeg` or `image/png`."
                    }
                  },
                  "required": [
                    "url",
                    "mimetype"
                  ]
                },
                "prompt": {
                  "type": "string",
                  "description": "Instructions for `ai`: tone, language, and what the reply should say. Send `\"\"` for the other types."
                },
                "isIncludeContentContext": {
                  "type": "boolean",
                  "description": "Used by `ai`. With `true`, the AI also reads the post title, type, caption, and media, so it can answer questions about the post itself."
                },
                "isIncludeLiveComment": {
                  "type": "boolean",
                  "description": "Instagram only. Also reply to comments on an Instagram Live while it is on air. Off when left out."
                },
                "keyword": {
                  "type": "object",
                  "description": "Keyword replies, used by `keyword`. For the other types, send it with `values: []`.",
                  "properties": {
                    "isExactMatch": {
                      "type": "boolean",
                      "description": "`false`: a keyword matches when the comment contains it. `true`: the whole comment must equal the keyword. Case-insensitive either way."
                    },
                    "values": {
                      "description": "Keyword and reply pairs. They are checked in order and the first match is sent. A comment that matches none gets the item with an empty keyword, or no reply when there is none.",
                      "type": "array",
                      "items": {
                        "type": "object",
                        "properties": {
                          "keyword": {
                            "type": "string",
                            "description": "The word or phrase to match. Leave it empty for the default reply to comments no other keyword matches, wherever it sits in the list. With more than one empty keyword, the first..."
                          },
                          "text": {
                            "type": "string",
                            "description": "The reply for this keyword. Supports `{name}` and spintax."
                          }
                        },
                        "required": [
                          "keyword",
                          "text"
                        ]
                      }
                    }
                  },
                  "required": [
                    "isExactMatch",
                    "values"
                  ]
                },
                "exception": {
                  "type": "object",
                  "description": "Comments that never get a reply. Checked first, for every `type`. Off when left out.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the exception list on."
                    },
                    "isExactMatch": {
                      "type": "boolean",
                      "description": "`false`: skip comments that contain a keyword. `true`: skip only comments equal to a keyword."
                    },
                    "keywords": {
                      "description": "Keywords that block the reply, for example `[\"admin\", \"giveaway\"]`.",
                      "type": "array",
                      "items": {
                        "type": "string"
                      }
                    }
                  },
                  "required": [
                    "isActive",
                    "isExactMatch",
                    "keywords"
                  ]
                },
                "condition": {
                  "type": "object",
                  "description": "Reply only to comments with one of these keywords. Ignored when `type` is `keyword`, because `keyword.values` already decides.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the condition on. With `false`, every comment that passes `exception` gets a reply."
                    },
                    "isExactMatch": {
                      "type": "boolean",
                      "description": "`false`: the text must contain a keyword. `true`: it must equal one."
                    },
                    "keywords": {
                      "description": "Keywords the text needs to get an answer.",
                      "type": "array",
                      "items": {
                        "type": "string"
                      }
                    }
                  },
                  "required": [
                    "isActive",
                    "isExactMatch",
                    "keywords"
                  ]
                },
                "delay": {
                  "type": "object",
                  "description": "Waits before replying, so replies do not arrive the same second as the comment.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the delay on."
                    },
                    "value": {
                      "type": "number",
                      "minimum": 0,
                      "maximum": 3600,
                      "description": "How long to wait, in seconds, up to 3600 (60 minutes). Values are rounded up to the next 10 seconds up to 60, and to the next minute above that. The dashboard offers 10 seconds ..."
                    },
                    "type": {
                      "type": "string",
                      "enum": [
                        "second",
                        "minute"
                      ],
                      "description": "Send `second`. The value is always read as seconds."
                    }
                  },
                  "required": [
                    "isActive",
                    "value",
                    "type"
                  ]
                },
                "limit": {
                  "type": "object",
                  "description": "Answers each person only once in a while: per post for comments, per account for DMs. When left out, the saved setting is kept.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the limit on."
                    },
                    "value": {
                      "type": "number",
                      "enum": [
                        3600,
                        21600,
                        86400,
                        604800,
                        2592000
                      ],
                      "description": "The period, in seconds, in which the same person is answered at most `count` times: 1 hour, 6 hours, 24 hours, 7 days, or 30 days. It starts at their first answer."
                    },
                    "count": {
                      "type": "number",
                      "minimum": 1,
                      "maximum": 100,
                      "description": "How many times the same person is answered within `value`, 1 to 100. Default 1. With 3, their 4th comment or message in the period is skipped."
                    }
                  },
                  "required": [
                    "isActive",
                    "value"
                  ]
                },
                "knowledgeIds": {
                  "description": "IDs of the knowledge the AI reads when `type` is `ai`, up to 5. When left out, the saved setting is kept.",
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                }
              },
              "required": [
                "isActive",
                "type",
                "text",
                "prompt",
                "isIncludeContentContext",
                "keyword",
                "condition",
                "delay"
              ]
            },
            "like": {
              "type": "object",
              "description": "Likes comments.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Likes every new comment from other people."
                }
              },
              "required": [
                "isActive"
              ]
            },
            "message": {
              "type": "object",
              "description": "Sends a DM to the people who comment.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the module on. With `false`, the other fields are saved but not used."
                },
                "type": {
                  "type": "string",
                  "enum": [
                    "ai",
                    "text",
                    "opening",
                    "keyword"
                  ],
                  "description": "What is sent: `text` sends `text`, `ai` lets the AI write it from `prompt`, `keyword` sends the matching item of `keyword.values`, `opening` sends the button flow in `opening`."
                },
                "text": {
                  "type": "string",
                  "description": "The DM for `text`. Supports `{name}` and spintax. Send `\"\"` for the other types."
                },
                "prompt": {
                  "type": "string",
                  "description": "Instructions for `ai`. Send `\"\"` for the other types."
                },
                "isIncludeLiveComment": {
                  "type": "boolean",
                  "description": "Instagram only. Also DM commenters on an Instagram Live, while it is on air. Off when left out."
                },
                "opening": {
                  "type": "object",
                  "description": "The button flow for `opening`: First Message, Additional Message, then Follow-up Message with your links. Send it for every `type`.",
                  "properties": {
                    "postback": {
                      "type": "object",
                      "description": "First Message, sent right after the comment. Its button only asks the person to tap, which lets Repliz send the rest.",
                      "properties": {
                        "isActive": {
                          "type": "boolean",
                          "description": "With `false`, the flow starts at `additional`, or at `webUrl` if that is off too."
                        },
                        "text": {
                          "type": "string",
                          "description": "Message text. Supports `{name}` and spintax."
                        },
                        "image": {
                          "type": "string",
                          "description": "Public image URL shown above the text."
                        },
                        "button": {
                          "type": "object",
                          "description": "The one button of this message.",
                          "properties": {
                            "type": {
                              "type": "string",
                              "enum": [
                                "postback",
                                "web_url"
                              ],
                              "description": "Send `postback`."
                            },
                            "title": {
                              "type": "string",
                              "description": "Button label, for example `Send me the link`."
                            },
                            "payload": {
                              "type": "string",
                              "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                            },
                            "url": {
                              "type": "string",
                              "description": "Not used by `postback` buttons. Send `\"\"`."
                            }
                          },
                          "required": [
                            "type",
                            "title"
                          ]
                        }
                      },
                      "required": [
                        "isActive",
                        "text",
                        "button"
                      ]
                    },
                    "additional": {
                      "type": "object",
                      "description": "Additional Message, sent when the person taps the First Message button. Same fields as `postback`, plus `isPreventBeforeFollow`.",
                      "properties": {
                        "isActive": {
                          "type": "boolean",
                          "description": "With `false`, tapping the First Message button sends `webUrl` straight away."
                        },
                        "isPreventBeforeFollow": {
                          "type": "boolean",
                          "description": "Instagram only. With `true`, the person must follow the account before getting `webUrl`. Until then, tapping the button sends this message again."
                        },
                        "text": {
                          "type": "string",
                          "description": "Message text, for example `Follow us first, then tap the button again`. Supports `{name}` and spintax."
                        },
                        "image": {
                          "type": "string",
                          "description": "Public image URL shown above the text."
                        },
                        "button": {
                          "type": "object",
                          "description": "The one button of this message, with the same fields as `opening.postback.button`.",
                          "properties": {
                            "type": {
                              "type": "string",
                              "enum": [
                                "postback",
                                "web_url"
                              ],
                              "description": "Send `postback`."
                            },
                            "title": {
                              "type": "string",
                              "description": "Button label, for example `Send me the link`."
                            },
                            "payload": {
                              "type": "string",
                              "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                            },
                            "url": {
                              "type": "string",
                              "description": "Not used by `postback` buttons. Send `\"\"`."
                            }
                          },
                          "required": [
                            "type",
                            "title"
                          ]
                        }
                      },
                      "required": [
                        "isActive",
                        "isPreventBeforeFollow",
                        "text",
                        "button"
                      ]
                    },
                    "webUrl": {
                      "type": "object",
                      "description": "Follow-up Message, the last step, with the links you want to give.",
                      "properties": {
                        "type": {
                          "type": "string",
                          "enum": [
                            "button",
                            "element"
                          ],
                          "description": "`button` (default) sends `text`, `image`, and `buttons`. `element` sends a carousel of `elements` instead."
                        },
                        "text": {
                          "type": "string",
                          "description": "Message text, used by `button`. Supports `{name}` and spintax."
                        },
                        "image": {
                          "type": "string",
                          "description": "Public image URL shown with the message, used by `button`."
                        },
                        "buttons": {
                          "description": "Up to 3 link buttons, used by `button`. Send `[]` when `type` is `element`.",
                          "type": "array",
                          "items": {
                            "type": "object",
                            "properties": {
                              "type": {
                                "type": "string",
                                "enum": [
                                  "web_url"
                                ],
                                "description": "Always `web_url`."
                              },
                              "title": {
                                "type": "string",
                                "description": "Button label."
                              },
                              "url": {
                                "type": "string",
                                "description": "The link opened when the button is tapped."
                              }
                            },
                            "required": [
                              "title",
                              "url"
                            ]
                          }
                        },
                        "elements": {
                          "description": "1 to 10 carousel cards, required when `type` is `element`.",
                          "type": "array",
                          "items": {
                            "type": "object",
                            "properties": {
                              "title": {
                                "type": "string",
                                "description": "Card title, cut to 80 characters. Supports `{name}` and spintax."
                              },
                              "subtitle": {
                                "type": "string",
                                "description": "Text under the title, cut to 80 characters. Supports `{name}` and spintax."
                              },
                              "image": {
                                "type": "string",
                                "description": "Public URL of the card image."
                              },
                              "url": {
                                "type": "string",
                                "description": "Link opened when the card itself is tapped."
                              },
                              "buttons": {
                                "description": "Up to 3 link buttons on the card. Can be `[]`.",
                                "type": "array",
                                "items": {
                                  "type": "object",
                                  "properties": {
                                    "type": {
                                      "type": "string",
                                      "enum": [
                                        "web_url"
                                      ],
                                      "description": "Always `web_url`."
                                    },
                                    "title": {
                                      "type": "string",
                                      "description": "Button label."
                                    },
                                    "url": {
                                      "type": "string",
                                      "description": "The link opened when the button is tapped."
                                    }
                                  },
                                  "required": [
                                    "type",
                                    "title",
                                    "url"
                                  ]
                                }
                              }
                            },
                            "required": [
                              "title",
                              "buttons"
                            ]
                          }
                        },
                        "isTrackLink": {
                          "type": "boolean",
                          "description": "Instagram and Facebook only. With `true`, the links in `buttons` and `elements` are sent as `rplz.link` short links, so their clicks show up in the link report. `true` when left..."
                        },
                        "followUp": {
                          "type": "object",
                          "description": "A reminder when no link was tapped, Instagram and Facebook only. When left out, no reminder is sent.",
                          "properties": {
                            "isActive": {
                              "type": "boolean",
                              "description": "Sends one reminder when the person has not tapped any link of this message after `delay`. Needs `isTrackLink`, and a first message with a button when the opening is a DM to a co..."
                            },
                            "delay": {
                              "type": "number",
                              "enum": [
                                600,
                                1800,
                                3600,
                                10800,
                                21600,
                                43200,
                                82800
                              ],
                              "description": "Seconds to wait before the reminder: `600`, `1800`, `3600`, `10800`, `21600`, `43200` or `82800`, within the 24 hours Meta allows after the last message of the person."
                            },
                            "text": {
                              "type": "string",
                              "maxLength": 640,
                              "description": "The reminder, sent with the same links again. Supports `{name}` and spintax."
                            }
                          },
                          "required": [
                            "isActive",
                            "delay",
                            "text"
                          ]
                        }
                      },
                      "required": [
                        "text",
                        "buttons"
                      ]
                    },
                    "input": {
                      "type": "object",
                      "description": "Asks for an email or phone number before the Follow-up Message, Instagram and Facebook only. Not asked when left out.",
                      "properties": {
                        "isActive": {
                          "type": "boolean",
                          "description": "Asks for an email or phone number after the person taps a button, before the Follow-up Message. A valid answer is saved to the contact, then the links are sent. After 3 invalid ..."
                        },
                        "type": {
                          "type": "string",
                          "enum": [
                            "email",
                            "phone"
                          ],
                          "description": "`email` or `phone`. On Facebook the question comes with a button that fills in the email or phone number from the profile of the person, when the profile has one. Instagram does..."
                        },
                        "text": {
                          "type": "string",
                          "maxLength": 640,
                          "description": "The question. Supports `{name}` and spintax. Nothing is asked while it is empty."
                        },
                        "retryText": {
                          "type": "string",
                          "maxLength": 640,
                          "description": "Sent when the answer is not a valid email or phone number. Supports `{name}` and spintax. `text` is sent again when it is empty."
                        },
                        "tag": {
                          "type": "string",
                          "maxLength": 30,
                          "description": "Tag added to the contact after a valid answer, to find the contacts of this automation. No tag when left out or empty."
                        }
                      },
                      "required": [
                        "isActive",
                        "type",
                        "text",
                        "retryText"
                      ]
                    }
                  },
                  "required": [
                    "postback",
                    "additional",
                    "webUrl"
                  ]
                },
                "keyword": {
                  "type": "object",
                  "description": "Keyword DMs, used by `keyword`. For the other types, send it with `values: []`.",
                  "properties": {
                    "isExactMatch": {
                      "type": "boolean",
                      "description": "`false`: a keyword matches when the text contains it. `true`: the whole text must equal the keyword. Case-insensitive either way."
                    },
                    "values": {
                      "description": "Keyword and answer pairs. They are checked in order and the first match is sent.",
                      "type": "array",
                      "items": {
                        "type": "object",
                        "properties": {
                          "id": {
                            "type": "string",
                            "description": "Identifies an opening keyword in its button payloads. Send it back unchanged so buttons already sent keep working; a missing, non-UUID or duplicate id is replaced with a new one..."
                          },
                          "keyword": {
                            "type": "string",
                            "description": "The word or phrase to match. Leave it empty for a fallback that answers every message no other keyword matches, wherever it sits in the list. With more than one empty keyword, t..."
                          },
                          "type": {
                            "type": "string",
                            "enum": [
                              "text",
                              "opening"
                            ],
                            "description": "text: reply with text, opening: reply with an opening message with buttons (Instagram and Facebook only). Text when left out"
                          },
                          "text": {
                            "type": "string",
                            "description": "Reply for this keyword, required unless type is 'opening'"
                          },
                          "opening": {
                            "type": "object",
                            "description": "Opening message for this keyword, for type 'opening'",
                            "properties": {
                              "postback": {
                                "type": "object",
                                "description": "First Message, sent right after the comment. Its button only asks the person to tap, which lets Repliz send the rest.",
                                "properties": {
                                  "isActive": {
                                    "type": "boolean",
                                    "description": "With `false`, the flow starts at `additional`, or at `webUrl` if that is off too."
                                  },
                                  "text": {
                                    "type": "string",
                                    "description": "Message text. Supports `{name}` and spintax."
                                  },
                                  "image": {
                                    "type": "string",
                                    "description": "Public image URL shown above the text."
                                  },
                                  "button": {
                                    "type": "object",
                                    "description": "The one button of this message.",
                                    "properties": {
                                      "type": {
                                        "type": "string",
                                        "enum": [
                                          "postback",
                                          "web_url"
                                        ],
                                        "description": "Send `postback`."
                                      },
                                      "title": {
                                        "type": "string",
                                        "description": "Button label, for example `Send me the link`."
                                      },
                                      "payload": {
                                        "type": "string",
                                        "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                                      },
                                      "url": {
                                        "type": "string",
                                        "description": "Not used by `postback` buttons. Send `\"\"`."
                                      }
                                    },
                                    "required": [
                                      "type",
                                      "title"
                                    ]
                                  }
                                },
                                "required": [
                                  "isActive",
                                  "text",
                                  "button"
                                ]
                              },
                              "additional": {
                                "type": "object",
                                "description": "Additional Message, sent when the person taps the First Message button. Same fields as `postback`, plus `isPreventBeforeFollow`.",
                                "properties": {
                                  "isActive": {
                                    "type": "boolean",
                                    "description": "With `false`, tapping the First Message button sends `webUrl` straight away."
                                  },
                                  "isPreventBeforeFollow": {
                                    "type": "boolean",
                                    "description": "Instagram only. With `true`, the person must follow the account before getting `webUrl`. Until then, tapping the button sends this message again."
                                  },
                                  "text": {
                                    "type": "string",
                                    "description": "Message text, for example `Follow us first, then tap the button again`. Supports `{name}` and spintax."
                                  },
                                  "image": {
                                    "type": "string",
                                    "description": "Public image URL shown above the text."
                                  },
                                  "button": {
                                    "type": "object",
                                    "description": "The one button of this message, with the same fields as `opening.postback.button`.",
                                    "properties": {
                                      "type": {
                                        "type": "string",
                                        "enum": [
                                          "postback",
                                          "web_url"
                                        ],
                                        "description": "Send `postback`."
                                      },
                                      "title": {
                                        "type": "string",
                                        "description": "Button label, for example `Send me the link`."
                                      },
                                      "payload": {
                                        "type": "string",
                                        "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                                      },
                                      "url": {
                                        "type": "string",
                                        "description": "Not used by `postback` buttons. Send `\"\"`."
                                      }
                                    },
                                    "required": [
                                      "type",
                                      "title"
                                    ]
                                  }
                                },
                                "required": [
                                  "isActive",
                                  "isPreventBeforeFollow",
                                  "text",
                                  "button"
                                ]
                              },
                              "webUrl": {
                                "type": "object",
                                "description": "Follow-up Message, the last step, with the links you want to give.",
                                "properties": {
                                  "type": {
                                    "type": "string",
                                    "enum": [
                                      "button",
                                      "element"
                                    ],
                                    "description": "`button` (default) sends `text`, `image`, and `buttons`. `element` sends a carousel of `elements` instead."
                                  },
                                  "text": {
                                    "type": "string",
                                    "description": "Message text, used by `button`. Supports `{name}` and spintax."
                                  },
                                  "image": {
                                    "type": "string",
                                    "description": "Public image URL shown with the message, used by `button`."
                                  },
                                  "buttons": {
                                    "description": "Up to 3 link buttons, used by `button`. Send `[]` when `type` is `element`.",
                                    "type": "array",
                                    "items": {
                                      "type": "object",
                                      "properties": {
                                        "type": {
                                          "type": "string",
                                          "enum": [
                                            "web_url"
                                          ],
                                          "description": "Always `web_url`."
                                        },
                                        "title": {
                                          "type": "string",
                                          "description": "Button label."
                                        },
                                        "url": {
                                          "type": "string",
                                          "description": "The link opened when the button is tapped."
                                        }
                                      },
                                      "required": [
                                        "title",
                                        "url"
                                      ]
                                    }
                                  },
                                  "elements": {
                                    "description": "1 to 10 carousel cards, required when `type` is `element`.",
                                    "type": "array",
                                    "items": {
                                      "type": "object",
                                      "properties": {
                                        "title": {
                                          "type": "string",
                                          "description": "Card title, cut to 80 characters. Supports `{name}` and spintax."
                                        },
                                        "subtitle": {
                                          "type": "string",
                                          "description": "Text under the title, cut to 80 characters. Supports `{name}` and spintax."
                                        },
                                        "image": {
                                          "type": "string",
                                          "description": "Public URL of the card image."
                                        },
                                        "url": {
                                          "type": "string",
                                          "description": "Link opened when the card itself is tapped."
                                        },
                                        "buttons": {
                                          "description": "Up to 3 link buttons on the card. Can be `[]`.",
                                          "type": "array",
                                          "items": {
                                            "type": "object",
                                            "properties": {
                                              "type": {
                                                "type": "string",
                                                "enum": [
                                                  "web_url"
                                                ],
                                                "description": "Always `web_url`."
                                              },
                                              "title": {
                                                "type": "string",
                                                "description": "Button label."
                                              },
                                              "url": {
                                                "type": "string",
                                                "description": "The link opened when the button is tapped."
                                              }
                                            },
                                            "required": [
                                              "type",
                                              "title",
                                              "url"
                                            ]
                                          }
                                        }
                                      },
                                      "required": [
                                        "title",
                                        "buttons"
                                      ]
                                    }
                                  },
                                  "isTrackLink": {
                                    "type": "boolean",
                                    "description": "Instagram and Facebook only. With `true`, the links in `buttons` and `elements` are sent as `rplz.link` short links, so their clicks show up in the link report. `true` when left..."
                                  },
                                  "followUp": {
                                    "type": "object",
                                    "description": "A reminder when no link was tapped, Instagram and Facebook only. When left out, no reminder is sent.",
                                    "properties": {
                                      "isActive": {
                                        "type": "boolean",
                                        "description": "Sends one reminder when the person has not tapped any link of this message after `delay`. Needs `isTrackLink`, and a first message with a button when the opening is a DM to a co..."
                                      },
                                      "delay": {
                                        "type": "number",
                                        "enum": [
                                          600,
                                          1800,
                                          3600,
                                          10800,
                                          21600,
                                          43200,
                                          82800
                                        ],
                                        "description": "Seconds to wait before the reminder: `600`, `1800`, `3600`, `10800`, `21600`, `43200` or `82800`, within the 24 hours Meta allows after the last message of the person."
                                      },
                                      "text": {
                                        "type": "string",
                                        "maxLength": 640,
                                        "description": "The reminder, sent with the same links again. Supports `{name}` and spintax."
                                      }
                                    },
                                    "required": [
                                      "isActive",
                                      "delay",
                                      "text"
                                    ]
                                  }
                                },
                                "required": [
                                  "text",
                                  "buttons"
                                ]
                              },
                              "input": {
                                "type": "object",
                                "description": "Asks for an email or phone number before the Follow-up Message, Instagram and Facebook only. Not asked when left out.",
                                "properties": {
                                  "isActive": {
                                    "type": "boolean",
                                    "description": "Asks for an email or phone number after the person taps a button, before the Follow-up Message. A valid answer is saved to the contact, then the links are sent. After 3 invalid ..."
                                  },
                                  "type": {
                                    "type": "string",
                                    "enum": [
                                      "email",
                                      "phone"
                                    ],
                                    "description": "`email` or `phone`. On Facebook the question comes with a button that fills in the email or phone number from the profile of the person, when the profile has one. Instagram does..."
                                  },
                                  "text": {
                                    "type": "string",
                                    "maxLength": 640,
                                    "description": "The question. Supports `{name}` and spintax. Nothing is asked while it is empty."
                                  },
                                  "retryText": {
                                    "type": "string",
                                    "maxLength": 640,
                                    "description": "Sent when the answer is not a valid email or phone number. Supports `{name}` and spintax. `text` is sent again when it is empty."
                                  },
                                  "tag": {
                                    "type": "string",
                                    "maxLength": 30,
                                    "description": "Tag added to the contact after a valid answer, to find the contacts of this automation. No tag when left out or empty."
                                  }
                                },
                                "required": [
                                  "isActive",
                                  "type",
                                  "text",
                                  "retryText"
                                ]
                              }
                            },
                            "required": [
                              "postback",
                              "additional",
                              "webUrl"
                            ]
                          }
                        },
                        "required": [
                          "keyword"
                        ]
                      }
                    }
                  },
                  "required": [
                    "isExactMatch",
                    "values"
                  ]
                },
                "condition": {
                  "type": "object",
                  "description": "DM only comments with one of these keywords. Ignored when `type` is `keyword`.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the condition on. With `false`, every comment that passes `exception` gets a reply."
                    },
                    "isExactMatch": {
                      "type": "boolean",
                      "description": "`false`: the text must contain a keyword. `true`: it must equal one."
                    },
                    "keywords": {
                      "description": "Keywords the text needs to get an answer.",
                      "type": "array",
                      "items": {
                        "type": "string"
                      }
                    }
                  },
                  "required": [
                    "isActive",
                    "isExactMatch",
                    "keywords"
                  ]
                },
                "delay": {
                  "type": "object",
                  "description": "Waits before sending. Keep it short for Instagram Live comments.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the delay on."
                    },
                    "value": {
                      "type": "number",
                      "minimum": 0,
                      "maximum": 3600,
                      "description": "How long to wait, in seconds, up to 3600 (60 minutes). Values are rounded up to the next 10 seconds up to 60, and to the next minute above that. The dashboard offers 10 seconds ..."
                    },
                    "type": {
                      "type": "string",
                      "enum": [
                        "second",
                        "minute"
                      ],
                      "description": "Send `second`. The value is always read as seconds."
                    }
                  },
                  "required": [
                    "isActive",
                    "value",
                    "type"
                  ]
                },
                "limit": {
                  "type": "object",
                  "description": "Answers each person only once in a while: per post for comments, per account for DMs. When left out, the saved setting is kept.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the limit on."
                    },
                    "value": {
                      "type": "number",
                      "enum": [
                        3600,
                        21600,
                        86400,
                        604800,
                        2592000
                      ],
                      "description": "The period, in seconds, in which the same person is answered at most `count` times: 1 hour, 6 hours, 24 hours, 7 days, or 30 days. It starts at their first answer."
                    },
                    "count": {
                      "type": "number",
                      "minimum": 1,
                      "maximum": 100,
                      "description": "How many times the same person is answered within `value`, 1 to 100. Default 1. With 3, their 4th comment or message in the period is skipped."
                    }
                  },
                  "required": [
                    "isActive",
                    "value"
                  ]
                },
                "knowledgeIds": {
                  "description": "IDs of the knowledge the AI reads when `type` is `ai`, up to 5. When left out, the saved setting is kept.",
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                }
              },
              "required": [
                "isActive",
                "type",
                "text",
                "prompt",
                "opening",
                "keyword",
                "condition",
                "delay"
              ]
            },
            "chat": {
              "type": "object",
              "description": "Answers direct messages sent to the account.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the module on. With `false`, the other fields are saved but not used."
                },
                "type": {
                  "type": "string",
                  "enum": [
                    "ai",
                    "text",
                    "keyword"
                  ],
                  "description": "What is sent: `text` sends `text`, `ai` lets the AI write it from `prompt`, `keyword` sends the matching item of `keyword.values`."
                },
                "text": {
                  "type": "string",
                  "description": "The answer for `text`. Supports `{name}` and spintax. Send `\"\"` for the other types."
                },
                "prompt": {
                  "type": "string",
                  "description": "Instructions for `ai`, for example what the business sells and how to answer. Send `\"\"` for the other types."
                },
                "keyword": {
                  "type": "object",
                  "description": "Keyword answers, used by `keyword`, including the empty fallback keyword. On Facebook and Instagram, an item can answer with buttons.",
                  "properties": {
                    "isExactMatch": {
                      "type": "boolean",
                      "description": "`false`: a keyword matches when the text contains it. `true`: the whole text must equal the keyword. Case-insensitive either way."
                    },
                    "values": {
                      "description": "Keyword and answer pairs. They are checked in order and the first match is sent.",
                      "type": "array",
                      "items": {
                        "type": "object",
                        "properties": {
                          "id": {
                            "type": "string",
                            "description": "Identifies an opening keyword in its button payloads. Send it back unchanged so buttons already sent keep working; a missing, non-UUID or duplicate id is replaced with a new one..."
                          },
                          "keyword": {
                            "type": "string",
                            "description": "The word or phrase to match. Leave it empty for a fallback that answers every message no other keyword matches, wherever it sits in the list. With more than one empty keyword, t..."
                          },
                          "type": {
                            "type": "string",
                            "enum": [
                              "text",
                              "opening"
                            ],
                            "description": "text: reply with text, opening: reply with an opening message with buttons (Instagram and Facebook only). Text when left out"
                          },
                          "text": {
                            "type": "string",
                            "description": "Reply for this keyword, required unless type is 'opening'"
                          },
                          "opening": {
                            "type": "object",
                            "description": "Opening message for this keyword, for type 'opening'",
                            "properties": {
                              "postback": {
                                "type": "object",
                                "description": "First Message, sent right after the comment. Its button only asks the person to tap, which lets Repliz send the rest.",
                                "properties": {
                                  "isActive": {
                                    "type": "boolean",
                                    "description": "With `false`, the flow starts at `additional`, or at `webUrl` if that is off too."
                                  },
                                  "text": {
                                    "type": "string",
                                    "description": "Message text. Supports `{name}` and spintax."
                                  },
                                  "image": {
                                    "type": "string",
                                    "description": "Public image URL shown above the text."
                                  },
                                  "button": {
                                    "type": "object",
                                    "description": "The one button of this message.",
                                    "properties": {
                                      "type": {
                                        "type": "string",
                                        "enum": [
                                          "postback",
                                          "web_url"
                                        ],
                                        "description": "Send `postback`."
                                      },
                                      "title": {
                                        "type": "string",
                                        "description": "Button label, for example `Send me the link`."
                                      },
                                      "payload": {
                                        "type": "string",
                                        "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                                      },
                                      "url": {
                                        "type": "string",
                                        "description": "Not used by `postback` buttons. Send `\"\"`."
                                      }
                                    },
                                    "required": [
                                      "type",
                                      "title"
                                    ]
                                  }
                                },
                                "required": [
                                  "isActive",
                                  "text",
                                  "button"
                                ]
                              },
                              "additional": {
                                "type": "object",
                                "description": "Additional Message, sent when the person taps the First Message button. Same fields as `postback`, plus `isPreventBeforeFollow`.",
                                "properties": {
                                  "isActive": {
                                    "type": "boolean",
                                    "description": "With `false`, tapping the First Message button sends `webUrl` straight away."
                                  },
                                  "isPreventBeforeFollow": {
                                    "type": "boolean",
                                    "description": "Instagram only. With `true`, the person must follow the account before getting `webUrl`. Until then, tapping the button sends this message again."
                                  },
                                  "text": {
                                    "type": "string",
                                    "description": "Message text, for example `Follow us first, then tap the button again`. Supports `{name}` and spintax."
                                  },
                                  "image": {
                                    "type": "string",
                                    "description": "Public image URL shown above the text."
                                  },
                                  "button": {
                                    "type": "object",
                                    "description": "The one button of this message, with the same fields as `opening.postback.button`.",
                                    "properties": {
                                      "type": {
                                        "type": "string",
                                        "enum": [
                                          "postback",
                                          "web_url"
                                        ],
                                        "description": "Send `postback`."
                                      },
                                      "title": {
                                        "type": "string",
                                        "description": "Button label, for example `Send me the link`."
                                      },
                                      "payload": {
                                        "type": "string",
                                        "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                                      },
                                      "url": {
                                        "type": "string",
                                        "description": "Not used by `postback` buttons. Send `\"\"`."
                                      }
                                    },
                                    "required": [
                                      "type",
                                      "title"
                                    ]
                                  }
                                },
                                "required": [
                                  "isActive",
                                  "isPreventBeforeFollow",
                                  "text",
                                  "button"
                                ]
                              },
                              "webUrl": {
                                "type": "object",
                                "description": "Follow-up Message, the last step, with the links you want to give.",
                                "properties": {
                                  "type": {
                                    "type": "string",
                                    "enum": [
                                      "button",
                                      "element"
                                    ],
                                    "description": "`button` (default) sends `text`, `image`, and `buttons`. `element` sends a carousel of `elements` instead."
                                  },
                                  "text": {
                                    "type": "string",
                                    "description": "Message text, used by `button`. Supports `{name}` and spintax."
                                  },
                                  "image": {
                                    "type": "string",
                                    "description": "Public image URL shown with the message, used by `button`."
                                  },
                                  "buttons": {
                                    "description": "Up to 3 link buttons, used by `button`. Send `[]` when `type` is `element`.",
                                    "type": "array",
                                    "items": {
                                      "type": "object",
                                      "properties": {
                                        "type": {
                                          "type": "string",
                                          "enum": [
                                            "web_url"
                                          ],
                                          "description": "Always `web_url`."
                                        },
                                        "title": {
                                          "type": "string",
                                          "description": "Button label."
                                        },
                                        "url": {
                                          "type": "string",
                                          "description": "The link opened when the button is tapped."
                                        }
                                      },
                                      "required": [
                                        "title",
                                        "url"
                                      ]
                                    }
                                  },
                                  "elements": {
                                    "description": "1 to 10 carousel cards, required when `type` is `element`.",
                                    "type": "array",
                                    "items": {
                                      "type": "object",
                                      "properties": {
                                        "title": {
                                          "type": "string",
                                          "description": "Card title, cut to 80 characters. Supports `{name}` and spintax."
                                        },
                                        "subtitle": {
                                          "type": "string",
                                          "description": "Text under the title, cut to 80 characters. Supports `{name}` and spintax."
                                        },
                                        "image": {
                                          "type": "string",
                                          "description": "Public URL of the card image."
                                        },
                                        "url": {
                                          "type": "string",
                                          "description": "Link opened when the card itself is tapped."
                                        },
                                        "buttons": {
                                          "description": "Up to 3 link buttons on the card. Can be `[]`.",
                                          "type": "array",
                                          "items": {
                                            "type": "object",
                                            "properties": {
                                              "type": {
                                                "type": "string",
                                                "enum": [
                                                  "web_url"
                                                ],
                                                "description": "Always `web_url`."
                                              },
                                              "title": {
                                                "type": "string",
                                                "description": "Button label."
                                              },
                                              "url": {
                                                "type": "string",
                                                "description": "The link opened when the button is tapped."
                                              }
                                            },
                                            "required": [
                                              "type",
                                              "title",
                                              "url"
                                            ]
                                          }
                                        }
                                      },
                                      "required": [
                                        "title",
                                        "buttons"
                                      ]
                                    }
                                  },
                                  "isTrackLink": {
                                    "type": "boolean",
                                    "description": "Instagram and Facebook only. With `true`, the links in `buttons` and `elements` are sent as `rplz.link` short links, so their clicks show up in the link report. `true` when left..."
                                  },
                                  "followUp": {
                                    "type": "object",
                                    "description": "A reminder when no link was tapped, Instagram and Facebook only. When left out, no reminder is sent.",
                                    "properties": {
                                      "isActive": {
                                        "type": "boolean",
                                        "description": "Sends one reminder when the person has not tapped any link of this message after `delay`. Needs `isTrackLink`, and a first message with a button when the opening is a DM to a co..."
                                      },
                                      "delay": {
                                        "type": "number",
                                        "enum": [
                                          600,
                                          1800,
                                          3600,
                                          10800,
                                          21600,
                                          43200,
                                          82800
                                        ],
                                        "description": "Seconds to wait before the reminder: `600`, `1800`, `3600`, `10800`, `21600`, `43200` or `82800`, within the 24 hours Meta allows after the last message of the person."
                                      },
                                      "text": {
                                        "type": "string",
                                        "maxLength": 640,
                                        "description": "The reminder, sent with the same links again. Supports `{name}` and spintax."
                                      }
                                    },
                                    "required": [
                                      "isActive",
                                      "delay",
                                      "text"
                                    ]
                                  }
                                },
                                "required": [
                                  "text",
                                  "buttons"
                                ]
                              },
                              "input": {
                                "type": "object",
                                "description": "Asks for an email or phone number before the Follow-up Message, Instagram and Facebook only. Not asked when left out.",
                                "properties": {
                                  "isActive": {
                                    "type": "boolean",
                                    "description": "Asks for an email or phone number after the person taps a button, before the Follow-up Message. A valid answer is saved to the contact, then the links are sent. After 3 invalid ..."
                                  },
                                  "type": {
                                    "type": "string",
                                    "enum": [
                                      "email",
                                      "phone"
                                    ],
                                    "description": "`email` or `phone`. On Facebook the question comes with a button that fills in the email or phone number from the profile of the person, when the profile has one. Instagram does..."
                                  },
                                  "text": {
                                    "type": "string",
                                    "maxLength": 640,
                                    "description": "The question. Supports `{name}` and spintax. Nothing is asked while it is empty."
                                  },
                                  "retryText": {
                                    "type": "string",
                                    "maxLength": 640,
                                    "description": "Sent when the answer is not a valid email or phone number. Supports `{name}` and spintax. `text` is sent again when it is empty."
                                  },
                                  "tag": {
                                    "type": "string",
                                    "maxLength": 30,
                                    "description": "Tag added to the contact after a valid answer, to find the contacts of this automation. No tag when left out or empty."
                                  }
                                },
                                "required": [
                                  "isActive",
                                  "type",
                                  "text",
                                  "retryText"
                                ]
                              }
                            },
                            "required": [
                              "postback",
                              "additional",
                              "webUrl"
                            ]
                          }
                        },
                        "required": [
                          "keyword"
                        ]
                      }
                    }
                  },
                  "required": [
                    "isExactMatch",
                    "values"
                  ]
                },
                "delay": {
                  "type": "object",
                  "description": "Waits before answering.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the delay on."
                    },
                    "value": {
                      "type": "number",
                      "minimum": 0,
                      "maximum": 3600,
                      "description": "How long to wait, in seconds, up to 3600 (60 minutes). Values are rounded up to the next 10 seconds up to 60, and to the next minute above that. The dashboard offers 10 seconds ..."
                    },
                    "type": {
                      "type": "string",
                      "enum": [
                        "second",
                        "minute"
                      ],
                      "description": "Send `second`. The value is always read as seconds."
                    }
                  },
                  "required": [
                    "isActive",
                    "value",
                    "type"
                  ]
                },
                "limit": {
                  "type": "object",
                  "description": "Answers each person only once in a while: per post for comments, per account for DMs. When left out, the saved setting is kept.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the limit on."
                    },
                    "value": {
                      "type": "number",
                      "enum": [
                        3600,
                        21600,
                        86400,
                        604800,
                        2592000
                      ],
                      "description": "The period, in seconds, in which the same person is answered at most `count` times: 1 hour, 6 hours, 24 hours, 7 days, or 30 days. It starts at their first answer."
                    },
                    "count": {
                      "type": "number",
                      "minimum": 1,
                      "maximum": 100,
                      "description": "How many times the same person is answered within `value`, 1 to 100. Default 1. With 3, their 4th comment or message in the period is skipped."
                    }
                  },
                  "required": [
                    "isActive",
                    "value"
                  ]
                },
                "knowledgeIds": {
                  "description": "IDs of the knowledge the AI reads when `type` is `ai`, up to 5. When left out, the saved setting is kept.",
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                }
              },
              "required": [
                "isActive",
                "type",
                "text",
                "prompt",
                "keyword",
                "delay"
              ]
            },
            "story": {
              "type": "object",
              "description": "Sends a DM to the people who reply to an Instagram Story.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the module on. With `false`, the other fields are saved but not used. Runs on Instagram only."
                },
                "type": {
                  "type": "string",
                  "enum": [
                    "ai",
                    "text",
                    "opening",
                    "keyword"
                  ],
                  "description": "What is sent: `text` sends `text`, `ai` lets the AI write it from `prompt`, `keyword` sends the matching item of `keyword.values`, `opening` sends the button flow in `opening`."
                },
                "text": {
                  "type": "string",
                  "description": "The DM for `text`. Supports `{name}` and spintax. Send `\"\"` for the other types."
                },
                "prompt": {
                  "type": "string",
                  "description": "Instructions for `ai`. Send `\"\"` for the other types."
                },
                "opening": {
                  "type": "object",
                  "description": "The button flow for `opening`, with the same fields as in the Message module. Send it for every `type`.",
                  "properties": {
                    "postback": {
                      "type": "object",
                      "description": "First Message, sent right after the comment. Its button only asks the person to tap, which lets Repliz send the rest.",
                      "properties": {
                        "isActive": {
                          "type": "boolean",
                          "description": "With `false`, the flow starts at `additional`, or at `webUrl` if that is off too."
                        },
                        "text": {
                          "type": "string",
                          "description": "Message text. Supports `{name}` and spintax."
                        },
                        "image": {
                          "type": "string",
                          "description": "Public image URL shown above the text."
                        },
                        "button": {
                          "type": "object",
                          "description": "The one button of this message.",
                          "properties": {
                            "type": {
                              "type": "string",
                              "enum": [
                                "postback",
                                "web_url"
                              ],
                              "description": "Send `postback`."
                            },
                            "title": {
                              "type": "string",
                              "description": "Button label, for example `Send me the link`."
                            },
                            "payload": {
                              "type": "string",
                              "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                            },
                            "url": {
                              "type": "string",
                              "description": "Not used by `postback` buttons. Send `\"\"`."
                            }
                          },
                          "required": [
                            "type",
                            "title"
                          ]
                        }
                      },
                      "required": [
                        "isActive",
                        "text",
                        "button"
                      ]
                    },
                    "additional": {
                      "type": "object",
                      "description": "Additional Message, sent when the person taps the First Message button. Same fields as `postback`, plus `isPreventBeforeFollow`.",
                      "properties": {
                        "isActive": {
                          "type": "boolean",
                          "description": "With `false`, tapping the First Message button sends `webUrl` straight away."
                        },
                        "isPreventBeforeFollow": {
                          "type": "boolean",
                          "description": "Instagram only. With `true`, the person must follow the account before getting `webUrl`. Until then, tapping the button sends this message again."
                        },
                        "text": {
                          "type": "string",
                          "description": "Message text, for example `Follow us first, then tap the button again`. Supports `{name}` and spintax."
                        },
                        "image": {
                          "type": "string",
                          "description": "Public image URL shown above the text."
                        },
                        "button": {
                          "type": "object",
                          "description": "The one button of this message, with the same fields as `opening.postback.button`.",
                          "properties": {
                            "type": {
                              "type": "string",
                              "enum": [
                                "postback",
                                "web_url"
                              ],
                              "description": "Send `postback`."
                            },
                            "title": {
                              "type": "string",
                              "description": "Button label, for example `Send me the link`."
                            },
                            "payload": {
                              "type": "string",
                              "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                            },
                            "url": {
                              "type": "string",
                              "description": "Not used by `postback` buttons. Send `\"\"`."
                            }
                          },
                          "required": [
                            "type",
                            "title"
                          ]
                        }
                      },
                      "required": [
                        "isActive",
                        "isPreventBeforeFollow",
                        "text",
                        "button"
                      ]
                    },
                    "webUrl": {
                      "type": "object",
                      "description": "Follow-up Message, the last step, with the links you want to give.",
                      "properties": {
                        "type": {
                          "type": "string",
                          "enum": [
                            "button",
                            "element"
                          ],
                          "description": "`button` (default) sends `text`, `image`, and `buttons`. `element` sends a carousel of `elements` instead."
                        },
                        "text": {
                          "type": "string",
                          "description": "Message text, used by `button`. Supports `{name}` and spintax."
                        },
                        "image": {
                          "type": "string",
                          "description": "Public image URL shown with the message, used by `button`."
                        },
                        "buttons": {
                          "description": "Up to 3 link buttons, used by `button`. Send `[]` when `type` is `element`.",
                          "type": "array",
                          "items": {
                            "type": "object",
                            "properties": {
                              "type": {
                                "type": "string",
                                "enum": [
                                  "web_url"
                                ],
                                "description": "Always `web_url`."
                              },
                              "title": {
                                "type": "string",
                                "description": "Button label."
                              },
                              "url": {
                                "type": "string",
                                "description": "The link opened when the button is tapped."
                              }
                            },
                            "required": [
                              "title",
                              "url"
                            ]
                          }
                        },
                        "elements": {
                          "description": "1 to 10 carousel cards, required when `type` is `element`.",
                          "type": "array",
                          "items": {
                            "type": "object",
                            "properties": {
                              "title": {
                                "type": "string",
                                "description": "Card title, cut to 80 characters. Supports `{name}` and spintax."
                              },
                              "subtitle": {
                                "type": "string",
                                "description": "Text under the title, cut to 80 characters. Supports `{name}` and spintax."
                              },
                              "image": {
                                "type": "string",
                                "description": "Public URL of the card image."
                              },
                              "url": {
                                "type": "string",
                                "description": "Link opened when the card itself is tapped."
                              },
                              "buttons": {
                                "description": "Up to 3 link buttons on the card. Can be `[]`.",
                                "type": "array",
                                "items": {
                                  "type": "object",
                                  "properties": {
                                    "type": {
                                      "type": "string",
                                      "enum": [
                                        "web_url"
                                      ],
                                      "description": "Always `web_url`."
                                    },
                                    "title": {
                                      "type": "string",
                                      "description": "Button label."
                                    },
                                    "url": {
                                      "type": "string",
                                      "description": "The link opened when the button is tapped."
                                    }
                                  },
                                  "required": [
                                    "type",
                                    "title",
                                    "url"
                                  ]
                                }
                              }
                            },
                            "required": [
                              "title",
                              "buttons"
                            ]
                          }
                        },
                        "isTrackLink": {
                          "type": "boolean",
                          "description": "Instagram and Facebook only. With `true`, the links in `buttons` and `elements` are sent as `rplz.link` short links, so their clicks show up in the link report. `true` when left..."
                        },
                        "followUp": {
                          "type": "object",
                          "description": "A reminder when no link was tapped, Instagram and Facebook only. When left out, no reminder is sent.",
                          "properties": {
                            "isActive": {
                              "type": "boolean",
                              "description": "Sends one reminder when the person has not tapped any link of this message after `delay`. Needs `isTrackLink`, and a first message with a button when the opening is a DM to a co..."
                            },
                            "delay": {
                              "type": "number",
                              "enum": [
                                600,
                                1800,
                                3600,
                                10800,
                                21600,
                                43200,
                                82800
                              ],
                              "description": "Seconds to wait before the reminder: `600`, `1800`, `3600`, `10800`, `21600`, `43200` or `82800`, within the 24 hours Meta allows after the last message of the person."
                            },
                            "text": {
                              "type": "string",
                              "maxLength": 640,
                              "description": "The reminder, sent with the same links again. Supports `{name}` and spintax."
                            }
                          },
                          "required": [
                            "isActive",
                            "delay",
                            "text"
                          ]
                        }
                      },
                      "required": [
                        "text",
                        "buttons"
                      ]
                    },
                    "input": {
                      "type": "object",
                      "description": "Asks for an email or phone number before the Follow-up Message, Instagram and Facebook only. Not asked when left out.",
                      "properties": {
                        "isActive": {
                          "type": "boolean",
                          "description": "Asks for an email or phone number after the person taps a button, before the Follow-up Message. A valid answer is saved to the contact, then the links are sent. After 3 invalid ..."
                        },
                        "type": {
                          "type": "string",
                          "enum": [
                            "email",
                            "phone"
                          ],
                          "description": "`email` or `phone`. On Facebook the question comes with a button that fills in the email or phone number from the profile of the person, when the profile has one. Instagram does..."
                        },
                        "text": {
                          "type": "string",
                          "maxLength": 640,
                          "description": "The question. Supports `{name}` and spintax. Nothing is asked while it is empty."
                        },
                        "retryText": {
                          "type": "string",
                          "maxLength": 640,
                          "description": "Sent when the answer is not a valid email or phone number. Supports `{name}` and spintax. `text` is sent again when it is empty."
                        },
                        "tag": {
                          "type": "string",
                          "maxLength": 30,
                          "description": "Tag added to the contact after a valid answer, to find the contacts of this automation. No tag when left out or empty."
                        }
                      },
                      "required": [
                        "isActive",
                        "type",
                        "text",
                        "retryText"
                      ]
                    }
                  },
                  "required": [
                    "postback",
                    "additional",
                    "webUrl"
                  ]
                },
                "keyword": {
                  "type": "object",
                  "description": "Keyword DMs, used by `keyword`, matched against the text of the story reply. For the other types, send it with `values: []`.",
                  "properties": {
                    "isExactMatch": {
                      "type": "boolean",
                      "description": "`false`: a keyword matches when the text contains it. `true`: the whole text must equal the keyword. Case-insensitive either way."
                    },
                    "values": {
                      "description": "Keyword and answer pairs. They are checked in order and the first match is sent.",
                      "type": "array",
                      "items": {
                        "type": "object",
                        "properties": {
                          "id": {
                            "type": "string",
                            "description": "Identifies an opening keyword in its button payloads. Send it back unchanged so buttons already sent keep working; a missing, non-UUID or duplicate id is replaced with a new one..."
                          },
                          "keyword": {
                            "type": "string",
                            "description": "The word or phrase to match. Leave it empty for a fallback that answers every message no other keyword matches, wherever it sits in the list. With more than one empty keyword, t..."
                          },
                          "type": {
                            "type": "string",
                            "enum": [
                              "text",
                              "opening"
                            ],
                            "description": "text: reply with text, opening: reply with an opening message with buttons (Instagram and Facebook only). Text when left out"
                          },
                          "text": {
                            "type": "string",
                            "description": "Reply for this keyword, required unless type is 'opening'"
                          },
                          "opening": {
                            "type": "object",
                            "description": "Opening message for this keyword, for type 'opening'",
                            "properties": {
                              "postback": {
                                "type": "object",
                                "description": "First Message, sent right after the comment. Its button only asks the person to tap, which lets Repliz send the rest.",
                                "properties": {
                                  "isActive": {
                                    "type": "boolean",
                                    "description": "With `false`, the flow starts at `additional`, or at `webUrl` if that is off too."
                                  },
                                  "text": {
                                    "type": "string",
                                    "description": "Message text. Supports `{name}` and spintax."
                                  },
                                  "image": {
                                    "type": "string",
                                    "description": "Public image URL shown above the text."
                                  },
                                  "button": {
                                    "type": "object",
                                    "description": "The one button of this message.",
                                    "properties": {
                                      "type": {
                                        "type": "string",
                                        "enum": [
                                          "postback",
                                          "web_url"
                                        ],
                                        "description": "Send `postback`."
                                      },
                                      "title": {
                                        "type": "string",
                                        "description": "Button label, for example `Send me the link`."
                                      },
                                      "payload": {
                                        "type": "string",
                                        "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                                      },
                                      "url": {
                                        "type": "string",
                                        "description": "Not used by `postback` buttons. Send `\"\"`."
                                      }
                                    },
                                    "required": [
                                      "type",
                                      "title"
                                    ]
                                  }
                                },
                                "required": [
                                  "isActive",
                                  "text",
                                  "button"
                                ]
                              },
                              "additional": {
                                "type": "object",
                                "description": "Additional Message, sent when the person taps the First Message button. Same fields as `postback`, plus `isPreventBeforeFollow`.",
                                "properties": {
                                  "isActive": {
                                    "type": "boolean",
                                    "description": "With `false`, tapping the First Message button sends `webUrl` straight away."
                                  },
                                  "isPreventBeforeFollow": {
                                    "type": "boolean",
                                    "description": "Instagram only. With `true`, the person must follow the account before getting `webUrl`. Until then, tapping the button sends this message again."
                                  },
                                  "text": {
                                    "type": "string",
                                    "description": "Message text, for example `Follow us first, then tap the button again`. Supports `{name}` and spintax."
                                  },
                                  "image": {
                                    "type": "string",
                                    "description": "Public image URL shown above the text."
                                  },
                                  "button": {
                                    "type": "object",
                                    "description": "The one button of this message, with the same fields as `opening.postback.button`.",
                                    "properties": {
                                      "type": {
                                        "type": "string",
                                        "enum": [
                                          "postback",
                                          "web_url"
                                        ],
                                        "description": "Send `postback`."
                                      },
                                      "title": {
                                        "type": "string",
                                        "description": "Button label, for example `Send me the link`."
                                      },
                                      "payload": {
                                        "type": "string",
                                        "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                                      },
                                      "url": {
                                        "type": "string",
                                        "description": "Not used by `postback` buttons. Send `\"\"`."
                                      }
                                    },
                                    "required": [
                                      "type",
                                      "title"
                                    ]
                                  }
                                },
                                "required": [
                                  "isActive",
                                  "isPreventBeforeFollow",
                                  "text",
                                  "button"
                                ]
                              },
                              "webUrl": {
                                "type": "object",
                                "description": "Follow-up Message, the last step, with the links you want to give.",
                                "properties": {
                                  "type": {
                                    "type": "string",
                                    "enum": [
                                      "button",
                                      "element"
                                    ],
                                    "description": "`button` (default) sends `text`, `image`, and `buttons`. `element` sends a carousel of `elements` instead."
                                  },
                                  "text": {
                                    "type": "string",
                                    "description": "Message text, used by `button`. Supports `{name}` and spintax."
                                  },
                                  "image": {
                                    "type": "string",
                                    "description": "Public image URL shown with the message, used by `button`."
                                  },
                                  "buttons": {
                                    "description": "Up to 3 link buttons, used by `button`. Send `[]` when `type` is `element`.",
                                    "type": "array",
                                    "items": {
                                      "type": "object",
                                      "properties": {
                                        "type": {
                                          "type": "string",
                                          "enum": [
                                            "web_url"
                                          ],
                                          "description": "Always `web_url`."
                                        },
                                        "title": {
                                          "type": "string",
                                          "description": "Button label."
                                        },
                                        "url": {
                                          "type": "string",
                                          "description": "The link opened when the button is tapped."
                                        }
                                      },
                                      "required": [
                                        "title",
                                        "url"
                                      ]
                                    }
                                  },
                                  "elements": {
                                    "description": "1 to 10 carousel cards, required when `type` is `element`.",
                                    "type": "array",
                                    "items": {
                                      "type": "object",
                                      "properties": {
                                        "title": {
                                          "type": "string",
                                          "description": "Card title, cut to 80 characters. Supports `{name}` and spintax."
                                        },
                                        "subtitle": {
                                          "type": "string",
                                          "description": "Text under the title, cut to 80 characters. Supports `{name}` and spintax."
                                        },
                                        "image": {
                                          "type": "string",
                                          "description": "Public URL of the card image."
                                        },
                                        "url": {
                                          "type": "string",
                                          "description": "Link opened when the card itself is tapped."
                                        },
                                        "buttons": {
                                          "description": "Up to 3 link buttons on the card. Can be `[]`.",
                                          "type": "array",
                                          "items": {
                                            "type": "object",
                                            "properties": {
                                              "type": {
                                                "type": "string",
                                                "enum": [
                                                  "web_url"
                                                ],
                                                "description": "Always `web_url`."
                                              },
                                              "title": {
                                                "type": "string",
                                                "description": "Button label."
                                              },
                                              "url": {
                                                "type": "string",
                                                "description": "The link opened when the button is tapped."
                                              }
                                            },
                                            "required": [
                                              "type",
                                              "title",
                                              "url"
                                            ]
                                          }
                                        }
                                      },
                                      "required": [
                                        "title",
                                        "buttons"
                                      ]
                                    }
                                  },
                                  "isTrackLink": {
                                    "type": "boolean",
                                    "description": "Instagram and Facebook only. With `true`, the links in `buttons` and `elements` are sent as `rplz.link` short links, so their clicks show up in the link report. `true` when left..."
                                  },
                                  "followUp": {
                                    "type": "object",
                                    "description": "A reminder when no link was tapped, Instagram and Facebook only. When left out, no reminder is sent.",
                                    "properties": {
                                      "isActive": {
                                        "type": "boolean",
                                        "description": "Sends one reminder when the person has not tapped any link of this message after `delay`. Needs `isTrackLink`, and a first message with a button when the opening is a DM to a co..."
                                      },
                                      "delay": {
                                        "type": "number",
                                        "enum": [
                                          600,
                                          1800,
                                          3600,
                                          10800,
                                          21600,
                                          43200,
                                          82800
                                        ],
                                        "description": "Seconds to wait before the reminder: `600`, `1800`, `3600`, `10800`, `21600`, `43200` or `82800`, within the 24 hours Meta allows after the last message of the person."
                                      },
                                      "text": {
                                        "type": "string",
                                        "maxLength": 640,
                                        "description": "The reminder, sent with the same links again. Supports `{name}` and spintax."
                                      }
                                    },
                                    "required": [
                                      "isActive",
                                      "delay",
                                      "text"
                                    ]
                                  }
                                },
                                "required": [
                                  "text",
                                  "buttons"
                                ]
                              },
                              "input": {
                                "type": "object",
                                "description": "Asks for an email or phone number before the Follow-up Message, Instagram and Facebook only. Not asked when left out.",
                                "properties": {
                                  "isActive": {
                                    "type": "boolean",
                                    "description": "Asks for an email or phone number after the person taps a button, before the Follow-up Message. A valid answer is saved to the contact, then the links are sent. After 3 invalid ..."
                                  },
                                  "type": {
                                    "type": "string",
                                    "enum": [
                                      "email",
                                      "phone"
                                    ],
                                    "description": "`email` or `phone`. On Facebook the question comes with a button that fills in the email or phone number from the profile of the person, when the profile has one. Instagram does..."
                                  },
                                  "text": {
                                    "type": "string",
                                    "maxLength": 640,
                                    "description": "The question. Supports `{name}` and spintax. Nothing is asked while it is empty."
                                  },
                                  "retryText": {
                                    "type": "string",
                                    "maxLength": 640,
                                    "description": "Sent when the answer is not a valid email or phone number. Supports `{name}` and spintax. `text` is sent again when it is empty."
                                  },
                                  "tag": {
                                    "type": "string",
                                    "maxLength": 30,
                                    "description": "Tag added to the contact after a valid answer, to find the contacts of this automation. No tag when left out or empty."
                                  }
                                },
                                "required": [
                                  "isActive",
                                  "type",
                                  "text",
                                  "retryText"
                                ]
                              }
                            },
                            "required": [
                              "postback",
                              "additional",
                              "webUrl"
                            ]
                          }
                        },
                        "required": [
                          "keyword"
                        ]
                      }
                    }
                  },
                  "required": [
                    "isExactMatch",
                    "values"
                  ]
                },
                "condition": {
                  "type": "object",
                  "description": "DM only story replies with one of these keywords. Ignored when `type` is `keyword`.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the condition on. With `false`, every comment that passes `exception` gets a reply."
                    },
                    "isExactMatch": {
                      "type": "boolean",
                      "description": "`false`: the text must contain a keyword. `true`: it must equal one."
                    },
                    "keywords": {
                      "description": "Keywords the text needs to get an answer.",
                      "type": "array",
                      "items": {
                        "type": "string"
                      }
                    }
                  },
                  "required": [
                    "isActive",
                    "isExactMatch",
                    "keywords"
                  ]
                },
                "delay": {
                  "type": "object",
                  "description": "Waits before sending.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the delay on."
                    },
                    "value": {
                      "type": "number",
                      "minimum": 0,
                      "maximum": 3600,
                      "description": "How long to wait, in seconds, up to 3600 (60 minutes). Values are rounded up to the next 10 seconds up to 60, and to the next minute above that. The dashboard offers 10 seconds ..."
                    },
                    "type": {
                      "type": "string",
                      "enum": [
                        "second",
                        "minute"
                      ],
                      "description": "Send `second`. The value is always read as seconds."
                    }
                  },
                  "required": [
                    "isActive",
                    "value",
                    "type"
                  ]
                },
                "limit": {
                  "type": "object",
                  "description": "Answers each person only once in a while: per post for comments, per account for DMs. When left out, the saved setting is kept.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the limit on."
                    },
                    "value": {
                      "type": "number",
                      "enum": [
                        3600,
                        21600,
                        86400,
                        604800,
                        2592000
                      ],
                      "description": "The period, in seconds, in which the same person is answered at most `count` times: 1 hour, 6 hours, 24 hours, 7 days, or 30 days. It starts at their first answer."
                    },
                    "count": {
                      "type": "number",
                      "minimum": 1,
                      "maximum": 100,
                      "description": "How many times the same person is answered within `value`, 1 to 100. Default 1. With 3, their 4th comment or message in the period is skipped."
                    }
                  },
                  "required": [
                    "isActive",
                    "value"
                  ]
                },
                "knowledgeIds": {
                  "description": "IDs of the knowledge the AI reads when `type` is `ai`, up to 5. When left out, the saved setting is kept.",
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                },
                "react": {
                  "type": "object",
                  "description": "Instagram only. Reacts to every story reply this action handles, together with the answer (after `delay`), also when `limit` skips the answer. When left out, the saved setting i...",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Reacts to the message of the person with `emoji`."
                    },
                    "emoji": {
                      "type": "string",
                      "enum": [
                        "❤️",
                        "🔥",
                        "😍",
                        "😂",
                        "👍",
                        "🙏"
                      ],
                      "description": "The reaction: ❤️, 🔥, 😍, 😂, 👍 or 🙏."
                    }
                  },
                  "required": [
                    "isActive",
                    "emoji"
                  ]
                }
              },
              "required": [
                "isActive",
                "type",
                "text",
                "prompt",
                "opening",
                "keyword",
                "condition",
                "delay"
              ]
            },
            "storyMention": {
              "type": "object",
              "description": "Sends a DM to the people who mention the account in their Instagram Story. When left out, the saved setting is kept.",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the module on. With `false`, the other fields are saved but not used. Runs on Instagram only."
                },
                "type": {
                  "type": "string",
                  "enum": [
                    "ai",
                    "text",
                    "opening"
                  ],
                  "description": "What is sent: `text` sends `text`, `ai` lets the AI write it from `prompt`, `opening` sends the button flow in `opening`. A mention has no text, so there is no `keyword` type."
                },
                "text": {
                  "type": "string",
                  "description": "The DM for `text`. Supports `{name}` and spintax. Send `\"\"` for the other types."
                },
                "prompt": {
                  "type": "string",
                  "description": "Instructions for `ai`. The AI only knows the name of the person who mentioned the account. Send `\"\"` for the other types."
                },
                "opening": {
                  "type": "object",
                  "description": "The button flow for `opening`, with the same fields as in the Message module. Send it for every `type`.",
                  "properties": {
                    "postback": {
                      "type": "object",
                      "description": "First Message, sent right after the comment. Its button only asks the person to tap, which lets Repliz send the rest.",
                      "properties": {
                        "isActive": {
                          "type": "boolean",
                          "description": "With `false`, the flow starts at `additional`, or at `webUrl` if that is off too."
                        },
                        "text": {
                          "type": "string",
                          "description": "Message text. Supports `{name}` and spintax."
                        },
                        "image": {
                          "type": "string",
                          "description": "Public image URL shown above the text."
                        },
                        "button": {
                          "type": "object",
                          "description": "The one button of this message.",
                          "properties": {
                            "type": {
                              "type": "string",
                              "enum": [
                                "postback",
                                "web_url"
                              ],
                              "description": "Send `postback`."
                            },
                            "title": {
                              "type": "string",
                              "description": "Button label, for example `Send me the link`."
                            },
                            "payload": {
                              "type": "string",
                              "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                            },
                            "url": {
                              "type": "string",
                              "description": "Not used by `postback` buttons. Send `\"\"`."
                            }
                          },
                          "required": [
                            "type",
                            "title"
                          ]
                        }
                      },
                      "required": [
                        "isActive",
                        "text",
                        "button"
                      ]
                    },
                    "additional": {
                      "type": "object",
                      "description": "Additional Message, sent when the person taps the First Message button. Same fields as `postback`, plus `isPreventBeforeFollow`.",
                      "properties": {
                        "isActive": {
                          "type": "boolean",
                          "description": "With `false`, tapping the First Message button sends `webUrl` straight away."
                        },
                        "isPreventBeforeFollow": {
                          "type": "boolean",
                          "description": "Instagram only. With `true`, the person must follow the account before getting `webUrl`. Until then, tapping the button sends this message again."
                        },
                        "text": {
                          "type": "string",
                          "description": "Message text, for example `Follow us first, then tap the button again`. Supports `{name}` and spintax."
                        },
                        "image": {
                          "type": "string",
                          "description": "Public image URL shown above the text."
                        },
                        "button": {
                          "type": "object",
                          "description": "The one button of this message, with the same fields as `opening.postback.button`.",
                          "properties": {
                            "type": {
                              "type": "string",
                              "enum": [
                                "postback",
                                "web_url"
                              ],
                              "description": "Send `postback`."
                            },
                            "title": {
                              "type": "string",
                              "description": "Button label, for example `Send me the link`."
                            },
                            "payload": {
                              "type": "string",
                              "description": "Set by Repliz when the automation is saved. Any value you send is replaced."
                            },
                            "url": {
                              "type": "string",
                              "description": "Not used by `postback` buttons. Send `\"\"`."
                            }
                          },
                          "required": [
                            "type",
                            "title"
                          ]
                        }
                      },
                      "required": [
                        "isActive",
                        "isPreventBeforeFollow",
                        "text",
                        "button"
                      ]
                    },
                    "webUrl": {
                      "type": "object",
                      "description": "Follow-up Message, the last step, with the links you want to give.",
                      "properties": {
                        "type": {
                          "type": "string",
                          "enum": [
                            "button",
                            "element"
                          ],
                          "description": "`button` (default) sends `text`, `image`, and `buttons`. `element` sends a carousel of `elements` instead."
                        },
                        "text": {
                          "type": "string",
                          "description": "Message text, used by `button`. Supports `{name}` and spintax."
                        },
                        "image": {
                          "type": "string",
                          "description": "Public image URL shown with the message, used by `button`."
                        },
                        "buttons": {
                          "description": "Up to 3 link buttons, used by `button`. Send `[]` when `type` is `element`.",
                          "type": "array",
                          "items": {
                            "type": "object",
                            "properties": {
                              "type": {
                                "type": "string",
                                "enum": [
                                  "web_url"
                                ],
                                "description": "Always `web_url`."
                              },
                              "title": {
                                "type": "string",
                                "description": "Button label."
                              },
                              "url": {
                                "type": "string",
                                "description": "The link opened when the button is tapped."
                              }
                            },
                            "required": [
                              "title",
                              "url"
                            ]
                          }
                        },
                        "elements": {
                          "description": "1 to 10 carousel cards, required when `type` is `element`.",
                          "type": "array",
                          "items": {
                            "type": "object",
                            "properties": {
                              "title": {
                                "type": "string",
                                "description": "Card title, cut to 80 characters. Supports `{name}` and spintax."
                              },
                              "subtitle": {
                                "type": "string",
                                "description": "Text under the title, cut to 80 characters. Supports `{name}` and spintax."
                              },
                              "image": {
                                "type": "string",
                                "description": "Public URL of the card image."
                              },
                              "url": {
                                "type": "string",
                                "description": "Link opened when the card itself is tapped."
                              },
                              "buttons": {
                                "description": "Up to 3 link buttons on the card. Can be `[]`.",
                                "type": "array",
                                "items": {
                                  "type": "object",
                                  "properties": {
                                    "type": {
                                      "type": "string",
                                      "enum": [
                                        "web_url"
                                      ],
                                      "description": "Always `web_url`."
                                    },
                                    "title": {
                                      "type": "string",
                                      "description": "Button label."
                                    },
                                    "url": {
                                      "type": "string",
                                      "description": "The link opened when the button is tapped."
                                    }
                                  },
                                  "required": [
                                    "type",
                                    "title",
                                    "url"
                                  ]
                                }
                              }
                            },
                            "required": [
                              "title",
                              "buttons"
                            ]
                          }
                        },
                        "isTrackLink": {
                          "type": "boolean",
                          "description": "Instagram and Facebook only. With `true`, the links in `buttons` and `elements` are sent as `rplz.link` short links, so their clicks show up in the link report. `true` when left..."
                        },
                        "followUp": {
                          "type": "object",
                          "description": "A reminder when no link was tapped, Instagram and Facebook only. When left out, no reminder is sent.",
                          "properties": {
                            "isActive": {
                              "type": "boolean",
                              "description": "Sends one reminder when the person has not tapped any link of this message after `delay`. Needs `isTrackLink`, and a first message with a button when the opening is a DM to a co..."
                            },
                            "delay": {
                              "type": "number",
                              "enum": [
                                600,
                                1800,
                                3600,
                                10800,
                                21600,
                                43200,
                                82800
                              ],
                              "description": "Seconds to wait before the reminder: `600`, `1800`, `3600`, `10800`, `21600`, `43200` or `82800`, within the 24 hours Meta allows after the last message of the person."
                            },
                            "text": {
                              "type": "string",
                              "maxLength": 640,
                              "description": "The reminder, sent with the same links again. Supports `{name}` and spintax."
                            }
                          },
                          "required": [
                            "isActive",
                            "delay",
                            "text"
                          ]
                        }
                      },
                      "required": [
                        "text",
                        "buttons"
                      ]
                    },
                    "input": {
                      "type": "object",
                      "description": "Asks for an email or phone number before the Follow-up Message, Instagram and Facebook only. Not asked when left out.",
                      "properties": {
                        "isActive": {
                          "type": "boolean",
                          "description": "Asks for an email or phone number after the person taps a button, before the Follow-up Message. A valid answer is saved to the contact, then the links are sent. After 3 invalid ..."
                        },
                        "type": {
                          "type": "string",
                          "enum": [
                            "email",
                            "phone"
                          ],
                          "description": "`email` or `phone`. On Facebook the question comes with a button that fills in the email or phone number from the profile of the person, when the profile has one. Instagram does..."
                        },
                        "text": {
                          "type": "string",
                          "maxLength": 640,
                          "description": "The question. Supports `{name}` and spintax. Nothing is asked while it is empty."
                        },
                        "retryText": {
                          "type": "string",
                          "maxLength": 640,
                          "description": "Sent when the answer is not a valid email or phone number. Supports `{name}` and spintax. `text` is sent again when it is empty."
                        },
                        "tag": {
                          "type": "string",
                          "maxLength": 30,
                          "description": "Tag added to the contact after a valid answer, to find the contacts of this automation. No tag when left out or empty."
                        }
                      },
                      "required": [
                        "isActive",
                        "type",
                        "text",
                        "retryText"
                      ]
                    }
                  },
                  "required": [
                    "postback",
                    "additional",
                    "webUrl"
                  ]
                },
                "delay": {
                  "type": "object",
                  "description": "Waits before sending.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the delay on."
                    },
                    "value": {
                      "type": "number",
                      "minimum": 0,
                      "maximum": 3600,
                      "description": "How long to wait, in seconds, up to 3600 (60 minutes). Values are rounded up to the next 10 seconds up to 60, and to the next minute above that. The dashboard offers 10 seconds ..."
                    },
                    "type": {
                      "type": "string",
                      "enum": [
                        "second",
                        "minute"
                      ],
                      "description": "Send `second`. The value is always read as seconds."
                    }
                  },
                  "required": [
                    "isActive",
                    "value",
                    "type"
                  ]
                },
                "limit": {
                  "type": "object",
                  "description": "Answers each person only once in a while: per post for comments, per account for DMs. When left out, the saved setting is kept.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the limit on."
                    },
                    "value": {
                      "type": "number",
                      "enum": [
                        3600,
                        21600,
                        86400,
                        604800,
                        2592000
                      ],
                      "description": "The period, in seconds, in which the same person is answered at most `count` times: 1 hour, 6 hours, 24 hours, 7 days, or 30 days. It starts at their first answer."
                    },
                    "count": {
                      "type": "number",
                      "minimum": 1,
                      "maximum": 100,
                      "description": "How many times the same person is answered within `value`, 1 to 100. Default 1. With 3, their 4th comment or message in the period is skipped."
                    }
                  },
                  "required": [
                    "isActive",
                    "value"
                  ]
                },
                "knowledgeIds": {
                  "description": "IDs of the knowledge the AI reads when `type` is `ai`, up to 5. When left out, the saved setting is kept.",
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                },
                "react": {
                  "type": "object",
                  "description": "Instagram only. Reacts to every story mention this action handles, together with the answer (after `delay`), also when `limit` skips the answer. When left out, the saved setting...",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Reacts to the message of the person with `emoji`."
                    },
                    "emoji": {
                      "type": "string",
                      "enum": [
                        "❤️",
                        "🔥",
                        "😍",
                        "😂",
                        "👍",
                        "🙏"
                      ],
                      "description": "The reaction: ❤️, 🔥, 😍, 😂, 👍 or 🙏."
                    }
                  },
                  "required": [
                    "isActive",
                    "emoji"
                  ]
                }
              },
              "required": [
                "isActive",
                "type",
                "text",
                "prompt",
                "opening",
                "delay"
              ]
            },
            "mention": {
              "type": "object",
              "description": "Threads only. Replies under the posts that mention the account, with the same fields as `reply`. `limit` counts per person for the whole account. When left out, the saved settin...",
              "properties": {
                "isActive": {
                  "type": "boolean",
                  "description": "Turns the module on. With `false`, the other fields are saved but not used."
                },
                "type": {
                  "type": "string",
                  "enum": [
                    "ai",
                    "text",
                    "keyword"
                  ],
                  "description": "Where the reply comes from: `text` always sends `text`, `keyword` sends the matching item of `keyword.values`, `ai` lets the AI write it from `prompt`."
                },
                "text": {
                  "type": "string",
                  "description": "The reply for `text`. Supports `{name}` for the commenter name and spintax such as `{Hi|Hello}`. Send `\"\"` for the other types."
                },
                "image": {
                  "type": "object",
                  "description": "An image posted with every reply, whatever the `type`. Sent on Facebook, Threads, TikTok, and LinkedIn, and ignored on Instagram and YouTube.",
                  "properties": {
                    "url": {
                      "type": "string",
                      "description": "Public URL of the image. The platform downloads it from here."
                    },
                    "thumbnail": {
                      "type": "string",
                      "description": "Smaller preview shown in Repliz. It is not sent to the platform or the recipient."
                    },
                    "mimetype": {
                      "type": "string",
                      "description": "MIME type of the image, like `image/jpeg` or `image/png`."
                    }
                  },
                  "required": [
                    "url",
                    "mimetype"
                  ]
                },
                "prompt": {
                  "type": "string",
                  "description": "Instructions for `ai`: tone, language, and what the reply should say. Send `\"\"` for the other types."
                },
                "isIncludeContentContext": {
                  "type": "boolean",
                  "description": "Used by `ai`. With `true`, the AI also reads the post title, type, caption, and media, so it can answer questions about the post itself."
                },
                "isIncludeLiveComment": {
                  "type": "boolean",
                  "description": "Instagram only. Also reply to comments on an Instagram Live while it is on air. Off when left out."
                },
                "keyword": {
                  "type": "object",
                  "description": "Keyword replies, used by `keyword`. For the other types, send it with `values: []`.",
                  "properties": {
                    "isExactMatch": {
                      "type": "boolean",
                      "description": "`false`: a keyword matches when the comment contains it. `true`: the whole comment must equal the keyword. Case-insensitive either way."
                    },
                    "values": {
                      "description": "Keyword and reply pairs. They are checked in order and the first match is sent. A comment that matches none gets the item with an empty keyword, or no reply when there is none.",
                      "type": "array",
                      "items": {
                        "type": "object",
                        "properties": {
                          "keyword": {
                            "type": "string",
                            "description": "The word or phrase to match. Leave it empty for the default reply to comments no other keyword matches, wherever it sits in the list. With more than one empty keyword, the first..."
                          },
                          "text": {
                            "type": "string",
                            "description": "The reply for this keyword. Supports `{name}` and spintax."
                          }
                        },
                        "required": [
                          "keyword",
                          "text"
                        ]
                      }
                    }
                  },
                  "required": [
                    "isExactMatch",
                    "values"
                  ]
                },
                "exception": {
                  "type": "object",
                  "description": "Comments that never get a reply. Checked first, for every `type`. Off when left out.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the exception list on."
                    },
                    "isExactMatch": {
                      "type": "boolean",
                      "description": "`false`: skip comments that contain a keyword. `true`: skip only comments equal to a keyword."
                    },
                    "keywords": {
                      "description": "Keywords that block the reply, for example `[\"admin\", \"giveaway\"]`.",
                      "type": "array",
                      "items": {
                        "type": "string"
                      }
                    }
                  },
                  "required": [
                    "isActive",
                    "isExactMatch",
                    "keywords"
                  ]
                },
                "condition": {
                  "type": "object",
                  "description": "Reply only to comments with one of these keywords. Ignored when `type` is `keyword`, because `keyword.values` already decides.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the condition on. With `false`, every comment that passes `exception` gets a reply."
                    },
                    "isExactMatch": {
                      "type": "boolean",
                      "description": "`false`: the text must contain a keyword. `true`: it must equal one."
                    },
                    "keywords": {
                      "description": "Keywords the text needs to get an answer.",
                      "type": "array",
                      "items": {
                        "type": "string"
                      }
                    }
                  },
                  "required": [
                    "isActive",
                    "isExactMatch",
                    "keywords"
                  ]
                },
                "delay": {
                  "type": "object",
                  "description": "Waits before replying, so replies do not arrive the same second as the comment.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the delay on."
                    },
                    "value": {
                      "type": "number",
                      "minimum": 0,
                      "maximum": 3600,
                      "description": "How long to wait, in seconds, up to 3600 (60 minutes). Values are rounded up to the next 10 seconds up to 60, and to the next minute above that. The dashboard offers 10 seconds ..."
                    },
                    "type": {
                      "type": "string",
                      "enum": [
                        "second",
                        "minute"
                      ],
                      "description": "Send `second`. The value is always read as seconds."
                    }
                  },
                  "required": [
                    "isActive",
                    "value",
                    "type"
                  ]
                },
                "limit": {
                  "type": "object",
                  "description": "Answers each person only once in a while: per post for comments, per account for DMs. When left out, the saved setting is kept.",
                  "properties": {
                    "isActive": {
                      "type": "boolean",
                      "description": "Turns the limit on."
                    },
                    "value": {
                      "type": "number",
                      "enum": [
                        3600,
                        21600,
                        86400,
                        604800,
                        2592000
                      ],
                      "description": "The period, in seconds, in which the same person is answered at most `count` times: 1 hour, 6 hours, 24 hours, 7 days, or 30 days. It starts at their first answer."
                    },
                    "count": {
                      "type": "number",
                      "minimum": 1,
                      "maximum": 100,
                      "description": "How many times the same person is answered within `value`, 1 to 100. Default 1. With 3, their 4th comment or message in the period is skipped."
                    }
                  },
                  "required": [
                    "isActive",
                    "value"
                  ]
                },
                "knowledgeIds": {
                  "description": "IDs of the knowledge the AI reads when `type` is `ai`, up to 5. When left out, the saved setting is kept.",
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                }
              },
              "required": [
                "isActive",
                "type",
                "text",
                "prompt",
                "isIncludeContentContext",
                "keyword",
                "condition",
                "delay"
              ]
            }
          },
          "required": [
            "delete",
            "reply",
            "like",
            "message",
            "chat",
            "story"
          ]
        }
      },
      "required": [
        "templateId",
        "name",
        "config"
      ]
    }
  },
  {
    "name": "repliz_delete_template_by_templateid",
    "description": "API Remove Template — (DELETE /public/template/{templateId}) — Delete an automation template. This endpoint is used to remove an automation template that is no longer needed. Parameters: - templateId (string) — The unique identifier of the ...",
    "method": "DELETE",
    "path": "/public/template/{templateId}",
    "pathParams": [
      "templateId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "templateId": {
          "type": "string",
          "description": "ID of the template, the `templateId` returned by Create Template or the `_id` from Get Template."
        }
      },
      "required": [
        "templateId"
      ]
    }
  },
  {
    "name": "repliz_get_account_facebook_authorize",
    "description": "API Authorize Facebook — (GET /public/account/facebook/authorize) — Initiate Facebook authorization process. This endpoint is used to redirect users to Facebook OAuth authorization page. After successful authorization, the user will be redirecte...",
    "method": "GET",
    "path": "/public/account/facebook/authorize",
    "pathParams": [],
    "queryParams": [
      "redirect"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "redirect": {
          "type": "string",
          "description": "The full URL of your page that the user is sent back to after they approve on Facebook, for example `https://app.example.com/oauth/facebook`. The `code` is added to it as a quer..."
        }
      },
      "required": [
        "redirect"
      ]
    }
  },
  {
    "name": "repliz_get_account_facebook_page",
    "description": "API Get Page Facebook — (GET /public/account/facebook/page) — Retrieve Facebook pages associated with the authorized account. This endpoint is used to fetch a list of pages that the user has access to. It requires an access token obtained ...",
    "method": "GET",
    "path": "/public/account/facebook/page",
    "pathParams": [],
    "queryParams": [
      "token",
      "nextToken"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "token": {
          "type": "string",
          "description": "Access token obtained from Exchange Facebook."
        },
        "nextToken": {
          "type": "string",
          "description": "nextToken for next page"
        }
      },
      "required": [
        "token"
      ]
    }
  },
  {
    "name": "repliz_create_account_facebook_exchange",
    "description": "API Exchange Facebook — (POST /public/account/facebook/exchange) — Exchange authorization code for an access token. This endpoint is used after the authorization step to convert the received code into a usable access token. Parameters: - code (...",
    "method": "POST",
    "path": "/public/account/facebook/exchange",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [
      [
        "code",
        "code"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "code": {
          "type": "string",
          "description": "The `code` query parameter from the URL the user was sent back to after approving on Facebook. Send it as it is. Send it from the same Repliz account that called Authorize, with..."
        }
      },
      "required": [
        "code"
      ]
    }
  },
  {
    "name": "repliz_create_account_facebook_connect",
    "description": "API Connect Facebook — (POST /public/account/facebook/connect) — Connect a Facebook page to the system. This endpoint is used to link a selected Facebook page into the platform using the page ID and access token. Body: - pageId (string) — The...",
    "method": "POST",
    "path": "/public/account/facebook/connect",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [
      [
        "pageId",
        "pageId"
      ],
      [
        "token",
        "token"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "pageId": {
          "type": "string",
          "description": "ID of the Facebook Page to connect, from Get Page Facebook. On reconnect it has to be the same Page, or the call returns `400`."
        },
        "token": {
          "type": "string",
          "description": "Access token received from Exchange Facebook."
        }
      },
      "required": [
        "pageId",
        "token"
      ]
    }
  },
  {
    "name": "repliz_create_account_facebook_connect_by_accountid",
    "description": "API Reconnect Facebook — (POST /public/account/facebook/connect/{accountId}) — Reconnect an existing Facebook account. This endpoint is used when a previously connected account needs to be reauthorized (e.g. expired token). It requires a new token and the ...",
    "method": "POST",
    "path": "/public/account/facebook/connect/{accountId}",
    "pathParams": [
      "accountId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "pageId",
        "pageId"
      ],
      [
        "token",
        "token"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "accountId": {
          "type": "string",
          "description": "ID of the account, the `_id` from Get Account."
        },
        "pageId": {
          "type": "string",
          "description": "ID of the Facebook Page to connect, from Get Page Facebook. On reconnect it has to be the same Page, or the call returns `400`."
        },
        "token": {
          "type": "string",
          "description": "Access token received from Exchange Facebook."
        }
      },
      "required": [
        "accountId",
        "pageId",
        "token"
      ]
    }
  },
  {
    "name": "repliz_get_account_instagram_authorize",
    "description": "API Authorize Instagram — (GET /public/account/instagram/authorize) — Initiate Instagram authorization process. This endpoint is used to redirect users to Instagram OAuth authorization page. After successful authorization, the user will be redirec...",
    "method": "GET",
    "path": "/public/account/instagram/authorize",
    "pathParams": [],
    "queryParams": [
      "redirect"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "redirect": {
          "type": "string",
          "description": "The full URL of your page that Instagram sends the user back to after they approve, for example `https://app.example.com/oauth/...`. The authorization `code` is added to it as a..."
        }
      },
      "required": [
        "redirect"
      ]
    }
  },
  {
    "name": "repliz_create_account_instagram_connect",
    "description": "API Connect Instagram — (POST /public/account/instagram/connect) — Connect an Instagram account to the system. This endpoint is used to complete the connection process using the authorization code obtained from the redirect callback. The system...",
    "method": "POST",
    "path": "/public/account/instagram/connect",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [
      [
        "code",
        "code"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "code": {
          "type": "string",
          "description": "The `code` query parameter from the URL Instagram redirected the user to. It works only once and expires soon, so send it right away. On reconnect the user has to sign in with t..."
        }
      },
      "required": [
        "code"
      ]
    }
  },
  {
    "name": "repliz_create_account_instagram_connect_by_accountid",
    "description": "API Reconnect Instagram — (POST /public/account/instagram/connect/{accountId}) — Reconnect an existing Instagram account. This endpoint is used when a previously connected account needs to be reauthorized (e.g. expired session). It requires a new authorizati...",
    "method": "POST",
    "path": "/public/account/instagram/connect/{accountId}",
    "pathParams": [
      "accountId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "code",
        "code"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "accountId": {
          "type": "string",
          "description": "ID of the account, the `_id` from Get Account."
        },
        "code": {
          "type": "string",
          "description": "The `code` query parameter from the URL Instagram redirected the user to. It works only once and expires soon, so send it right away. On reconnect the user has to sign in with t..."
        }
      },
      "required": [
        "accountId",
        "code"
      ]
    }
  },
  {
    "name": "repliz_get_account_instagram_unified_authorize",
    "description": "API Authorize Instagram Unified — (GET /public/account/instagram/unified/authorize) — Start turning on music and research for a connected Instagram account. Returns the Meta Business login URL. The user logs in with Facebook or Instagram and picks the Instagram a...",
    "method": "GET",
    "path": "/public/account/instagram/unified/authorize",
    "pathParams": [],
    "queryParams": [
      "accountId",
      "redirect"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "accountId": {
          "type": "string",
          "description": "ID of the connected Instagram account to turn music and research on for, the `_id` from Get Account. Send the same ID to Connect Instagram Unified."
        },
        "redirect": {
          "type": "string",
          "description": "The full URL of your page that Meta sends the user back to after they log in with Meta Business and pick the Instagram account. The authorization `code` is added to it as a quer..."
        }
      },
      "required": [
        "accountId",
        "redirect"
      ]
    }
  },
  {
    "name": "repliz_create_account_instagram_unified_connect_by_accountid",
    "description": "API Connect Instagram Unified — (POST /public/account/instagram/unified/connect/{accountId}) — Finish turning on music and research for the account. Send the `code` from the redirect. The account gets `additional.isUnified: true`. Call it again to reconnect them, for exam...",
    "method": "POST",
    "path": "/public/account/instagram/unified/connect/{accountId}",
    "pathParams": [
      "accountId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "code",
        "code"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "accountId": {
          "type": "string",
          "description": "ID of the account, the `_id` from Get Account."
        },
        "code": {
          "type": "string",
          "description": "The `code` query parameter from the URL the Meta Business login redirected the user to. It works only once and expires soon, so send it right away. The user has to pick this Ins..."
        }
      },
      "required": [
        "accountId",
        "code"
      ]
    }
  },
  {
    "name": "repliz_get_account_threads_authorize",
    "description": "API Authorize Threads — (GET /public/account/threads/authorize) — Initiate Threads authorization process. This endpoint is used to redirect users to Threads OAuth authorization page. After successful authorization, the user will be redirected ...",
    "method": "GET",
    "path": "/public/account/threads/authorize",
    "pathParams": [],
    "queryParams": [
      "redirect"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "redirect": {
          "type": "string",
          "description": "The full URL of your page that Threads sends the user back to after they approve, for example `https://app.example.com/oauth/...`. The authorization `code` is added to it as a q..."
        }
      },
      "required": [
        "redirect"
      ]
    }
  },
  {
    "name": "repliz_create_account_threads_connect",
    "description": "API Connect Threads — (POST /public/account/threads/connect) — Connect a Threads account to the system. This endpoint is used to complete the connection process using the authorization code obtained from the redirect callback. The system wi...",
    "method": "POST",
    "path": "/public/account/threads/connect",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [
      [
        "code",
        "code"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "code": {
          "type": "string",
          "description": "The `code` query parameter from the URL Threads redirected the user to. It works only once and expires soon, so send it right away. On reconnect the user has to sign in with the..."
        }
      },
      "required": [
        "code"
      ]
    }
  },
  {
    "name": "repliz_create_account_threads_connect_by_accountid",
    "description": "API Reconnect Threads — (POST /public/account/threads/connect/{accountId}) — Reconnect an existing Threads account. This endpoint is used when a previously connected account needs to be reauthorized (e.g. expired session). It requires a new authorization...",
    "method": "POST",
    "path": "/public/account/threads/connect/{accountId}",
    "pathParams": [
      "accountId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "code",
        "code"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "accountId": {
          "type": "string",
          "description": "ID of the account, the `_id` from Get Account."
        },
        "code": {
          "type": "string",
          "description": "The `code` query parameter from the URL Threads redirected the user to. It works only once and expires soon, so send it right away. On reconnect the user has to sign in with the..."
        }
      },
      "required": [
        "accountId",
        "code"
      ]
    }
  },
  {
    "name": "repliz_get_account_youtube_authorize",
    "description": "API Authorize YouTube — (GET /public/account/youtube/authorize) — Initiate YouTube authorization process. This endpoint is used to redirect users to Google OAuth authorization page for YouTube access. After successful authorization, the user w...",
    "method": "GET",
    "path": "/public/account/youtube/authorize",
    "pathParams": [],
    "queryParams": [
      "redirect"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "redirect": {
          "type": "string",
          "description": "The full URL of your page that Google sends the user back to after they approve, for example `https://app.example.com/oauth/...`. The authorization `code` is added to it as a qu..."
        }
      },
      "required": [
        "redirect"
      ]
    }
  },
  {
    "name": "repliz_get_account_youtube_channel",
    "description": "API Get Channel YouTube — (GET /public/account/youtube/channel) — Retrieve YouTube channels associated with the authorized account. This endpoint is used to fetch a list of channels that the user has access to. It requires an access token obta...",
    "method": "GET",
    "path": "/public/account/youtube/channel",
    "pathParams": [],
    "queryParams": [
      "token"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "token": {
          "type": "string",
          "description": "Access token obtained from Exchange YouTube."
        }
      },
      "required": [
        "token"
      ]
    }
  },
  {
    "name": "repliz_create_account_youtube_exchange",
    "description": "API Exchange YouTube — (POST /public/account/youtube/exchange) — Exchange authorization code for an access token. This endpoint is used after the authorization step to convert the received code into a usable access token. Parameters: - code (...",
    "method": "POST",
    "path": "/public/account/youtube/exchange",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [
      [
        "code",
        "code"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "code": {
          "type": "string",
          "description": "The `code` query parameter from the URL Google redirected the user to. It works only once and expires soon, so send it right away. Send it from the same Repliz account that call..."
        }
      },
      "required": [
        "code"
      ]
    }
  },
  {
    "name": "repliz_create_account_youtube_connect",
    "description": "API Connect YouTube — (POST /public/account/youtube/connect) — Connect a YouTube channel to the system. This endpoint is used to link a selected YouTube channel using the channel ID and access token. Body: - channelId (string) — The selecte...",
    "method": "POST",
    "path": "/public/account/youtube/connect",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [
      [
        "channelId",
        "channelId"
      ],
      [
        "token",
        "token"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "channelId": {
          "type": "string",
          "description": "ID of the YouTube channel to connect, from Get Channel YouTube. On reconnect it has to be the same channel, or the call returns `400`."
        },
        "token": {
          "type": "string",
          "description": "Access token received from Exchange YouTube."
        }
      },
      "required": [
        "channelId",
        "token"
      ]
    }
  },
  {
    "name": "repliz_create_account_youtube_connect_by_accountid",
    "description": "API Reconnect YouTube — (POST /public/account/youtube/connect/{accountId}) — Reconnect an existing YouTube account. This endpoint is used when a previously connected account needs to be reauthorized (e.g. expired token). It requires a new token and the s...",
    "method": "POST",
    "path": "/public/account/youtube/connect/{accountId}",
    "pathParams": [
      "accountId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "channelId",
        "channelId"
      ],
      [
        "token",
        "token"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "accountId": {
          "type": "string",
          "description": "ID of the account, the `_id` from Get Account."
        },
        "channelId": {
          "type": "string",
          "description": "ID of the YouTube channel to connect, from Get Channel YouTube. On reconnect it has to be the same channel, or the call returns `400`."
        },
        "token": {
          "type": "string",
          "description": "Access token received from Exchange YouTube."
        }
      },
      "required": [
        "accountId",
        "channelId",
        "token"
      ]
    }
  },
  {
    "name": "repliz_get_account_linkedin_authorize",
    "description": "API Authorize LinkedIn — (GET /public/account/linkedin/authorize) — Initiate LinkedIn authorization process. This endpoint is used to redirect users to LinkedIn OAuth authorization page. After successful authorization, the user will be redirecte...",
    "method": "GET",
    "path": "/public/account/linkedin/authorize",
    "pathParams": [],
    "queryParams": [
      "redirect"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "redirect": {
          "type": "string",
          "description": "The full URL of your page that LinkedIn sends the user back to after they approve, for example `https://app.example.com/oauth/...`. The authorization `code` is added to it as a ..."
        }
      },
      "required": [
        "redirect"
      ]
    }
  },
  {
    "name": "repliz_get_account_linkedin_organization",
    "description": "API Get Organization LinkedIn — (GET /public/account/linkedin/organization) — Retrieve LinkedIn organizations associated with the authorized account. This endpoint is used to fetch a list of organizations that the user has access to. It requires an access...",
    "method": "GET",
    "path": "/public/account/linkedin/organization",
    "pathParams": [],
    "queryParams": [
      "token"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "token": {
          "type": "string",
          "description": "Access token obtained from Exchange LinkedIn."
        }
      },
      "required": [
        "token"
      ]
    }
  },
  {
    "name": "repliz_create_account_linkedin_exchange",
    "description": "API Exchange LinkedIn — (POST /public/account/linkedin/exchange) — Exchange authorization code for an access token. This endpoint is used after the authorization step to convert the received code into a usable access token. Parameters: - code (...",
    "method": "POST",
    "path": "/public/account/linkedin/exchange",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [
      [
        "code",
        "code"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "code": {
          "type": "string",
          "description": "The `code` query parameter from the URL LinkedIn redirected the user to. It works only once and expires soon, so send it right away. Send it from the same Repliz account that ca..."
        }
      },
      "required": [
        "code"
      ]
    }
  },
  {
    "name": "repliz_create_account_linkedin_connect",
    "description": "API Connect LinkedIn — (POST /public/account/linkedin/connect) — Connect a LinkedIn organization to the system. This endpoint is used to link a selected LinkedIn organization using the organization ID and access token. Body: - organizationId ...",
    "method": "POST",
    "path": "/public/account/linkedin/connect",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [
      [
        "organizationId",
        "organizationId"
      ],
      [
        "token",
        "token"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "organizationId": {
          "type": "string",
          "description": "The `id` from Get Organization LinkedIn: `urn:li:organization:...` for an organization, or `urn:li:person:...` for a personal account. On reconnect it has to be the same one, or..."
        },
        "token": {
          "type": "string",
          "description": "Access token received from Exchange LinkedIn."
        }
      },
      "required": [
        "organizationId",
        "token"
      ]
    }
  },
  {
    "name": "repliz_create_account_linkedin_connect_by_accountid",
    "description": "API Reconnect LinkedIn — (POST /public/account/linkedin/connect/{accountId}) — Reconnect an existing LinkedIn account. This endpoint is used when a previously connected account needs to be reauthorized (e.g. expired token). It requires a new token and the ...",
    "method": "POST",
    "path": "/public/account/linkedin/connect/{accountId}",
    "pathParams": [
      "accountId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "organizationId",
        "organizationId"
      ],
      [
        "token",
        "token"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "accountId": {
          "type": "string",
          "description": "ID of the account, the `_id` from Get Account."
        },
        "organizationId": {
          "type": "string",
          "description": "The `id` from Get Organization LinkedIn: `urn:li:organization:...` for an organization, or `urn:li:person:...` for a personal account. On reconnect it has to be the same one, or..."
        },
        "token": {
          "type": "string",
          "description": "Access token received from Exchange LinkedIn."
        }
      },
      "required": [
        "accountId",
        "organizationId",
        "token"
      ]
    }
  },
  {
    "name": "repliz_get_account_tiktok_authorize",
    "description": "API Authorize TikTok — (GET /public/account/tiktok/authorize) — Initiate TikTok authorization process. This endpoint is used to redirect users to TikTok OAuth authorization page. After successful authorization, the user will be redirected ba...",
    "method": "GET",
    "path": "/public/account/tiktok/authorize",
    "pathParams": [],
    "queryParams": [
      "redirect"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "redirect": {
          "type": "string",
          "description": "The full URL of your page that TikTok sends the user back to after they approve, for example `https://app.example.com/oauth/...`. The authorization `code` is added to it as a qu..."
        }
      },
      "required": [
        "redirect"
      ]
    }
  },
  {
    "name": "repliz_create_account_tiktok_connect",
    "description": "API Connect TikTok — (POST /public/account/tiktok/connect) — Connect a TikTok account to the system. This endpoint is used to complete the connection process using the authorization code obtained from the redirect callback. The system wil...",
    "method": "POST",
    "path": "/public/account/tiktok/connect",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [
      [
        "code",
        "code"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "code": {
          "type": "string",
          "description": "The `code` query parameter from the URL TikTok redirected the user to. It works only once and expires soon, so send it right away. On reconnect the user has to sign in with the ..."
        }
      },
      "required": [
        "code"
      ]
    }
  },
  {
    "name": "repliz_create_account_tiktok_connect_by_accountid",
    "description": "API Reconnect TikTok — (POST /public/account/tiktok/connect/{accountId}) — Reconnect an existing TikTok account. This endpoint is used when a previously connected account needs to be reauthorized (e.g. expired session). It requires a new authorization ...",
    "method": "POST",
    "path": "/public/account/tiktok/connect/{accountId}",
    "pathParams": [
      "accountId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "code",
        "code"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "accountId": {
          "type": "string",
          "description": "ID of the account, the `_id` from Get Account."
        },
        "code": {
          "type": "string",
          "description": "The `code` query parameter from the URL TikTok redirected the user to. It works only once and expires soon, so send it right away. On reconnect the user has to sign in with the ..."
        }
      },
      "required": [
        "accountId",
        "code"
      ]
    }
  },
  {
    "name": "repliz_get_account_shopee_authorize",
    "description": "API Authorize Shopee — (GET /public/account/shopee/authorize) — Initiate Shopee authorization process. This endpoint is used to redirect users to Shopee authorization page. After successful authorization, the user will be redirected back to ...",
    "method": "GET",
    "path": "/public/account/shopee/authorize",
    "pathParams": [],
    "queryParams": [
      "redirect"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "redirect": {
          "type": "string",
          "description": "The full URL of your page that Shopee sends the user back to after they approve, for example `https://app.example.com/oauth/...`. The authorization `code` is added to it as a qu..."
        }
      },
      "required": [
        "redirect"
      ]
    }
  },
  {
    "name": "repliz_create_account_shopee_connect",
    "description": "API Connect Shopee — (POST /public/account/shopee/connect) — Connect a Shopee account to the system. This endpoint is used to complete the connection process using the authorization code obtained from the redirect callback. The system wil...",
    "method": "POST",
    "path": "/public/account/shopee/connect",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [
      [
        "code",
        "code"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "code": {
          "type": "string",
          "description": "The `code` query parameter from the URL the user was sent back to after approving on Shopee. It already holds the shop ID, so send it as it is. On reconnect the user has to sign..."
        }
      },
      "required": [
        "code"
      ]
    }
  },
  {
    "name": "repliz_create_account_shopee_connect_by_accountid",
    "description": "API Reconnect Shopee — (POST /public/account/shopee/connect/{accountId}) — Reconnect an existing Shopee account. This endpoint is used when a previously connected account needs to be reauthorized (e.g. expired session). It requires a new authorization ...",
    "method": "POST",
    "path": "/public/account/shopee/connect/{accountId}",
    "pathParams": [
      "accountId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "code",
        "code"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "accountId": {
          "type": "string",
          "description": "ID of the account, the `_id` from Get Account."
        },
        "code": {
          "type": "string",
          "description": "The `code` query parameter from the URL the user was sent back to after approving on Shopee. It already holds the shop ID, so send it as it is. On reconnect the user has to sign..."
        }
      },
      "required": [
        "accountId",
        "code"
      ]
    }
  },
  {
    "name": "repliz_get_account_twitter_authorize",
    "description": "API Authorize Twitter — (GET /public/account/twitter/authorize) — Initiate Twitter authorization process. This endpoint is used to redirect users to the Twitter OAuth authorization page. After successful authorization, the user will be redirec...",
    "method": "GET",
    "path": "/public/account/twitter/authorize",
    "pathParams": [],
    "queryParams": [
      "redirect"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "redirect": {
          "type": "string",
          "description": "The full URL of your page that X sends the user back to after they approve, for example `https://app.example.com/oauth/...`. The authorization `code` is added to it as a query p..."
        }
      },
      "required": [
        "redirect"
      ]
    }
  },
  {
    "name": "repliz_create_account_twitter_connect",
    "description": "API Connect Twitter — (POST /public/account/twitter/connect) — Connect a Twitter account to the system. This endpoint is used to complete the connection process using the authorization code obtained from the redirect callback. The system wi...",
    "method": "POST",
    "path": "/public/account/twitter/connect",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [
      [
        "code",
        "code"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "code": {
          "type": "string",
          "description": "The `code` query parameter from the URL X redirected the user to. It works only once and expires soon, so send it right away. On reconnect the user has to sign in with the same ..."
        }
      },
      "required": [
        "code"
      ]
    }
  },
  {
    "name": "repliz_create_account_twitter_connect_by_accountid",
    "description": "API Reconnect Twitter — (POST /public/account/twitter/connect/{accountId}) — Reconnect an existing Twitter account. This endpoint is used when a previously connected account needs to be reauthorized (e.g. expired session). It requires a new authorization...",
    "method": "POST",
    "path": "/public/account/twitter/connect/{accountId}",
    "pathParams": [
      "accountId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "code",
        "code"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "accountId": {
          "type": "string",
          "description": "ID of the account, the `_id` from Get Account."
        },
        "code": {
          "type": "string",
          "description": "The `code` query parameter from the URL X redirected the user to. It works only once and expires soon, so send it right away. On reconnect the user has to sign in with the same ..."
        }
      },
      "required": [
        "accountId",
        "code"
      ]
    }
  },
  {
    "name": "repliz_get_account_whatsapp_session",
    "description": "API Get Session WhatsApp — (GET /public/account/whatsapp/session) — Retrieve the status and information of a WhatsApp session. This endpoint is used to check an existing WhatsApp session using its session token. It can be used to determine wheth...",
    "method": "GET",
    "path": "/public/account/whatsapp/session",
    "pathParams": [],
    "queryParams": [
      "token"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "token": {
          "type": "string",
          "description": "Session token returned by Create Session WhatsApp."
        }
      },
      "required": [
        "token"
      ]
    }
  },
  {
    "name": "repliz_create_account_whatsapp_session",
    "description": "API Create Session WhatsApp — (POST /public/account/whatsapp/session) — Create a new WhatsApp session. This endpoint is used to initialize a new WhatsApp session that can be used to authenticate and connect a WhatsApp account. Response: - Returns th...",
    "method": "POST",
    "path": "/public/account/whatsapp/session",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {}
    }
  },
  {
    "name": "repliz_create_account_whatsapp_connect",
    "description": "API Connect WhatsApp — (POST /public/account/whatsapp/connect) — Connect a WhatsApp account using an existing session. This endpoint is used to complete the connection of a new WhatsApp account using a valid WhatsApp session. Body: - token (s...",
    "method": "POST",
    "path": "/public/account/whatsapp/connect",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [
      [
        "token",
        "token"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "token": {
          "type": "string",
          "description": "Session token returned by Create Session WhatsApp, after Get Session WhatsApp reports `isConnected: true`. On reconnect the same number has to scan the QR code, or the call retu..."
        }
      },
      "required": [
        "token"
      ]
    }
  },
  {
    "name": "repliz_create_account_whatsapp_connect_by_accountid",
    "description": "API Reconnect WhatsApp — (POST /public/account/whatsapp/connect/{accountId}) — Reconnect an existing WhatsApp account using a new session. This endpoint is used to reconnect a previously connected WhatsApp account when its existing session needs to be repl...",
    "method": "POST",
    "path": "/public/account/whatsapp/connect/{accountId}",
    "pathParams": [
      "accountId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "token",
        "token"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "accountId": {
          "type": "string",
          "description": "ID of the account, the `_id` from Get Account."
        },
        "token": {
          "type": "string",
          "description": "Session token returned by Create Session WhatsApp, after Get Session WhatsApp reports `isConnected: true`. On reconnect the same number has to scan the QR code, or the call retu..."
        }
      },
      "required": [
        "accountId",
        "token"
      ]
    }
  },
  {
    "name": "repliz_get_account_telegram_session",
    "description": "API Get Session Telegram — (GET /public/account/telegram/session) — Retrieve the status and information of a Telegram session. This endpoint is used to check an existing Telegram session using its session token. Poll it after creating a session:...",
    "method": "GET",
    "path": "/public/account/telegram/session",
    "pathParams": [],
    "queryParams": [
      "token"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "token": {
          "type": "string",
          "description": "Session token returned by Create Session Telegram."
        }
      },
      "required": [
        "token"
      ]
    }
  },
  {
    "name": "repliz_create_account_telegram_session",
    "description": "API Create Session Telegram — (POST /public/account/telegram/session) — Create a new Telegram session. This endpoint is used to initialize a new Telegram session that can be used to authenticate and connect a Telegram account. Response: - Returns th...",
    "method": "POST",
    "path": "/public/account/telegram/session",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {}
    }
  },
  {
    "name": "repliz_create_account_telegram_session_password",
    "description": "API Password Session Telegram — (POST /public/account/telegram/session/password) — Finish the login of a Telegram account with two step verification. This endpoint is only valid while the session returns isPasswordRequired true. Body: - token (string) — The Te...",
    "method": "POST",
    "path": "/public/account/telegram/session/password",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [
      [
        "token",
        "token"
      ],
      [
        "password",
        "password"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "token": {
          "type": "string",
          "description": "Session token returned by Create Session Telegram."
        },
        "password": {
          "type": "string",
          "description": "The Two-Step Verification password of the Telegram account."
        }
      },
      "required": [
        "token",
        "password"
      ]
    }
  },
  {
    "name": "repliz_create_account_telegram_connect",
    "description": "API Connect Telegram — (POST /public/account/telegram/connect) — Connect a Telegram account using an existing session. This endpoint is used to complete the connection of a new Telegram account using a valid Telegram session. Body: - token (s...",
    "method": "POST",
    "path": "/public/account/telegram/connect",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [
      [
        "token",
        "token"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "token": {
          "type": "string",
          "description": "Session token returned by Create Session Telegram, after Get Session Telegram reports `isConnected: true`. On reconnect the same Telegram account has to scan the QR code, or the..."
        }
      },
      "required": [
        "token"
      ]
    }
  },
  {
    "name": "repliz_create_account_telegram_connect_by_accountid",
    "description": "API Reconnect Telegram — (POST /public/account/telegram/connect/{accountId}) — Reconnect an existing Telegram account using a new session. This endpoint is used to reconnect a previously connected Telegram account when its existing session needs to be repl...",
    "method": "POST",
    "path": "/public/account/telegram/connect/{accountId}",
    "pathParams": [
      "accountId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "token",
        "token"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "accountId": {
          "type": "string",
          "description": "ID of the account, the `_id` from Get Account."
        },
        "token": {
          "type": "string",
          "description": "Session token returned by Create Session Telegram, after Get Session Telegram reports `isConnected: true`. On reconnect the same Telegram account has to scan the QR code, or the..."
        }
      },
      "required": [
        "accountId",
        "token"
      ]
    }
  },
  {
    "name": "repliz_get_account_pinterest_authorize",
    "description": "API Authorize Pinterest — (GET /public/account/pinterest/authorize) — Initiate Pinterest authorization process. This endpoint is used to redirect users to the Pinterest OAuth authorization page. After successful authorization, the user will be red...",
    "method": "GET",
    "path": "/public/account/pinterest/authorize",
    "pathParams": [],
    "queryParams": [
      "redirect"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "redirect": {
          "type": "string",
          "description": "The full URL of your page that Pinterest sends the user back to after they approve, for example `https://app.example.com/oauth/...`. The authorization `code` is added to it as a..."
        }
      },
      "required": [
        "redirect"
      ]
    }
  },
  {
    "name": "repliz_create_account_pinterest_connect",
    "description": "API Connect Pinterest — (POST /public/account/pinterest/connect) — Connect a Pinterest account to the system. This endpoint is used to complete the connection process using the authorization code obtained from the redirect callback. The system ...",
    "method": "POST",
    "path": "/public/account/pinterest/connect",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [
      [
        "code",
        "code"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "code": {
          "type": "string",
          "description": "The `code` query parameter from the URL Pinterest redirected the user to. It works only once and expires soon, so send it right away. On reconnect the user has to sign in with t..."
        }
      },
      "required": [
        "code"
      ]
    }
  },
  {
    "name": "repliz_create_account_pinterest_connect_by_accountid",
    "description": "API Reconnect Pinterest — (POST /public/account/pinterest/connect/{accountId}) — Reconnect an existing Pinterest account. This endpoint is used when a previously connected account needs to be reauthorized (e.g. expired session). It requires a new authorizati...",
    "method": "POST",
    "path": "/public/account/pinterest/connect/{accountId}",
    "pathParams": [
      "accountId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "code",
        "code"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "accountId": {
          "type": "string",
          "description": "ID of the account, the `_id` from Get Account."
        },
        "code": {
          "type": "string",
          "description": "The `code` query parameter from the URL Pinterest redirected the user to. It works only once and expires soon, so send it right away. On reconnect the user has to sign in with t..."
        }
      },
      "required": [
        "accountId",
        "code"
      ]
    }
  },
  {
    "name": "repliz_get_account_google_business_authorize",
    "description": "API Authorize Business Profile — (GET /public/account/google-business/authorize) — Start connecting a Business Profile location. Returns the URL of the Google sign-in page. Open it for the user: they sign in with the Google account that manages the Business Pr...",
    "method": "GET",
    "path": "/public/account/google-business/authorize",
    "pathParams": [],
    "queryParams": [
      "redirect"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "redirect": {
          "type": "string",
          "description": "The full URL of your page that Google sends the user back to after they approve, for example `https://app.example.com/oauth/...`. The authorization `code` is added to it as a qu..."
        }
      },
      "required": [
        "redirect"
      ]
    }
  },
  {
    "name": "repliz_get_account_google_business_location",
    "description": "API Get Location Business Profile — (GET /public/account/google-business/location) — List the Business Profile locations the Google login manages. Only verified locations are listed, because Google lets apps post and reply to reviews only on those. An empty list...",
    "method": "GET",
    "path": "/public/account/google-business/location",
    "pathParams": [],
    "queryParams": [
      "token"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "token": {
          "type": "string",
          "description": "Access token obtained from Exchange Business Profile."
        }
      },
      "required": [
        "token"
      ]
    }
  },
  {
    "name": "repliz_create_account_google_business_exchange",
    "description": "API Exchange Business Profile — (POST /public/account/google-business/exchange) — Exchange the code from the redirect for an access token. The code works once and must come from the same Repliz account that called Authorize Business Profile. Body: - code (str...",
    "method": "POST",
    "path": "/public/account/google-business/exchange",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [
      [
        "code",
        "code"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "code": {
          "type": "string",
          "description": "The `code` query parameter from the URL Google redirected the user to. It works only once and expires soon, so send it right away. Send it from the same Repliz account that call..."
        }
      },
      "required": [
        "code"
      ]
    }
  },
  {
    "name": "repliz_create_account_google_business_connect",
    "description": "API Connect Business Profile — (POST /public/account/google-business/connect) — Connect one Business Profile location as a Repliz account. Each location is its own account. Connecting turns on review notifications for the Business Profile account, so new an...",
    "method": "POST",
    "path": "/public/account/google-business/connect",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [
      [
        "locationId",
        "locationId"
      ],
      [
        "token",
        "token"
      ],
      [
        "accountId",
        "accountId"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "locationId": {
          "type": "string",
          "description": "ID of the Business Profile location, the `id` from Get Location Business Profile. On reconnect it has to be the same location, or the call returns `400`."
        },
        "token": {
          "type": "string",
          "description": "Access token received from Exchange Business Profile."
        },
        "accountId": {
          "type": "string",
          "description": "ID of the Business Profile account that holds the location, the `accountId` of the location in Get Location Business Profile."
        }
      },
      "required": [
        "locationId",
        "token",
        "accountId"
      ]
    }
  },
  {
    "name": "repliz_create_account_google_business_connect_by_accountid",
    "description": "API Reconnect Business Profile — (POST /public/account/google-business/connect/{accountId}) — Reconnect a Business Profile account, for example after the user removed Repliz's access in their Google account. It has to be the same location, or the call returns 400. Parame...",
    "method": "POST",
    "path": "/public/account/google-business/connect/{accountId}",
    "pathParams": [
      "accountId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "locationId",
        "locationId"
      ],
      [
        "token",
        "token"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "accountId": {
          "type": "string",
          "description": "ID of the account, the `_id` from Get Account."
        },
        "locationId": {
          "type": "string",
          "description": "ID of the Business Profile location, the `id` from Get Location Business Profile. On reconnect it has to be the same location, or the call returns `400`."
        },
        "token": {
          "type": "string",
          "description": "Access token received from Exchange Business Profile."
        }
      },
      "required": [
        "accountId",
        "locationId",
        "token"
      ]
    }
  },
  {
    "name": "repliz_get_storage_statistic",
    "description": "API Get Statistic Storage — (GET /public/storage/statistic) — Retrieve storage usage statistics. This endpoint is used to get information about the current storage usage, including the total number of files, used storage space, and remaini...",
    "method": "GET",
    "path": "/public/storage/statistic",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {}
    }
  },
  {
    "name": "repliz_get_storage_folder",
    "description": "API Get Folder Storage — (GET /public/storage/folder) — Retrieve every storage folder. Folders group files, for example one folder per brand or per social media account. They only live in Repliz: moving a file never changes its URL o...",
    "method": "GET",
    "path": "/public/storage/folder",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {}
    }
  },
  {
    "name": "repliz_create_storage_folder",
    "description": "API Create Folder Storage — (POST /public/storage/folder) — Create a storage folder. Body: - name (string) — Name of the folder, unique and case-insensitive Response: - Returns the new folder",
    "method": "POST",
    "path": "/public/storage/folder",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [
      [
        "name",
        "name"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "name": {
          "type": "string",
          "maxLength": 50,
          "description": "Name of the folder, up to 50 characters. Spaces at the ends are removed, and the name has to be unique, case-insensitive. A user can have up to 100 folders."
        }
      },
      "required": [
        "name"
      ]
    }
  },
  {
    "name": "repliz_update_storage_folder_by_folderid",
    "description": "API Update Folder Storage — (PUT /public/storage/folder/{folderId}) — Rename a storage folder. Parameters: - folderId (string) — The unique identifier of the folder Body: - name (string) — New name of the folder Response: - Returns the updated folder",
    "method": "PUT",
    "path": "/public/storage/folder/{folderId}",
    "pathParams": [
      "folderId"
    ],
    "queryParams": [],
    "bodyParams": [
      [
        "name",
        "name"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "folderId": {
          "type": "string",
          "description": "ID of the folder, the `_id` from Get Folder."
        },
        "name": {
          "type": "string",
          "maxLength": 50,
          "description": "New name of the folder, up to 50 characters and unique, case-insensitive."
        }
      },
      "required": [
        "folderId",
        "name"
      ]
    }
  },
  {
    "name": "repliz_delete_storage_folder_by_folderid",
    "description": "API Remove Folder Storage — (DELETE /public/storage/folder/{folderId}) — Delete a storage folder. The files in the folder are kept and moved out of it. Parameters: - folderId (string) — The unique identifier of the folder Response: - No content is re...",
    "method": "DELETE",
    "path": "/public/storage/folder/{folderId}",
    "pathParams": [
      "folderId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "folderId": {
          "type": "string",
          "description": "ID of the folder, the `_id` from Get Folder."
        }
      },
      "required": [
        "folderId"
      ]
    }
  },
  {
    "name": "repliz_get_storage_file",
    "description": "API Get File Storage — (GET /public/storage/file) — Retrieve a list of uploaded files. This endpoint is used to fetch files stored in your storage. It supports pagination and optional search by filename. Parameters: - page (numbe...",
    "method": "GET",
    "path": "/public/storage/file",
    "pathParams": [],
    "queryParams": [
      "page",
      "limit",
      "search",
      "folderId"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "page": {
          "minimum": 1,
          "type": "number",
          "description": "Page to return, starting from `1`. Files are sorted newest first."
        },
        "limit": {
          "minimum": 1,
          "maximum": 100,
          "type": "number",
          "description": "Items per page, for example `20`. The response says how many pages there are in `totalPages`."
        },
        "search": {
          "type": "string",
          "description": "Matches the file name, case-insensitive."
        },
        "folderId": {
          "type": "string",
          "description": "Only files in this folder, the `_id` from Get Folder. Send `none` for files that are not in a folder. Leave empty for all files."
        }
      },
      "required": [
        "page",
        "limit"
      ]
    }
  },
  {
    "name": "repliz_get_storage_file_by_fileid",
    "description": "API Get One File Storage — (GET /public/storage/file/{fileId}) — Retrieve detailed information of a specific file. This endpoint is used to fetch complete information about a stored file. Parameters: - fileId (string) — The unique identifier ...",
    "method": "GET",
    "path": "/public/storage/file/{fileId}",
    "pathParams": [
      "fileId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "fileId": {
          "type": "string",
          "description": "ID of the file, the `id` returned by Init File or the `_id` from Get File."
        }
      },
      "required": [
        "fileId"
      ]
    }
  },
  {
    "name": "repliz_delete_storage_file_by_fileid",
    "description": "API Remove File Storage — (DELETE /public/storage/file/{fileId}) — Delete a stored file. This endpoint is used to permanently remove a file from storage. Parameters: - fileId (string) — The unique identifier of the file Response: - No content i...",
    "method": "DELETE",
    "path": "/public/storage/file/{fileId}",
    "pathParams": [
      "fileId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "fileId": {
          "type": "string",
          "description": "ID of the file, the `id` returned by Init File or the `_id` from Get File."
        }
      },
      "required": [
        "fileId"
      ]
    }
  },
  {
    "name": "repliz_create_storage_file_init",
    "description": "API Init File Storage — (POST /public/storage/file/init) — Initialize a file upload. This endpoint is used before uploading a file to storage. Provide the filename, file size, and MIME type to create an upload session. Body: - filename ...",
    "method": "POST",
    "path": "/public/storage/file/init",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [
      [
        "filename",
        "filename"
      ],
      [
        "size",
        "size"
      ],
      [
        "mimetype",
        "mimetype"
      ],
      [
        "folderId",
        "folderId"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "filename": {
          "type": "string",
          "description": "Name of the file, with its extension, for example `repliz-demo.mp4`. It becomes the last part of the file URL and is what Get File searches."
        },
        "size": {
          "type": "number",
          "description": "Size of the file in bytes. It has to fit in the free space from Get Statistic, or the call returns `402`. The real size is read again by Complete File."
        },
        "mimetype": {
          "type": "string",
          "description": "MIME type of the file, for example `video/mp4` or `image/png`. Send the same value as the `Content-Type` header of the upload."
        },
        "folderId": {
          "type": "string",
          "description": "Folder to put the file in, the `_id` from Get Folder. Leave it out to keep the file outside any folder."
        }
      },
      "required": [
        "filename",
        "size",
        "mimetype"
      ]
    }
  },
  {
    "name": "repliz_create_storage_file_by_fileid_complete",
    "description": "API Complete File Storage — (POST /public/storage/file/{fileId}/complete) — Complete a file upload. This endpoint is used after the file has been successfully uploaded to storage. It finalizes the upload process and makes the file available for use. Par...",
    "method": "POST",
    "path": "/public/storage/file/{fileId}/complete",
    "pathParams": [
      "fileId"
    ],
    "queryParams": [],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "fileId": {
          "type": "string",
          "description": "ID of the file, the `id` returned by Init File or the `_id` from Get File."
        }
      },
      "required": [
        "fileId"
      ]
    }
  },
  {
    "name": "repliz_update_storage_file_folder",
    "description": "API Move Files Storage — (PUT /public/storage/file/folder) — Move files into a folder or out of their folder. The file URLs stay the same. Body: - fileIds (string[]) — Files to move - folderId (string, optional) — Target folder, or null t...",
    "method": "PUT",
    "path": "/public/storage/file/folder",
    "pathParams": [],
    "queryParams": [],
    "bodyParams": [
      [
        "fileIds",
        "fileIds"
      ],
      [
        "folderId",
        "folderId"
      ]
    ],
    "hasBody": true,
    "inputSchema": {
      "type": "object",
      "properties": {
        "fileIds": {
          "maxItems": 100,
          "description": "IDs of the files to move, from 1 to 100.",
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        "folderId": {
          "type": "string",
          "description": "Folder to move the files into, the `_id` from Get Folder. Send `null` or leave it out to take the files out of their folder."
        }
      },
      "required": [
        "fileIds"
      ]
    }
  },
  {
    "name": "repliz_delete_storage_file_mass",
    "description": "API Remove Files Storage — (DELETE /public/storage/file/mass) — Delete multiple files. This endpoint is used to remove multiple files at once so they will not be executed. Parameters: - fileIds (string[]) — Array of file identifiers to be re...",
    "method": "DELETE",
    "path": "/public/storage/file/mass",
    "pathParams": [],
    "queryParams": [
      "fileIds"
    ],
    "bodyParams": [],
    "hasBody": false,
    "inputSchema": {
      "type": "object",
      "properties": {
        "fileIds": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "IDs of the files to remove, at least one, sent as `fileIds[]=ID`."
        }
      },
      "required": [
        "fileIds"
      ]
    }
  }
];
