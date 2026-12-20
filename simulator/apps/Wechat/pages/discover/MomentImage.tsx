import { useParams, useSearchParams } from 'react-router-dom';
import { useWechatStore, momentCommentDraftKey } from '../../state';
import { useWechatGestures } from '../../hooks/useWechatGestures';
import { useWechatStrings } from '../../hooks/useWechatStrings';
import { WechatSmartImage } from '../../components/WechatSmartImage';
import { IcNavBack } from '../../res/icons';
import './Moments.css';

export function MomentImagePage() {
  const { momentId = '' } = useParams(), [query] = useSearchParams();
  const t = useWechatStrings(), { bindTap, bindBack } = useWechatGestures();
  const moment = useWechatStore(s => s.moments.find(m => m.id === momentId));
  const draftPath = useWechatStore(s => s.momentCommentDrafts?.[momentCommentDraftKey(momentId, query.get('replyId') || undefined)]?.imagePath);
  const commentId = query.get('commentId');
  const images = query.get('draft') === '1' ? (draftPath ? [draftPath] : [])
    : commentId ? [moment?.comments?.find(c => c.id === commentId)?.imagePath].filter((p): p is string => !!p) : moment?.images || [];
  const requestedIndex = Number(query.get('index') || '0');
  const index = Number.isInteger(requestedIndex) ? Math.max(0, Math.min(images.length - 1, requestedIndex)) : 0;
  return <div className="wc-moment-viewer" data-status-bar-foreground="light" data-navigation-bar-foreground="light">
    <header><button aria-label={t.moment_back} {...bindBack()}><IcNavBack/></button><span>{images.length ? `${index + 1}/${images.length}` : t.moment_image}</span><span/></header>
    <main>{images[index] ? <WechatSmartImage key={images[index]} src={images[index]} alt={t.moment_image}/> : <p>{t.moment_image_error}</p>}</main>
    {images.length > 1 && <footer>
      <button disabled={index === 0} {...bindTap('moments.image.switch', { params: { momentId, index: index - 1 } })}>{t.moment_previous_image}</button>
      <button disabled={index === images.length - 1} {...bindTap('moments.image.switch', { params: { momentId, index: index + 1 } })}>{t.moment_next_image}</button>
    </footer>}
  </div>;
}
