#!/usr/bin/env node
/**
 * Generate RSS feed (feed.xml) from articles-data.js
 * Run: node scripts/generate-feed.js
 *
 * Items already in feed.xml are kept exactly as they are (keyed by guid), so
 * hand-edited pubDates and categories survive. Only articles missing from the
 * feed get a generated item. Delete an item from feed.xml to regenerate it.
 */

const fs = require('fs');
const path = require('path');

// Read articles-data.js and extract the array
const articlesDataPath = path.join(__dirname, '..', 'articles-data.js');
const articlesDataContent = fs.readFileSync(articlesDataPath, 'utf8');

// Extract the array from the JS file
const match = articlesDataContent.match(/const articlesData = (\[[\s\S]*?\]);/);
if (!match) {
    console.error('Could not parse articles-data.js');
    process.exit(1);
}

// Parse the array (using eval since it's trusted local data)
const articlesData = eval(match[1]);

// Site metadata
const site = {
    title: 'Sonika Janagill - Google Developer Expert',
    description: 'Google Developer Expert in Cloud AI & Google Cloud sharing insights on AI, MLOps, Cloud Architecture, and Enterprise Transformation',
    link: 'https://sonikajanagill.com',
    language: 'en-gb',
    author: 'Sonika Janagill',
    email: 'sonika.janagill@gmail.com'
};

// Convert article date to RFC 822 format
function dateToRFC822(dateStr) {
    const months = {
        'January': 'Jan', 'February': 'Feb', 'March': 'Mar', 'April': 'Apr',
        'May': 'May', 'June': 'Jun', 'July': 'Jul', 'August': 'Aug',
        'September': 'Sep', 'October': 'Oct', 'November': 'Nov', 'December': 'Dec'
    };
    
    const parts = dateStr.split(' ');
    if (parts.length === 2) {
        const month = months[parts[0]] || 'Jan';
        const year = parts[1];
        return `15 ${month} ${year} 12:00:00 GMT`;
    }
    return new Date().toUTCString();
}

// Escape XML special characters
function escapeXml(str) {
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');
}

// Existing items, keyed by guid, so hand edits are preserved
const feedPath = path.join(__dirname, '..', 'feed.xml');
const existingFeed = fs.existsSync(feedPath) ? fs.readFileSync(feedPath, 'utf8') : '';
const existingItems = new Map();
for (const [block] of existingFeed.matchAll(/    <item>[\s\S]*?<\/item>\n/g)) {
    const guid = block.match(/<guid[^>]*>([^<]+)<\/guid>/);
    if (guid) existingItems.set(guid[1], block);
}
const previousBuildDate = (existingFeed.match(/<lastBuildDate>([^<]+)<\/lastBuildDate>/) || [])[1];

// Generate RSS feed
const added = [];
const itemsXml = articlesData.map(article => {
    const guid = `${site.link}/${article.url}`;
    if (existingItems.has(guid)) return existingItems.get(guid);
    added.push(article.title);
    return buildItem(article);
}).join('\n');

// Only bump lastBuildDate when the feed's contents actually change
const removed = [...existingItems.keys()].filter(guid => !articlesData.some(a => `${site.link}/${a.url}` === guid));
const buildDate = (added.length || removed.length || !previousBuildDate) ? new Date().toUTCString() : previousBuildDate;

let feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
    <title>${escapeXml(site.title)}</title>
    <description>${escapeXml(site.description)}</description>
    <link>${site.link}</link>
    <language>${site.language}</language>
    <lastBuildDate>${buildDate}</lastBuildDate>
    <atom:link href="${site.link}/feed.xml" rel="self" type="application/rss+xml"/>
    <managingEditor>${site.email} (${site.author})</managingEditor>
    <webMaster>${site.email} (${site.author})</webMaster>
`;

function buildItem(article) {
    const pubDate = dateToRFC822(article.date);
    const tags = Array.isArray(article.tags) ? article.tags : [article.tag];
    const categories = tags.map(tag => `        <category>${escapeXml(tag)}</category>`).join('\n');
    
    return `    <item>
        <title>${escapeXml(article.title)}</title>
        <description>${escapeXml(article.description)}</description>
        <link>${site.link}/${article.url}</link>
        <guid isPermaLink="true">${site.link}/${article.url}</guid>
        <pubDate>${pubDate}</pubDate>
        <author>${site.email} (${site.author})</author>
${categories}
    </item>
`;
}

feed += `
${itemsXml}</channel>
</rss>
`;

fs.writeFileSync(feedPath, feed);
console.log(`✓ Generated feed.xml with ${articlesData.length} articles`);
if (added.length) console.log(`  Added: ${added.join('; ')}`);
if (removed.length) console.log(`  Removed (no longer in articles-data.js): ${removed.join('; ')}`);
