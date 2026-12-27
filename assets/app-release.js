(async () => {
  const panel = document.getElementById('release');
  if (!panel) return;
  const prefix = panel.dataset.prefix;
  const history = document.getElementById('version-history');
  const repository = '/Wilhelm-Trojan/ZENSTEIN-Apps/';
  const allowed = (value, path) => {
    try {
      const url = new URL(value);
      return url.origin === 'https://github.com' && url.pathname.startsWith(repository + path);
    } catch { return false; }
  };
  const make = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  };
  const knownSummaries = new Map(Array.from(history?.querySelectorAll('[data-tag]') || [],
    row => [row.dataset.tag, row.querySelector('.history-summary')?.textContent || '']));
  try {
    const matches = [];
    for (let page = 1; page <= 10; page++) {
      const response = await fetch('https://api.github.com/repos/Wilhelm-Trojan/ZENSTEIN-Apps/releases?per_page=100&page=' + page);
      if (!response.ok) return;
      const rows = await response.json();
      if (!Array.isArray(rows)) return;
      for (const release of rows) {
        if (release.draft || typeof release.tag_name !== 'string' ||
            !release.tag_name.toLowerCase().startsWith(prefix) ||
            !Array.isArray(release.assets) || !Number.isFinite(Date.parse(release.published_at)) ||
            !allowed(release.html_url, 'releases/tag/')) continue;
        const apk = release.assets.find(asset => typeof asset.name === 'string' &&
          asset.name.toLowerCase().endsWith('.apk') &&
          Number.isFinite(asset.size) && allowed(asset.browser_download_url, 'releases/download/'));
        if (apk && !matches.some(item => item.release.tag_name === release.tag_name)) matches.push({release, apk});
      }
      if (rows.length < 100) break;
    }
    matches.sort((a, b) => Date.parse(b.release.published_at) - Date.parse(a.release.published_at));
    if (!matches.length) return;
    const {release: current, apk} = matches[0];
    const version = document.getElementById('release-version');
    version.textContent = current.tag_name + (current.prerelease ? ' · ' + panel.dataset.pre : '') + ' · ' + (apk.size / 1024).toFixed(1) + ' KiB';
    version.classList.toggle('pre', Boolean(current.prerelease));
    document.getElementById('apk-download').href = apk.browser_download_url;
    document.getElementById('release-notes').href = current.html_url;
    document.getElementById('checksum').hidden = !apk.digest;
    document.getElementById('digest').textContent = apk.digest || '';

    // Keep the feedback template's suggested version aligned with the actual download.
    const initialTag = history?.querySelector('[data-tag]')?.dataset.tag;
    if (initialTag && initialTag !== current.tag_name) {
      for (const link of document.querySelectorAll('.support-link')) {
        const url = new URL(link.href);
        if (!allowed(url.href, 'issues/new')) continue;
        const body = url.searchParams.get('body');
        if (body) {
          url.searchParams.set('body', body.replace(' · ' + initialTag, ' · ' + current.tag_name));
          link.href = url.href;
        }
      }
    }

    if (!history) return;
    const dateFormat = new Intl.DateTimeFormat(document.documentElement.lang || 'en', {
      year: 'numeric', month: 'long', day: 'numeric', timeZone: 'Europe/Berlin'
    });
    const list = document.createDocumentFragment();
    for (const {release} of matches) {
      const entry = make('li', '', 'history-entry');
      entry.dataset.tag = release.tag_name;
      const top = make('div', '', 'history-top');
      top.append(make('b', release.tag_name), make('span',
        release.prerelease ? history.dataset.pre : history.dataset.published,
        'release-kind' + (release.prerelease ? ' prerelease' : '')));
      const time = make('time', dateFormat.format(new Date(release.published_at)));
      time.dateTime = release.published_at;
      entry.append(top, time);
      const summary = knownSummaries.get(release.tag_name);
      if (summary) entry.append(make('p', summary, 'history-summary'));
      const link = make('a', history.dataset.details);
      link.href = release.html_url;
      entry.append(link);
      list.append(entry);
    }
    history.replaceChildren(list);
  } catch {
    // Verified release links and the localized initial history remain usable offline.
  }
})();
