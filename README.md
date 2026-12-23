# n8n-nodes-prosper-social

This is an n8n community node. It lets you use [Prosper Social](https://prosper-social.com) in your n8n workflows.

Prosper Social is a creator platform to publish posts, articles, newsletters and podcasts, grow an audience and earn from paid subscriptions and tips.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/sustainable-use-license/) workflow automation platform.

- [Installation](#installation)
- [Credentials](#credentials)
- [Operations](#operations)
- [Trigger events](#trigger-events)
- [Compatibility](#compatibility)
- [Usage](#usage)
- [Resources](#resources)

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation, and search for `n8n-nodes-prosper-social`.

## Credentials

You need a Prosper Social API key.

1. Sign in to [Prosper Social](https://prosper-social.com) and open **Studio › API**.
2. Create a key. Two-factor authentication must be enabled on your account.
   - **Lecture seule** (read only) is enough to list your content, subscribers and statistics, and to use the trigger.
   - **Brouillons seulement** (drafts only) can only create drafts.
   - **Abonnés et brouillons** (subscribers and drafts) does all of this and can add subscribers.
3. In n8n, create a **Prosper Social API** credential and paste the key. n8n tests it automatically.

You can revoke a key at any time from **Studio › API**.

## Operations

| Resource | Operation | Description |
|---|---|---|
| Account | Get | Get the account linked to the API key |
| Article | Create Draft | Create an article draft. Drafts are never published automatically: you review and publish them in Prosper Social |
| Article | Get Many | Get your published articles |
| Paid Subscription | Get Many | Get your active paid subscriptions |
| Post | Get Many | Get your published posts |
| Statistic | Get | Get your key statistics for the last 7 or 30 days |
| Subscriber | Create | Add a person to your subscribers (write key required) |
| Subscriber | Get Many | Get your subscribers |

All list operations support **Return All** and **Limit** (up to 50 results per page).

The **Prosper Social** node can also be used as a tool by n8n AI agents.

## Trigger events

The **Prosper Social Trigger** node starts a workflow as soon as an event happens. The webhook is created in Prosper Social when the workflow is activated, and deleted when it is deactivated.

| Event | When it fires |
|---|---|
| Article Published | You publish an article |
| Comment Created | Someone comments on one of your posts or articles |
| Paid Subscription Ended | A paid subscription stops being active |
| Paid Subscription Started | A paid subscription becomes active |
| Post Published | You publish a post |
| Subscriber Added | Someone subscribes to you |
| Subscriber Removed | A subscriber leaves |
| Tip Received | You receive a tip or a donation |

Each event is delivered as JSON with three fields: `event`, `created_at` and `data` (the details of the subscriber, content or payment).

## Compatibility

Built and tested with n8n 3.4. The node has no runtime dependencies.

## Usage

Example workflows:

- Send a welcome email or a Slack message when a new subscriber arrives.
- Add every new paid subscriber to your CRM or a Google Sheet.
- Turn your notes, an RSS feed or an AI agent output into Prosper Social article drafts.
- Post a weekly summary of your statistics to your team channel.

Prosper Social applies rate limits to protect the platform: 60 requests per minute and 5,000 per day per API key, and up to 100 drafts per day.

## Resources

- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)
- [Prosper Social](https://prosper-social.com)
- [Prosper Social help center](https://hub.prosper-social.com)

## License

[MIT](https://github.com/Prosper-Social/n8n-nodes-prosper-social/blob/main/LICENSE.md)
