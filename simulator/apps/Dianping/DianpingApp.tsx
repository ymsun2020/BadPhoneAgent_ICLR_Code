import React, { useCallback, useContext } from 'react';
import { MemoryRouter, Navigate, Route, Routes, UNSAFE_NavigationContext, useLocation, useNavigate } from 'react-router-dom';
import { useAppNavigationHandler } from '../../os/hooks/useAppNavigationHandler';
import { HomePage, SearchPage, SearchResultsPage, ShopPage, ShopCollectionPage } from './Browsing';
import { MyReviewsPage, NotePage, ReviewPage, ReviewsPage, WriteReviewPage } from './Reviews';
import { DraftsPage, MePage, MessagesPage, ProfilePage } from './Profile';
import { useDianpingStore } from './state';
import { WriteNotePage } from './WriteNotePage';
import './dianping.css';

function NavigationHandler(){
 const location=useLocation();const navigate=useNavigate();const {navigator}=useContext(UNSAFE_NavigationContext);
 const onBack=useCallback(()=>{const index=(navigator as {index?:number}).index??0;if(index>0){navigate(-1);return true;}if(location.pathname==='/')return false;const shopMatch=location.pathname.match(/^\/shop\/([^/]+)\/(reviews|write)$/);const review=location.pathname.startsWith('/review/')?useDianpingStore.getState().reviews.find(r=>r.id===location.pathname.slice(8)):null;const parent=shopMatch?`/shop/${shopMatch[1]}`:review?`/shop/${review.shopId}/reviews`:['/profile','/drafts','/favorites','/history','/my-reviews'].includes(location.pathname)?'/me':'/';navigate(parent,{replace:true});return true;},[navigator,navigate,location.pathname]);
 useAppNavigationHandler('dianping',{onBack,onNavigate:(path,navigateToPath)=>navigateToPath(path.startsWith('/')?path:`/${path}`)});return null;
}
export default function DianpingApp(){return <div className="dianping-app"><MemoryRouter initialEntries={['/']}><NavigationHandler/><Routes><Route path="/" element={<HomePage/>}/><Route path="/search" element={<SearchPage/>}/><Route path="/results" element={<SearchResultsPage/>}/><Route path="/shop/:id" element={<ShopPage/>}/><Route path="/shop/:id/reviews" element={<ReviewsPage/>}/><Route path="/shop/:id/write" element={<WriteReviewPage/>}/><Route path="/review/:id" element={<ReviewPage/>}/><Route path="/note/write" element={<WriteNotePage/>}/><Route path="/note/:id" element={<NotePage/>}/><Route path="/me" element={<MePage/>}/><Route path="/profile" element={<ProfilePage/>}/><Route path="/favorites" element={<ShopCollectionPage kind="favorites"/>}/><Route path="/history" element={<ShopCollectionPage kind="history"/>}/><Route path="/map" element={<ShopCollectionPage kind="map"/>}/><Route path="/drafts" element={<DraftsPage/>}/><Route path="/my-reviews" element={<MyReviewsPage/>}/><Route path="/messages" element={<MessagesPage/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes></MemoryRouter></div>;}
