import { useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { KeyboardService } from '@/os/keyboard/KeyboardService';
import { Photo } from '../../components/Photo';
import { useRedBookStore } from '../../state';
import { useRedBookStrings } from '../../hooks/useRedBookStrings';
import { useRedBookGestures } from '../../hooks/useRedBookGestures';
import { IcNavBack, IcAdd, IcClose } from '../../res/icons';

export function PublishImagesPreviewPage() {
  const [q] = useSearchParams(), t = useRedBookStrings(), draft = useRedBookStore(s => s.imagePostDraft);
  const {bindTap, bindBack} = useRedBookGestures();
  const active = draft.images.includes(q.get('image') || '') ? q.get('image')! : draft.images[0];
  return <div className="rb-media-page" data-status-bar-foreground="light" data-navigation-bar-foreground="light">
    <header className="rb-header"><button aria-label={t.cancel} {...bindBack()}><IcNavBack/></button><b>{t.media_preview}</b><span/></header>
    <div className="rb-large-photo">{active ? <Photo src={active} alt={t.media_photo}/> : <p>{t.media_empty}</p>}</div>
    <div className="rb-photo-strip">{draft.images.map(path => <div key={path}><button aria-label={t.media_photo} {...bindTap('publish.images.item.select', {params: {image: path}})}><Photo src={path}/></button><button className="rb-remove" aria-label={t.media_remove} {...bindTap({kind: 'action', id: 'publish.images.remove'}, {params: {path}, onTrigger: () => useRedBookStore.getState().updateImagePostDraft({images: draft.images.filter(p => p !== path)})})}><IcClose size={15}/></button></div>)}<button aria-label={t.media_add} {...bindTap('publish.images.add', {params:{returnTo:'edit'}})}><IcAdd/></button></div>
    <footer className="rb-media-footer"><button className="rb-primary" disabled={!draft.images.length} {...bindTap('publish.images.final.open')}>{t.media_next}</button></footer>
  </div>;
}

export function PublishImagesFinalPage() {
  const t = useRedBookStrings(), draft = useRedBookStore(s => s.imagePostDraft), {bindTap, bindBack, go} = useRedBookGestures();
  const submitting = useRef(false), [error, setError] = useState(false);
  const publish = () => {
    if (submitting.current) return;
    submitting.current = true;
    const s = useRedBookStore.getState(), d = s.imagePostDraft;
    const id = d.images.length ? s.addNote({title: d.title.trim(), content: d.text.trim(), images: [...d.images]}) : null;
    if (!id) {submitting.current = false; setError(true); return;}
    s.updateImagePostDraft({text: '', title: '', images: []}); KeyboardService.hide();
    go('publish.images.finish', {id}, {mode:'replace', popTo: '/media', popToInclusive: true});
  };
  return <div className="rb-publish-page">
    <header className="rb-header"><button aria-label={t.cancel} {...bindBack()}><IcNavBack/></button><b>{t.publish_note}</b><span/></header>
    <div className="rb-publish-body" data-scroll-container="main" data-scroll-direction="vertical">
      <div className="rb-photo-strip">{draft.images.map(path => <Photo key={path} src={path} alt={t.media_photo}/>)}<button aria-label={t.media_add} {...bindTap('publish.images.add', {params:{returnTo:'edit'}, beforeTrigger: () => KeyboardService.hide()})}><IcAdd/></button></div>
      <input aria-label={t.add_title} placeholder={t.add_title} value={draft.title} data-action="publish.images.title.input" data-action-type="input" onChange={e => useRedBookStore.getState().updateImagePostDraft({title: e.target.value})}/>
      <textarea aria-label={t.media_caption} placeholder={t.media_caption} value={draft.text} data-action="publish.images.body.input" data-action-type="input" onChange={e => useRedBookStore.getState().updateImagePostDraft({text: e.target.value})}/>
      <div className="rb-publish-tags"># {t.topic}　@ {t.users}</div>
      <div className="rb-setting">{t.visible_to_all}</div><div className="rb-setting">{t.add_component}</div><div className="rb-setting">{t.advanced_options}</div>
      {error && <p role="alert">{t.media_invalid}</p>}
    </div>
    <footer className="rb-media-footer" data-keep-keyboard="true"><button {...bindTap({kind:'action',id:'publish.images.draft.save'}, {onTrigger: () => { (document.activeElement as HTMLElement | null)?.blur(); KeyboardService.hide(); go('publish.draft.save', {}, {mode:'replace', popTo:'/media',popToInclusive:true}); }})}>{t.save_draft}</button><button className="rb-primary" disabled={!draft.images.length} {...bindTap({kind: 'action', id: 'publish.images.submit'}, {onTrigger: publish})}>{t.publish_note}</button></footer>
  </div>;
}
