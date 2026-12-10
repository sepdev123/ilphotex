import { API_ROOT } from '../../config/environment';

const apiRoot = API_ROOT;

export default function recentDocumentUrl(path) {
  if (!path) return '';
  if (path.startsWith('http')) return path;
  return path.startsWith('/uploads/') ? `${apiRoot}${path}` : path;
}
