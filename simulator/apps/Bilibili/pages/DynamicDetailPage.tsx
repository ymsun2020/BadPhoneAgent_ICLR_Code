import { useParams } from 'react-router-dom';
import { useBackWithFallback } from '@/os/hooks/useBackWithFallback';
import { KeyboardService } from '@/os/keyboard/KeyboardService';
import { useBilibiliStore } from '../state';
import { useLocale } from '../locale';
import { DynamicCard } from '../components/DynamicCard';
import { IcNavBack } from '../res/icons';
import { useBilibiliGestures } from '../hooks/useBilibiliGestures';
export function DynamicDetailPage() {
  const { postId = '' } = useParams(), s = useBilibiliStore(), post = s.posts[postId], en = useLocale() === 'en';
  const back = useBackWithFallback('/following?tab=all'), { bindTap, bindBack } = useBilibiliGestures();
  const draftKey = `comment:dynamic:${postId}`;
  const comment = s.drafts[draftKey] || '';
  const setComment = (text: string) => s.updateSocialDraft(draftKey, text);
  const submit = () => { if (s.addPostComment(postId, comment)) { setComment(''); (document.activeElement as HTMLElement | null)?.blur(); KeyboardService.hide(); } };
  return <section className="bili-dynamic-detail" data-status-bar-foreground="dark"><header><button aria-label={en ? 'Back' : '返回'} {...bindBack({ onTrigger: back })}><IcNavBack size={24}/></button><strong>{en ? 'Post details' : '动态详情'}</strong></header><main data-scroll-container="main" data-scroll-direction="vertical">
    {post ? <><DynamicCard post={post} detail/><section className="bili-dynamic-comments"><h2>{en ? 'Comments' : '评论'} {post.comments?.length || 0}</h2>{!post.comments?.length && <p className="bili-dynamic-empty">{en ? 'Be the first to comment' : '还没有评论，来说点什么吧'}</p>}{post.comments?.map(c => <article key={c.id}><strong>{c.authorId === String(s.user.uid) ? s.user.name : c.authorId}</strong><p>{c.body}</p></article>)}</section></> : <p className="bili-dynamic-empty">{en ? 'This post has been deleted' : '这条动态已被删除'}</p>}
  </main>{post && <footer className="bili-dynamic-comment-input" data-keep-keyboard="true"><textarea aria-label={en ? 'Write a comment' : '写评论'} placeholder={en ? 'Write a comment…' : '发一条友善的评论'} value={comment} onChange={e => setComment(e.target.value)} data-action="social.post.comment.input" data-action-type="input"/><button disabled={!comment.trim()} {...bindTap({ kind: 'action', id: 'social.post.comment.send' }, { params: { postId }, onTrigger: submit })}>{en ? 'Send' : '发送'}</button></footer>}</section>;
}
