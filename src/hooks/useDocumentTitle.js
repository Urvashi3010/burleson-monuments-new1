import { useEffect } from 'react';

/**
 * Sets the document title for a page and the meta description,
 * restoring nothing on unmount because every route sets its own.
 */
export default function useDocumentTitle(title, description) {
  useEffect(() => {
    document.title = title
      ? `${title} — Burleson Monuments`
      : 'Burleson Monument Design & Mfg. — Headstones & Memorials Since 1970';

    if (description) {
      let tag = document.querySelector('meta[name="description"]');
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', 'description');
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', description);
    }
  }, [title, description]);
}
