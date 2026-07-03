import { APP_CATALOG, catalogIconUrl } from "./app-catalog";

const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36';

async function check(url: string, method = 'GET') {
    try {
        const res = await fetch(url, { method, redirect: 'follow', headers: { 'User-Agent': UA } });
        return res.status;
    } catch {
        return 'ERR';
    }
}

const iconFails = [];
for (const entry of APP_CATALOG) {
    const url = catalogIconUrl(entry.id);
    const status = await check(url, 'HEAD');
    if (status !== 200) iconFails.push({ id: entry.id, title: entry.title, url, status });
}

const urlFails = [];
for (const entry of APP_CATALOG.filter(e => e.publicUrl)) {
    const status = await check(entry.publicUrl!);
    if (status !== 200) urlFails.push({ id: entry.id, title: entry.title, url: entry.publicUrl, status });
}

console.log('Icon failures:', iconFails.length ? iconFails : 'none');
console.log('Public URL failures:', urlFails.length ? urlFails : 'none');
