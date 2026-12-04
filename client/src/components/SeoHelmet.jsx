import { useEffect } from 'react';

export const SeoHelmet = ({ title, description, keywords }) => {
  useEffect(() => {
    if (title) {
      document.title = `${title} | Freelax International`;
    }

    if (description) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.name = 'description';
        document.head.appendChild(metaDesc);
      }
      metaDesc.content = description;
    }

    if (keywords) {
      let metaKey = document.querySelector('meta[name="keywords"]');
      if (!metaKey) {
        metaKey = document.createElement('meta');
        metaKey.name = 'keywords';
        document.head.appendChild(metaKey);
      }
      metaKey.content = keywords;
    }
  }, [title, description, keywords]);

  return null;
};
