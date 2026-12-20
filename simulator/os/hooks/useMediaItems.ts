import { useEffect, useState } from 'react';
import { getMediaItems } from '../MediaService';
import { initFileSystem } from '../FileSystemService';

export function useMediaItems(type: 'image' | 'video', newestFirst = false) {
  const read = () => {
    const items = getMediaItems({ type });
    return newestFirst ? items.sort((a, b) => b.createdAt - a.createdAt) : items;
  };
  const [items, setItems] = useState(read);
  useEffect(() => {
    let mounted = true;
    void initFileSystem().then(() => {
      if (mounted) {
        const ready = getMediaItems({ type });
        setItems(newestFirst ? ready.sort((a, b) => b.createdAt - a.createdAt) : ready);
      }
    });
    return () => { mounted = false; };
  }, [type, newestFirst]);
  return items;
}
