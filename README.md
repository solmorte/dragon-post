# Dragon Post - Digital Upload Website

The official website for the Dragon Post student newsletter, will feature regular articles, opinion and news columns, and archival access to past issues.

Live demo: https://dragonpost.surge.sh
    

## Planned Features

- **Front page:** most recent issue featured, archive carousel, announcements, and popular stories
- **Dedicated section pages:** e.g., News, Sports, Opinion etc.
- **Admin editing panel:** Tabs to upload content, deleted articles, edit articles, manage images and storage and accounts, maybe with permissions system

## Tech Stack

- **Frontend:** Vanilla HTML/CSS/JS, Astro
- **Content Management:** Firebase Auth (logging in, permissions), Cloudflare actions (for building site after staging publishes or edits)
- **Media Storage:** Option in admin pages to either embed an image/video via a link or upload one to Firebase (likely limited to images for cost reasons, videos can be uploaded to youtube)
- **Hosting:** Cloudflare