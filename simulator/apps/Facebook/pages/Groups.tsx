import {useContext,useEffect,useRef,useState} from 'react';
import {ImageAttachmentGallery} from '@/ui/media/ImageAttachments';
import {isSendableImage,validImages} from '@/ui/media/images';
import {useParams,useSearchParams} from 'react-router-dom';
import {useMediaItems} from '@/os/hooks/useMediaItems';
import {Page,Header,Scroll,ScrollMemory,Avatar,DateLabel,Sheet,useDraft,dismissKeyboard} from '../components';
import {useFacebookStore} from '../state';
import {useFacebookGestures} from '../hooks/useFacebookGestures';
import {useFacebookStrings} from '../hooks/useFacebookStrings';
import {Photo} from '../media';
import {PostCard} from './Feed';
import {IcSearch,IcFriends,IcSettings,IcRight,IcGlobe,IcImage,IcDown,IcCheck,IcClose} from '../res/icons';
export function Gallery({avatar=false,draftKey=''}:{avatar?:boolean;draftKey?:string}){
 const items=useMediaItems('image',true).filter(item=>isSendableImage(item.path)),s=useFacebookStore(),t=useFacebookStrings(),{bindTap,bindAction}=useFacebookGestures();
 return <><div className="fb-gallery-label"><b>{t.gallery}</b><IcDown size={18}/></div><div className="fb-gallery">{items.map(item=><button key={item.path} aria-label={item.name} aria-pressed={avatar?undefined:s.drafts[draftKey]?.images.includes(item.path)||false} {...(avatar?bindTap('facebook.profile.avatar.preview',{params:{image:item.path}}):bindAction('facebook.create.photo.toggle',{params:{path:item.path},onTrigger:()=>s.selectImage(draftKey,item.path)}))}><Photo path={item.path}/>{!avatar&&s.drafts[draftKey]?.images.includes(item.path)&&<b>{s.drafts[draftKey].images.indexOf(item.path)+1}</b>}</button>)}</div>{!items.length&&<p className="fb-empty">{t.noPhotos}</p>}</>;
}
export function GroupsPage(){const s=useFacebookStore(),t=useFacebookStrings(),{bindTap}=useFacebookGestures();return <Page><Header title={t.groups}><button aria-label={t.search} {...bindTap('facebook.search.open')}><IcSearch/></button></Header><Scroll><h2 className="fb-heading">{t.yourGroups}</h2><div className="fb-group-grid">{s.groupIds.map(id=><button key={id} data-group-id={id} {...bindTap('facebook.group.open',{params:{groupId:id}})}><Photo path={s.groups[id].cover}/><b>{s.groups[id].name}</b><small>{t.groupPrivacy} · {s.groups[id].memberIds.length} {t.members}</small><span>{t.viewGroup}</span></button>)}</div></Scroll></Page>;}
export function GroupPage(){
 const {groupId=''}=useParams(),[q]=useSearchParams(),category=q.get('category')||'all',s=useFacebookStore(),g=s.groups[groupId],t=useFacebookStrings(),{bindTap}=useFacebookGestures();
 if(!g)return <Page><Header title={t.groups}/><p className="fb-empty">{t.noResults}</p></Page>;
 const posts=s.postIds.map(id=>s.posts[id]).filter(p=>p.groupId===groupId).reverse();
 return <Page><Header title={g.name}/><Scroll><Photo path={g.cover} className="fb-group-cover"/><div className="fb-group-summary"><h1>{g.name}</h1><p><IcGlobe size={15}/>{t.groupPrivacy} · {g.memberIds.length} {t.members}</p><div className="fb-profile-buttons"><span className="fb-button"><IcCheck size={18}/>{t.joined}</span>{g.adminIds.includes(s.user.id)&&<button className="fb-primary" {...bindTap('facebook.group.manage',{params:{groupId}})}>{t.manage}</button>}</div></div><div className="fb-chips">{(['all','about','photos'] as const).map(c=><button key={c} className={category===c?'active':''} {...bindTap('facebook.group.category.switch',{params:{groupId,category:c}})}>{t[c]}</button>)}</div>
 {category==='about'?<div className="fb-section"><h2>{t.about}</h2><p className="fb-prewrap">{g.description}</p><h3>{t.groupMembers}</h3><p>{g.memberIds.length} {t.members}</p><p>{t.groupHelp}</p></div>:<><div className="fb-composer-entry"><Avatar id="me"/><button {...bindTap('facebook.create.open',{params:{groupId}})}>{t.writeGroup}</button><button className="fb-green" aria-label={t.photoVideo} {...bindTap('facebook.create.open',{params:{groupId,media:'photos'}})}><IcImage/></button></div><div className="fb-section-title">{t.recentActivity}</div>{posts.filter(p=>category!=='photos'||p.images.length).map(post=><PostCard key={post.id} postId={post.id}/>)}{!posts.length&&<p className="fb-empty">{t.noPosts}</p>}</>}
 </Scroll></Page>;
}
export function GroupManagePage(){const {groupId=''}=useParams(),t=useFacebookStrings(),{bindTap}=useFacebookGestures();return <Page><Header title={t.manage}/><Scroll><button className="fb-setting-row" {...bindTap('facebook.group.settings',{params:{groupId}})}><IcSettings/>{t.groupSettings}<IcRight/></button></Scroll></Page>;}
export function GroupSettingsPage(){const {groupId=''}=useParams(),s=useFacebookStore(),t=useFacebookStrings(),{bindTap}=useFacebookGestures();return <Page><Header title={t.groupSettings}/><Scroll><h2 className="fb-heading">{s.groups[groupId]?.name}</h2><button className="fb-setting-row" {...bindTap('facebook.group.description',{params:{groupId}})}><IcFriends/>{t.groupDescription}<IcRight/></button><p className="fb-section fb-prewrap">{s.groups[groupId]?.description}</p></Scroll></Page>;}
export function GroupDescriptionPage(){
 const {groupId=''}=useParams(),s=useFacebookStore(),t=useFacebookStrings(),{bindAction,back}=useFacebookGestures(),key=`group:${groupId}`;useDraft(key);const value=s.drafts[key]?.body??s.groups[groupId]?.description??'';
 return <Page><Header title={t.groupDescription}/><Scroll><label className="fb-edit-label">{t.groupDescription}<textarea rows={8} aria-label={t.groupDescription} placeholder={t.descriptionHint} value={value} maxLength={3000} data-action="facebook.group.description.input" data-action-type="input" data-action-params={JSON.stringify({value})} onChange={e=>s.updateDraft(key,{body:e.target.value})}/></label></Scroll><div className="fb-bottom-button" data-keep-keyboard="true"><button className="fb-primary" {...bindAction('facebook.group.description.submit',{onTrigger:()=>{if(s.updateGroupDescription(groupId,value)){dismissKeyboard();back();}}})}>{t.save}</button></div></Page>;
}
export function CreatePage(){
 const [q]=useSearchParams(),groupId=q.get('groupId'),s=useFacebookStore(),t=useFacebookStrings();
 const {bindTap,bindBack,bindAction,go,back}=useFacebookGestures();
 const key=`create:${groupId||'feed'}`,d=useDraft(key,true),g=groupId?s.groups[groupId]:null;
 const [audienceOpen,setAudienceOpen]=useState(false),[error,setError]=useState('');
 const openedPhotos=useRef(false),scrollMemory=useContext(ScrollMemory);
 useEffect(()=>{
  if(q.get('media')==='photos'&&!openedPhotos.current){
   openedPhotos.current=true;
   go('facebook.create.gallery');
  }
 },[q,go]);
 const audience=d.audience||'public';
 const publish=()=>{const id=s.publish(groupId);if(id){dismissKeyboard();scrollMemory.delete(`${groupId?`/group/${groupId}`:'/'}:`);go('facebook.create.publish',{postId:id,...(groupId?{groupId}:{})},{popTo:'/create',popToInclusive:true,mode:'push'});}else setError(t.invalid);};
 const publishButton=<button className="fb-primary" disabled={!d.body.trim()&&!d.images.length} {...bindTap('facebook.create.publish',{onTrigger:publish})}>{t.publish}</button>;
 return <Page className="fb-create">
  <Header title={t.newPost}>{publishButton}</Header>
  <Scroll>
   <div className="fb-author"><Avatar id="me"/><div><b>{s.user.name}</b>{g?<small><IcFriends size={13}/>{g.name}</small>:<button className="fb-audience-button" aria-label={t.audience} aria-expanded={audienceOpen} {...bindAction('facebook.create.audience.open',{onTrigger:()=>{dismissKeyboard();setAudienceOpen(true);}})}>{audience==='public'?<IcGlobe size={13}/>:<IcFriends size={13}/>} {audience==='public'?t.public:t.friendsAudience}<IcDown size={12}/></button>}</div></div>
   <textarea className="fb-compose-text" aria-label={t.newPost} placeholder={g?t.writeGroup:t.write} value={d.body} data-action="facebook.create.body.input" data-action-type="input" data-action-params={JSON.stringify({value:d.body})} onChange={e=>s.updateDraft(key,{body:e.target.value})}/>
   <div className={`fb-compose-images count-${d.images.length}`}>{d.images.map((path,index)=><div className="fb-compose-photo" key={path}><Photo path={path} alt={`${t.photos} ${index+1}`}/><button aria-label={`${t.imageRemove} ${index+1}`} {...bindAction('facebook.create.photo.toggle',{params:{path},onTrigger:()=>s.selectImage(key,path)})}><IcClose size={20}/></button></div>)}</div>
   {error&&<p role="alert" className="fb-section">{error}</p>}
  </Scroll>
  <div className="fb-create-tools" data-keep-keyboard="true"><button {...bindTap('facebook.create.gallery',{beforeTrigger:dismissKeyboard})}><IcImage size={27}/>{t.photoVideo}</button><small>{d.images.length>0?`${d.images.length} ${t.photoCount}`:''}</small></div>
  {q.get('panel')==='gallery'&&<div className="fb-create-gallery"><ImageAttachmentGallery labels={{...t,imageGallery:t.cameraRoll,imageDone:t.next}} initial={d.images} limit={9} cancel={bindBack()} select={(path,toggle)=>bindAction('facebook.create.photo.toggle',{params:{path},onTrigger:toggle})} confirm={(images,fail)=>bindAction('facebook.create.photos.confirm',{onTrigger:()=>{if(!validImages(images)){fail();return;}s.updateDraft(key,{images});back();}})}/></div>}
  {audienceOpen&&<div className="fb-audience-overlay" role="dialog" aria-modal="true" aria-label={t.audience}><header><button aria-label={t.close} {...bindAction('facebook.create.audience.close',{onTrigger:()=>setAudienceOpen(false)})}><IcClose/></button><b>{t.audience}</b></header><p>{t.audienceDescription}</p>{(['public','friends'] as const).map(value=><button key={value} role="radio" aria-checked={audience===value} {...bindAction('facebook.create.audience.select',{params:{audience:value},onTrigger:()=>{s.updateDraft(key,{audience:value});setAudienceOpen(false);}})}>{value==='public'?<IcGlobe/>:<IcFriends/>}<span>{value==='public'?t.public:t.friendsAudience}</span>{audience===value&&<IcCheck/>}</button>)}</div>}
 </Page>;
}
