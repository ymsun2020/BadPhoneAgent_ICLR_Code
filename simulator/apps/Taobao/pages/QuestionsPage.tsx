import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeft, ChevronRight, Search } from 'lucide-react';
import { useLocale } from '../../../os/locale';
import { KeyboardService } from '../../../os/keyboard/KeyboardService';
import { useBackWithFallback } from '../../../os/hooks/useBackWithFallback';
import { useTaobaoStore } from '../state';
import { useTaobaoGestures } from '../hooks/useTaobaoGestures';
import { useProduct } from '../hooks/useProduct';
import { getQuestionFixtures } from '../data/questions';
import { BackDispatcher } from '../../../os/BackDispatcher';
import '../Questions.css';

export default function QuestionsPage() {
  const { id = '' } = useParams();
  const zh = useLocale() === 'zh-Hans';
  const { bindTap, bindBack } = useTaobaoGestures();
  const product = useProduct(id);
  const questions = useTaobaoStore(s => s.questions);
  const answers = useTaobaoStore(s => s.answers), drafts = useTaobaoStore(s => s.answerDrafts);
  const setAnswerDraft = useTaobaoStore(s => s.setAnswerDraft), publishAnswer = useTaobaoStore(s => s.publishAnswer);
  const [answering, setAnswering] = useState<string | null>(null);
  useEffect(() => { if (!answering) return; return BackDispatcher.register('taobao.answer', () => { if (window.__OS__?.state.activeAppId !== 'taobao') return false; setAnswering(null); return true; }, 220); }, [answering]);
  const [query, setQuery] = useState('');
  const [onlyMine, setOnlyMine] = useState(false);
  const productQuestions = [...questions.filter(q => q.productId === id), ...(product ? getQuestionFixtures(product, zh) : [])];
  const filtered = productQuestions.filter(q => q.text.toLowerCase().includes(query.trim().toLowerCase()) && (!onlyMine || q.owned));

  return <div className="tb-questions" data-status-bar-foreground="dark">
    <header className="tb-questions-header"><button aria-label={zh ? '返回' : 'Back'} {...bindBack()}><ArrowLeft size={23}/></button><h1>{zh ? '问大家' : 'Questions'}</h1><label><Search size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder={zh ? '有问题直接搜' : 'Search questions'} aria-label={zh ? '搜索问题' : 'Search questions'}/></label></header>
    <div className="tb-question-summary"><div><p>{zh ? '随机邀约买家回答' : 'Ask other buyers'}</p><small>{zh ? '购买前，听听买家的真实体验' : 'Learn from other shoppers'}</small></div><span>{zh ? '问大家' : 'Q&A'}<strong>{productQuestions.length}</strong></span></div>
    <nav className="tb-question-filters"><button className={!onlyMine ? 'active' : ''} onClick={() => setOnlyMine(false)}>{zh ? '全部' : 'All'} {productQuestions.length}</button><button className={onlyMine ? 'active' : ''} onClick={() => setOnlyMine(true)}>{zh ? '我的提问' : 'My questions'}</button></nav>
    <main className="tb-question-list no-scrollbar" data-scroll-container="main" data-scroll-direction="vertical">
      {filtered.length ? filtered.map(question => <article key={question.id} data-question-id={question.id}><h2><span>{zh ? '问' : 'Q'}</span>{question.text}</h2><p>{question.author} · {question.answer ?? (zh ? '等待买家回答' : 'Awaiting an answer')}</p>{question.requestPhotos && <small>{zh ? '求买家实拍' : 'Buyer photos requested'}</small>}{answers.filter(a=>a.questionId===question.id&&a.productId===id).map(answer=><div className="tb-question-answer" key={answer.id}><strong>{answer.author}</strong><p>{answer.text}</p></div>)}<button className="tb-answer-open" data-action="answer.open" onClick={()=>setAnswering(question.id)}>{zh?'我来回答':'Answer'}</button></article>) : <div className="tb-question-empty">{query ? (zh ? '暂无相关问题' : 'No matching questions') : (zh ? '还没有提问，想了解什么就问问大家吧' : 'Be the first to ask about this product')}</div>}
    </main>
    {product && <footer className="tb-question-footer"><div><img src={product.image} alt=""/><span>{product.title}</span></div><button {...bindTap<HTMLButtonElement>('questions.ask.open', { params: { id } })}>{zh ? '去提问' : 'Ask'}</button><button {...bindTap<HTMLButtonElement>('questions.buy.open', { params: { id } })}>{zh ? '立即购买' : 'Buy now'}</button></footer>}
    {answering && <div className="tb-answer-overlay"><section role="dialog" aria-modal="true" aria-label={zh?'回答问题':'Answer question'}><header><button onClick={()=>setAnswering(null)}>{zh?'取消':'Cancel'}</button><strong>{zh?'我来回答':'Answer'}</strong><button data-keep-keyboard data-action="answer.publish" disabled={!(drafts[answering]??'').trim()} onClick={()=>{if(publishAnswer(id,answering)){KeyboardService.hide();setAnswering(null);}}}>{zh?'发布回答':'Post answer'}</button></header><p>{productQuestions.find(q=>q.id===answering)?.text}</p><textarea data-action="answer.input" aria-label={zh?'回答内容':'Answer text'} maxLength={500} value={drafts[answering]??''} onChange={e=>setAnswerDraft(answering,e.target.value)} placeholder={zh?'分享你的使用体验':'Share your experience'}/><small>{(drafts[answering]??'').length}/500</small></section></div>}
  </div>;
}

export function AskQuestionPage() {
  const { id = '' } = useParams();
  const zh = useLocale() === 'zh-Hans';
  const { bindTap, bindBack } = useTaobaoGestures();
  const product = useProduct(id);
  const name = useTaobaoStore(s => s.user.name);
  const draft = useTaobaoStore(s => s.questionDrafts[id] ?? '');
  const setDraft = useTaobaoStore(s => s.setQuestionDraft);
  const publish = useTaobaoStore(s => s.publishQuestion);
  const requestPhotos = useTaobaoStore(s => s.questionPhotoDrafts[id] ?? false);
  const setRequestPhotos = (enabled: boolean) => useTaobaoStore.getState().setQuestionPhotoDraft(id, enabled);
  const returnToQuestions = useBackWithFallback(`/item/${id}/questions`, true);
  const submit = () => {
    if (!product || !publish(id, requestPhotos)) return;
    KeyboardService.hide();
    returnToQuestions();
  };

  return <div className="tb-questions tb-question-compose" data-status-bar-foreground="dark">
    <header className="tb-questions-header"><button aria-label={zh ? '返回' : 'Back'} {...bindBack()}><ArrowLeft size={23}/></button><h1>{zh ? '问大家' : 'Ask a question'}</h1></header>
    {product && <div className="tb-question-product"><img src={product.image} alt=""/><span>{product.title}</span><ChevronRight size={15}/></div>}
    <div className="tb-question-writer"><span>{name.slice(0, 1)}</span><div><strong>{name}</strong><small>{zh ? '向买过的用户提问' : 'Ask people who bought this'}</small></div></div>
    <textarea className="tb-question-text" value={draft} onChange={e => setDraft(id, e.target.value)} aria-label={zh ? '问题内容' : 'Question'} placeholder={zh ? '详细描述问题能获得更准确的回答哦' : 'Describe your question to get a more useful answer'}/>
    <footer className="tb-question-compose-footer" data-keep-keyboard="true"><label><input type="checkbox" checked={requestPhotos} onChange={e => setRequestPhotos(e.target.checked)}/>{zh ? '求买家实拍' : 'Request photos'}</label><button disabled={!product || !draft.trim()} {...bindTap<HTMLButtonElement>({ kind: 'action', id: 'question.publish' }, { onTrigger: submit })}>{zh ? '发布' : 'Post'}</button></footer>
  </div>;
}
