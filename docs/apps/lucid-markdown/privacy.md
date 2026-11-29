---
title: Privacy Policy
lang: en-US
lastUpdated: false
description: '{{LUCID_APP_NAME}} Privacy Policy'
sidebar: false
---

# Privacy Policy

<strong>Last updated:</strong> November 29, 2026<br />
<strong>Effective date:</strong> November 29, 2026

{{LUCID_APP_NAME}} (the “App”) is a macOS notes app developed by whyistao (“we”, “us”, or “our”). This Privacy Policy explains what information the App handles, where it is stored, and when it is sent to third parties.

## 1. Summary

- The App is local-first. It does not require an account, and we do not operate a server that stores your notes.
- Your notes, tags, settings, images, and AI conversation history are stored on your Mac.
- We do not use advertising SDKs, third-party analytics, or cross-app tracking.
- The App does not use iCloud or CloudKit to sync your notes.
- Two optional features can send data off your Mac: AI chat (to the provider you configure) and remote images (to the image host). Both are described below.

## 2. Information Stored on Your Mac

The App stores the following in its sandboxed Application Support folder, normally `~/Library/Application Support/LucidMarkdown/`:

- **Notes:** BlockNote JSON, derived Markdown, titles, previews, timestamps, and visit counts in the local SQLite database `library.sqlite`;
- **Tags:** tag names and their relationships to notes;
- **AI conversations:** the messages for each note, stored as JSON in the same local database;
- **AI provider settings:** display name, API endpoint, and model ID;
- **App settings and preferences;**
- **Images:** images you insert or download, stored under `images/<note id>/`.

API keys are stored separately in the macOS Keychain, not in the SQLite database. The database is a standard local SQLite file; the App does not apply a separate database password or encryption layer. Its protection depends on the macOS App Sandbox, file permissions, and any disk encryption you enable, such as FileVault. Keychain items are protected by macOS.

We do not receive this data. It remains on your Mac unless you choose to export it or send it to a third party through the features described below.

## 3. Information We Collect

We do not collect personal information through the App. In particular:

- no account, name, email address, phone number, or password;
- no analytics, usage telemetry, crash reports, advertising identifiers, or cross-app tracking;
- no location, contacts, calendar, photo library, camera, microphone, or health data; the App can access image files you explicitly choose;
- no server-side copy of your notes, images, or AI conversations.

If you contact us through a GitHub issue, email, or an App Store review, we receive the information you choose to provide. We use it only to respond to you and improve the App. GitHub, your email provider, and Apple handle that information under their own policies.

The App Store and StoreKit process downloads, purchases, and refunds. Apple provides developers with sales and transaction reporting, but not your full payment card details. Apple’s privacy policy applies to Apple’s processing.

## 4. AI Features and Data Sharing

AI chat is optional. It remains unavailable until you configure a provider and agree to the consent dialog.

When you send a message, the App connects directly from your Mac to the API endpoint you entered. It sends:

- your message and the conversation history for the current note;
- the current note’s Markdown, up to 20,000 characters, if “include current note” is on (it is on by default);
- the system prompt and any custom instructions you configured;
- the model ID and your API key.

**Purpose:** to generate the response you requested. **Recipient:** the AI provider you selected. The App includes presets for providers such as OpenAI, Anthropic, Google Gemini, DeepSeek, OpenRouter, and others, but you can enter any compatible endpoint. We are not affiliated with those providers.

We do not receive, store, or control the content sent to the provider. The provider may log, retain, review, or use it according to its own terms and privacy policy. We cannot guarantee that it will be deleted or kept confidential. Do not send sensitive personal, confidential, or regulated information unless you accept the provider’s practices.

You can reduce what is sent by turning off “include current note” in Settings, and you can clear a note’s conversation history. To stop using AI, remove the provider and delete its API key. The App stores your consent locally. The current version does not have a separate “revoke consent” button; to make the App ask for consent again, reset its local preferences or reinstall it.

The App accepts both `http` and `https` endpoints. An `http` endpoint is not encrypted in transit, and your API key and content could be exposed on the network. Use an `https` endpoint whenever possible.

## 5. Remote Images and External Links

The App can display images stored locally and images hosted online.

- When a note contains an image at an `http(s)` URL, the editor may load it directly from the image host so it can be displayed. This can happen even if “Download remote images” is off.
- If you turn on “Download remote images” in Settings, the App downloads images referenced in notes you open, paste, or edit and saves a copy in its local images folder. If a download fails, the App keeps the remote URL.
- Requests to image hosts may include your IP address, user agent, and the requested URL. The image host’s terms and privacy policy apply.
- Clicking an external link opens it in your default browser. The destination site’s policies apply.

The download setting is off by default. Downloaded images stay on your Mac and are not sent to us.

## 6. Purchases

Premium is a one-time in-app purchase processed by Apple through the App Store. We do not receive or store your payment card or billing details. Apple may provide us with transaction and sales information needed to validate purchases and manage the App. Apple’s privacy policy applies to that processing.

## 7. How Information Is Used

We do not collect information for our own use. The App uses local data only to provide its features:

- creating, editing, searching, previewing, tagging, and exporting notes;
- displaying and storing images;
- generating AI responses when you request them;
- restoring purchases;
- responding to you when you contact us.

We do not use your information for advertising, profiling, or cross-app tracking.

## 8. Sharing and Disclosure

We do not sell, rent, or share your personal information. Data leaves the App only in these cases:

1. **AI chat:** content is sent to the provider you configure, at your direction.
2. **Remote images:** image requests are sent to the image host when a note displays or downloads a remote image.
3. **Export:** notes and images are written to the folder you choose.
4. **Support:** information you send us through GitHub, email, or an App Store review goes to that channel.
5. **Legal requirements:** if we hold information you sent us, we may disclose it when required by law or to protect rights and safety.

We do not receive a copy of the data sent in cases 1–3.

## 9. Retention and Deletion

- **Notes:** notes remain until you delete them. Deleted notes go to the Trash and remain until you permanently delete them or empty the Trash. Permanently deleting a note also deletes its AI conversation from the local database.
- **AI conversations:** you can clear a note’s conversation in the AI panel. The conversation is also deleted when the note is permanently deleted.
- **Images:** you can delete images by removing them from a note or by deleting the App’s local images folder. The current version does not automatically remove a note’s image folder when the note is permanently deleted; you can use “Show images folder” in Settings to manage these files.
- **Settings and API keys:** settings remain until you change them, reset settings, or uninstall the App. API keys are stored in the Keychain and are removed when you delete the corresponding provider. Keychain items may remain after uninstalling the App; you can remove them with Keychain Access.
- **Exported files:** exports remain in the folder you chose until you delete them.
- **Backups:** Time Machine or other backups may retain copies of your local data after you delete it from the App. Backup retention is controlled by your macOS settings and backup software.
- **Our servers:** we do not hold a server copy of your notes, images, or AI conversations, so there is no server data for us to delete.

## 10. Security

The App runs in the macOS App Sandbox. It can access its own container and the files you select through system dialogs. API keys are stored in the Keychain. Local data is protected by macOS file permissions and by any disk encryption you enable, such as FileVault.

No method of storage or transmission is completely secure. You are responsible for protecting your Mac and Apple Account, using HTTPS endpoints for AI services, and keeping backups of important notes.

## 11. Children’s Privacy

The App is a general-purpose productivity tool and is not directed to children under 13, or under the minimum age required in your jurisdiction. We do not knowingly collect personal information from children. If you are a minor, use the App only with the involvement and consent of a parent or guardian. AI features can generate content that is not suitable for children; parents and guardians should supervise their use.

## 12. Your Rights

Depending on where you live, you may have rights to access, correct, delete, restrict, or object to the processing of your personal information, and to data portability. Because the App stores your data locally and we do not hold it, you can exercise most of these rights directly:

- access and edit your notes in the App;
- delete notes, conversations, images, and exported files;
- disable AI features or remote image downloads;
- remove AI providers and API keys;
- uninstall the App and delete its local data.

If you are in the European Economic Area, the United Kingdom, or Switzerland, our legal bases for processing are: performance of our contract with you (providing the App), your consent (AI data sharing), and our legitimate interests (responding to support requests and protecting the App). You may withdraw consent at any time. You also have the right to lodge a complaint with your local data protection authority.

If you are a California resident, we do not sell or share your personal information as those terms are defined by the CCPA/CPRA, and we do not use it for cross-context behavioral advertising.

To exercise a right that requires our assistance, contact us using the details below.

## 13. International Users

The App processes your notes locally on your Mac. If you use AI features, the provider you choose may process the content in another country under its own policies. Apple may process purchase and App Store data in other countries under its policies. We do not transfer your notes or AI conversations internationally because we do not receive them.

## 14. Changes to This Policy

We may update this Privacy Policy to reflect legal, product, or technical changes. We will publish the updated policy on this page and note the update date. If the changes materially affect your rights, we will provide reasonable notice. By continuing to use the App after the changes take effect, you accept the updated policy.

## 15. Contact Us

If you have questions, comments, or complaints about this Privacy Policy, you can reach us at:

- Open an issue in this site’s repository: [whyistao/whyistao.github.io](https://github.com/whyistao/whyistao.github.io/issues)
- Or use the developer contact information provided on the App Store product page.

## 16. Apple and Third-Party Services

The App is distributed through the Apple App Store and uses Apple’s StoreKit for purchases. Apple’s handling of App Store and purchase data is governed by [Apple’s Privacy Policy](https://www.apple.com/legal/privacy/).

AI providers and image hosts are independent third parties. Their terms and privacy policies govern their processing. We are not responsible for their practices.

[← Back to {{LUCID_APP_NAME}}](/apps/lucid-markdown/)
