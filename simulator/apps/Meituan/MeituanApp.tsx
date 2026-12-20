import React, { useContext } from 'react';
import { MemoryRouter, Navigate, Route, Routes, UNSAFE_NavigationContext, useLocation, useNavigate } from 'react-router-dom';
import { useAppNavigationHandler } from '../../os/hooks/useAppNavigationHandler';
import HomePage, { DiscoverPage } from './pages/HomePage';
import MePage, { SavedPage, BenefitsPage } from './pages/MePage';
import ProfilePage, { SettingsPage } from './pages/ProfilePage';
import SearchPage from './pages/SearchPage';
import OrdersPage, { OrderDetailPage, ReviewCenterPage } from './pages/OrdersPage';
import ShopPage, { BranchesPage } from './pages/ShopPage';
import ReviewPage, { ReviewSuccessPage } from './pages/ReviewPage';
import UtilityPages from './pages/UtilityPages';
import MembershipPages from './pages/MembershipPages';
import './Meituan.css';

function NavigationHandler(){
  const {navigator}=useContext(UNSAFE_NavigationContext);const navigate=useNavigate();const location=useLocation();
  useAppNavigationHandler('meituan',{onBack:()=>{
    if(location.pathname==='/profile'&&location.search){navigate('/profile',{replace:true});return true;}
    if(((navigator as {index?:number}).index??0)>0){navigate(-1);return true;}
    if(location.pathname!=='/'){const p=location.pathname;const fallback=p.startsWith('/review/order/')?'/review-center':p.startsWith('/review/shop/')?`/shop/${p.split('/').pop()}?tab=reviews`:p==='/profile'?'/settings':p==='/settings'||p==='/orders'||p==='/review-center'?'/me':'/';navigate(fallback,{replace:true});return true;}
    return false;
  },onNavigate:(path,go)=>go(path.startsWith('/')?path:`/${path}`)});
  return null;
}

export default function MeituanApp(){return <div className="mt-app" data-status-bar-foreground="dark"><MemoryRouter><NavigationHandler/><Routes>
  <Route path="/" element={<HomePage/>}/><Route path="/discover" element={<DiscoverPage/>}/><Route path="/me" element={<MePage/>}/><Route path="/search" element={<SearchPage/>}/><Route path="/settings" element={<SettingsPage/>}/><Route path="/profile" element={<ProfilePage/>}/><Route path="/orders" element={<OrdersPage/>}/><Route path="/orders/:id" element={<OrderDetailPage/>}/><Route path="/review-center" element={<ReviewCenterPage/>}/><Route path="/shop/:id" element={<ShopPage/>}/><Route path="/branches/:brand" element={<BranchesPage/>}/><Route path="/review/success/:id" element={<ReviewSuccessPage/>}/><Route path="/review/:kind/:id" element={<ReviewPage/>}/><Route path="/saved" element={<SavedPage/>}/><Route path="/benefits" element={<BenefitsPage/>}/>{['messages','address','account','language','cart','wallet/monthly','wallet/bills','wallet/rewards'].map(path=><Route key={path} path={`/${path}`} element={<UtilityPages/>}/>)}{['coins','membership','membership/hotel'].map(path=><Route key={path} path={`/${path}`} element={<MembershipPages/>}/>)}<Route path="*" element={<Navigate to="/" replace/>}/>
</Routes></MemoryRouter></div>;}
