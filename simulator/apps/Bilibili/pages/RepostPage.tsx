import { useParams } from 'react-router-dom';
import { KeyboardService } from '@/os/keyboard/KeyboardService';
import { useBilibiliStore } from '../state';
import { useVideos } from '../hooks/useData';
import { useBilibiliStrings } from '../hooks/useBilibiliStrings';
import { useBilibiliGestures } from '../hooks/useBilibiliGestures';
import { IcNavBack, IcHash, IcSmile, IcAt } from '../res/icons';
import './Repost.css';
export function RepostPage(){
 const {bvid=''}=useParams(),t=useBilibiliStrings(),s=useBilibiliStore(),{bindTap,bindBack,go}=useBilibiliGestures(),video=useVideos().find(v=>v.id===bvid),key=`repost:${bvid}`;
 return <section className="bili-repost pt-10" data-status-bar-foreground="dark" data-navigation-bar-foreground="dark">
  <header data-keep-keyboard="true"><button aria-label={t.social_back} {...bindBack()}><IcNavBack size={25}/></button><h1>{t.repostTitle}</h1><button className="bili-repost-publish" disabled={!video} {...bindTap('social.publish.submit',{onTrigger:()=>{const published=s.publishPost(bvid);if(published){(document.activeElement as HTMLElement|null)?.blur();KeyboardService.hide();go('social.publish.submit',{published}, {popTo:`/video/${bvid}`,popToInclusive:true});}}})}>{t.postPublish}</button></header>
  <main data-scroll-container="main" data-scroll-direction="vertical"><span className="bili-repost-topic"><IcHash size={16}/>{t.repostTopic}</span><textarea autoFocus aria-label={t.repostTitle} placeholder={t.repostTitle} value={s.drafts[key]||''} data-action="social.repost.body.input" data-action-type="input" onChange={e=>s.updateSocialDraft(key,e.target.value)}/>
   {video&&<article className="bili-repost-source"><div>@{video.author}</div><section>{video.cover&&<img src={video.cover} alt="" referrerPolicy="no-referrer"/>}<p>{video.title}</p></section></article>}
  </main><footer data-keep-keyboard="true" aria-hidden="true"><span className="bili-repost-comment"><i/>{t.repostComment}</span><IcSmile size={25}/><IcAt size={27}/></footer>
 </section>;
}
