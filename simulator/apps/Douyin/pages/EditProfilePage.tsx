import { Avatar, Page, Scroll } from '../components';
import { useDouyinStore } from '../state';
import { useDouyinStrings } from '../hooks/useDouyinStrings';
import { useDouyinGestures } from '../hooks/useDouyinGestures';
import { IcBack, IcCamera, IcNext } from '../res/icons';
export function EditProfilePage(){
 const user=useDouyinStore(s=>s.user),t=useDouyinStrings(),{bindTap,bindBack}=useDouyinGestures();
 return <Page className="dy-edit-profile"><div className="dy-edit-cover"><button aria-label={t.back} {...bindBack()}><IcBack/></button><span><IcCamera size={20}/>{t.changeCover}</span></div><Scroll><div className="dy-edit-avatar"><button aria-label={t.changeAvatar} {...bindTap('douyin.avatar.open')}><Avatar user={user} large/><span><IcCamera size={25}/>{t.changeAvatar}</span></button></div><div className="dy-edit-rows"><button {...bindTap('douyin.name.open')}><label>{t.profileName}</label><b>{user.nickname}</b><IcNext/></button><button {...bindTap('douyin.bio.open')}><label>{t.profileBio}</label><span>{user.bio||t.bioHint}</span><IcNext/></button>{[[t.profileGender,t.genderHint],[t.profileBirthday,t.birthdayHint],[t.profileLocation,t.locationHint],[t.idLabel,user.id]].map(([label,value])=><div key={label}><label>{label}</label><span>{value}</span><IcNext/></div>)}</div></Scroll></Page>;
}
