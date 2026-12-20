import React, { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Camera, Video, X, CheckCircle } from 'lucide-react';
import { Header, MerchantImage, Stars, useMtCopy } from '../components';
import { useMeituanNav } from '../navigation';
import { emptyReview, useMeituanStore } from '../state';
import { findMerchant } from '../data';
import { pickMedia } from '../../../os/MediaService';
import { KeyboardService } from '../../../os/keyboard/KeyboardService';
import type { ReviewDraft, ReviewMedia } from '../types';

export default function ReviewPage() {
  const {kind='',id=''}=useParams();const target=`${kind}:${id}`;const t=useMtCopy();const {go,action}=useMeituanNav();
  const order=useMeituanStore(s=>s.orders.find(o=>o.id===id));const stored=useMeituanStore(s=>s.reviewDrafts[target]);const blank=useMemo(emptyReview,[target]);const draft=stored||blank;
  const shop=findMerchant(kind==='order'?order?.merchantId||'':id);const isOrder=kind==='order';const retail=order?.kind==='retail'&&isOrder;const [error,setError]=useState('');
  useEffect(()=>{if(shop&&!stored)useMeituanStore.getState().updateReview(target,{});},[target,!!shop]);
  const update=(patch:Partial<ReviewDraft>)=>useMeituanStore.getState().updateReview(target,patch);
  if(!shop||!['order','shop'].includes(kind))return <div className="mt-page"><Header title={t('评价','Review')}/><p className="mt-empty">{t('未找到评价对象','Review target not found')}</p></div>;
  const expanded=!isOrder||!!(retail?draft.overall:draft.product);const limit=isOrder?200:500;
  const canSubmit=isOrder?order?.status==='completed'&&draft.product>0&&draft.packaging>0&&draft.rider!==null&&(!retail||draft.overall>0&&draft.variety>0):!!draft.text.trim()||draft.media.length>0;
  const choose=async(type:'image'|'video',receipt=false)=>{
    KeyboardService.hide();document.activeElement instanceof HTMLElement&&document.activeElement.blur();
    const result=await pickMedia({type,multiple:!receipt,maxSelect:receipt?1:9-draft.media.length,title:t('图片','Photos')});
    if(result.cancelled)return;
    const media:ReviewMedia[]=result.selected.map(m=>({id:m.id,uri:m.uri,type:m.type}));
    if(receipt)update({receipt:media[0]||null});else {const current=useMeituanStore.getState().reviewDrafts[target]?.media||[];update({media:[...current,...media.filter(m=>!current.some(c=>c.id===m.id))].slice(0,9)});}
  };
  const submit=()=>{const result=useMeituanStore.getState().submitReview(target);if(result)go(`/review/success/${result}`,true);else setError(t('请完成商家和骑手评价后再发布','Complete the merchant and rider ratings first'));};
  const mediaUI=<div className="mt-review-media">{draft.media.map(m=><div className="mt-media-thumb" key={m.id}>{m.type==='image'?<img src={m.uri} alt={t('已选图片','Selected photo')}/>:<video src={m.uri}/>}<button aria-label={t('删除图片','Remove media')} onClick={()=>update({media:draft.media.filter(item=>item.id!==m.id)})}><X size={12}/></button></div>)}{draft.media.length<9&&<><button onClick={()=>choose('image')} data-action="review.photo.add"><Camera size={23}/><span>{t('添加图片','Add photo')}</span></button><button onClick={()=>choose('video')} data-action="review.video.add"><Video size={23}/><span>{t('添加视频','Add video')}</span></button></>}</div>;
  const textUI=<div className="mt-review-text"><textarea aria-label={t('评价内容','Review text')} placeholder={isOrder?t('可以从商品质量、商品丰富性、商家服务、包装等角度评价哦～','Tell us about the quality, selection, service or packaging'):t('说说你的体验，帮助更多小伙伴～','Share your experience')} maxLength={limit} value={draft.text} onChange={e=>update({text:e.target.value})} data-action="review.text.input"/><small>{draft.text.length}/{limit}{t('字','')}</small></div>;
  return <div className={`mt-page mt-review-page ${retail?'mt-review-retail':isOrder?'mt-review-takeout':'mt-review-shop'}`}><Header title={retail?t('晒图评价','Photo review'):t('写评价','Write review')} subtitle={t('您的评价有助于商家和骑手做得更好','Your feedback helps shops and couriers improve')}/><main className="mt-scroll" data-scroll-container="main" data-scroll-direction="vertical">
    {isOrder&&!retail&&<div className="mt-review-reward">{t('写评价得3元商家券，可叠加使用','Review to receive a ¥3 shop coupon')}<b>3元</b></div>}
    <section className="mt-rating-card"><div className="mt-review-shop-title"><MerchantImage merchant={shop}/><strong>{t(shop.name,shop.nameEn)}</strong><label><input type="checkbox" checked={draft.anonymous} onChange={e=>update({anonymous:e.target.checked})}/>{t('匿名评价','Anonymous')}</label></div>
      {!isOrder?<Stars name={t('总体','Overall')} value={draft.overall} onChange={overall=>update({overall})}/>:retail?<><Stars faces name={t('综合评价','Overall')} value={draft.overall} onChange={overall=>update({overall,product:overall,variety:overall,packaging:overall})}/>{expanded&&<><Stars faces name={t('商品质量','Quality')} value={draft.product} onChange={product=>update({product})}/><Stars faces name={t('货品齐全','Selection')} value={draft.variety} onChange={variety=>update({variety})}/><Stars faces name={t('包装','Packaging')} value={draft.packaging} onChange={packaging=>update({packaging})}/></>}</>:<><Stars name={t('商品','Product')} value={draft.product} onChange={product=>update({product})}/><Stars name={t('包装','Packaging')} value={draft.packaging} onChange={packaging=>update({packaging})}/></>}
      {expanded&&<>{textUI}{mediaUI}{retail&&<div className="mt-reviewed-items">{order?.items.map(item=><p key={item}>{item}<span>☺ {t('推荐','Recommended')}</span></p>)}</div>}</>}
    </section>
    {isOrder?<section className="mt-rider-card"><h3>{t('您对骑手满意吗？','How was your courier?')}<small>{t('已对骑手匿名','Anonymous to courier')}</small></h3><div className="mt-rider-options">{[[1,t('不满意','Unsatisfied'),'🙁'],[5,t('满意','Satisfied'),'😍']].map(([value,label,emoji])=><button key={value} aria-pressed={draft.rider===value} className={draft.rider===value?'active':''} {...action('review.rider.select',()=>update({rider:Number(value),riderTags:[]}))}><span>{emoji}</span>{label}</button>)}</div>{draft.rider!==null&&<div className="mt-rider-tags">{(draft.rider===5?[t('穿戴工整','Neat uniform'),t('风雨无阻','Reliable'),t('快速准时','On time')]:[t('配送较慢','Late delivery'),t('服务态度','Service'),t('其他问题','Other issue')]).map(tag=><button key={tag} className={draft.riderTags.includes(tag)?'active':''} onClick={()=>update({riderTags:draft.riderTags.includes(tag)?draft.riderTags.filter(v=>v!==tag):[...draft.riderTags,tag]})}>{tag}</button>)}</div>}</section>:<section className="mt-card">{shop.kind==='ktv'?<><h3>{t('上传消费凭证','Attach receipt')}</h3><button className="mt-receipt" onClick={()=>choose('image',true)}>{draft.receipt?<img src={draft.receipt.uri} alt={t('消费凭证','Receipt')}/>:<Camera size={23}/>}</button></>:<><h3>{t('推荐菜','Recommended items')}</h3><div className="mt-rider-tags">{[t('招牌奶茶','Signature milk tea'),t('鲜果茶','Fruit tea'),t('椰奶','Coconut milk')].map(item=><button key={item} className={draft.recommendations.includes(item)?'active':''} onClick={()=>update({recommendations:draft.recommendations.includes(item)?draft.recommendations.filter(v=>v!==item):[...draft.recommendations,item]})}>{item}</button>)}</div></>}</section>}
    {expanded&&<label className="mt-ai-label"><input type="checkbox" checked={draft.aiContent} onChange={e=>update({aiContent:e.target.checked})}/>{t('内容声明：评价包含AI生成的内容','This review contains AI-generated content')}</label>}{error&&<p className="mt-form-error" role="alert">{error}</p>}
  </main><footer className="mt-review-submit"><button className={isOrder?'mt-yellow':'mt-orange-button'} disabled={!canSubmit} data-keep-keyboard="true" {...action('review.publish',submit)}>{canSubmit?t('发布','Publish'):isOrder?t('请评价商家和骑手','Rate the shop and courier'):t('发布','Publish')}</button></footer></div>;
}

export function ReviewSuccessPage(){
  const {id}=useParams();const t=useMtCopy();const {link}=useMeituanNav();const reviews=useMeituanStore(s=>s.reviews);const review=reviews.find(r=>r.id===id);
  return <div className="mt-page"><Header title="" right={<button {...link('review.done','/review-center',true)}>{t('完成','Done')}</button>}/><main className="mt-review-success"><CheckCircle size={65} color="#72b524"/><h2>{review?t('感谢评价','Thanks for your review'):t('评价不存在','Review not found')}</h2><p>{t('我们的进步离不开您的关注和支持','Thank you for sharing your experience')}</p>{review&&<button className="mt-outline-orange" {...link('review.view','/review-center?tab=reviewed',true)}>{t('查看评价','View review')}</button>}<section className="mt-card"><p>{t(`这是您的第 ${reviews.length} 条评价`,`You have shared ${reviews.length} reviews`)}</p><button className="mt-small-pill" {...link('review.browse','/',true)}>{t('去逛逛','Explore')}</button></section></main></div>;
}
