export function parseGitHubUrl(url) {
  try {
    const urlObj = new URL(url);
    if (urlObj.hostname !== 'github.com') return null;

    const parts = urlObj.pathname.split('/');
    // Format: /user/repo/blob/branch/path/to/file
    if (parts[3] !== 'blob') return null;

    const filePath = parts.slice(5).join('/');
    const hash = urlObj.hash; // #L10 or #L10-L20
    let line = null;

    if (hash && hash.startsWith('#L')) {
      line = hash.substring(2).split('-')[0];
    }

    return { filePath, line };
  } catch (e) {
    return null;
  }
}
