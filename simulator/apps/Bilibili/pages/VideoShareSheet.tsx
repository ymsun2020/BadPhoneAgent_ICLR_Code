import { useBilibiliStrings } from '../hooks/useBilibiliStrings';
import { useBilibiliGestures } from '../hooks/useBilibiliGestures';
import { IcShareWechat, IcShareMoments, IcShareQQ, IcStar, IcAt, IcLink, IcMoreVertical, IcMail, IcFlame, IcImage, IcDownload, IcPin } from '../res/icons';
import './Repost.css';
export function VideoShareSheet({bvid}:{bvid:string}) {
 const t=useBilibiliStrings(),{bindTap,bindBack}=useBilibiliGestures();
 const targets=[{label:t.shareWechat,Icon:IcShareWechat,color:'#59b936'},{label:t.shareMoments,Icon:IcShareMoments,color:'#5bbda7'},{label:t.shareQQ,Icon:IcShareQQ,color:'#44a9dd'},{label:t.shareQzone,Icon:IcStar,color:'#f8c23f'},{label:t.shareWeibo,Icon:IcAt,color:'#df4139'},{label:t.shareLink,Icon:IcLink,color:'#f5f5f7'},{label:t.shareMore,Icon:IcMoreVertical,color:'#f5f5f7'}];
 const extras=[{label:t.shareMessage,Icon:IcMail,color:'#1bb5d6'},{label:t.sharePromote,Icon:IcFlame,color:'#fb6094'},{label:t.shareImage,Icon:IcImage,color:'#ff943d'},{label:t.shareDownload,Icon:IcDownload,color:'#9080ed'},{label:t.shareTime,Icon:IcPin,color:'#3488ee'}];
 return <div className="bili-share-overlay"><button className="bili-share-backdrop" aria-label={t.imageCancel} {...bindBack()}/><section className="bili-share-sheet" role="dialog" aria-label={t.shareTitle}>
  <h2>{t.shareTitle}</h2><div className="bili-share-row" data-scroll-container="shareTargets" data-scroll-direction="horizontal">{targets.map(({label,Icon,color})=><div className="bili-share-target" key={label}><span style={{background:color,color:color==='#f5f5f7'?'#777':'white'}}><Icon size={28}/></span><small>{label}</small></div>)}</div>
  <div className="bili-share-row bili-share-tools" data-scroll-container="shareTools" data-scroll-direction="horizontal"><button className="bili-share-target" {...bindTap('social.repost.open',{params:{bvid}})}><span style={{background:'#fb6094'}}><IcShareMoments size={28}/></span><small>{t.shareDynamic}</small></button>{extras.map(({label,Icon,color})=><div className="bili-share-target" key={label}><span style={{background:color}}><Icon size={28}/></span><small>{label}</small></div>)}</div>
  <button className="bili-share-cancel" {...bindBack()}>{t.imageCancel}</button>
 </section></div>;
}
