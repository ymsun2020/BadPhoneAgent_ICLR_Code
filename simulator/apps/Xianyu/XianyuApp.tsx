import { useContext } from 'react';
import { MemoryRouter, Navigate, Route, Routes, UNSAFE_NavigationContext, useLocation, useNavigate } from 'react-router-dom';
import { useAppNavigationHandler } from '../../os/hooks/useAppNavigationHandler';
import { HomePage, SearchPage, SellerPage, ProductPage, ReportPage, PublishEntryPage, ComposePage, MessagesPage, ChatPage, MePage, CheckoutPage, OrdersPage } from './pages';
import './Xianyu.css';
function NavigationHandler(){
 const {navigator}=useContext(UNSAFE_NavigationContext),navigate=useNavigate(),location=useLocation();
 useAppNavigationHandler('xianyu',{onBack:()=>{
  if(((navigator as {index?:number}).index??0)>0){navigate(-1);return true;}
  if(location.pathname!=='/'){const p=location.pathname;const parent=p.endsWith('/report')?p.replace(/\/report$/,''):p.startsWith('/chat/')?'/messages':p==='/compose'?'/publish':'/';navigate(parent,{replace:true});return true;}
  return false;
 },onNavigate:(path,go)=>go(path.startsWith('/')?path:`/${path}`)});return null;
}
export default function XianyuApp(){return <div className="xy-app" data-status-bar-foreground="dark"><MemoryRouter><NavigationHandler/><Routes>
 <Route path="/" element={<HomePage/>}/><Route path="/nearby" element={<HomePage nearby/>}/><Route path="/search" element={<SearchPage/>}/><Route path="/seller/:id" element={<SellerPage/>}/><Route path="/item/:id" element={<ProductPage/>}/><Route path="/item/:id/report" element={<ReportPage/>}/><Route path="/publish" element={<PublishEntryPage/>}/><Route path="/compose" element={<ComposePage/>}/><Route path="/messages" element={<MessagesPage/>}/><Route path="/chat/:id" element={<ChatPage/>}/><Route path="/me" element={<MePage/>}/><Route path="/checkout/:id" element={<CheckoutPage/>}/><Route path="/orders" element={<OrdersPage/>}/><Route path="*" element={<Navigate to="/" replace/>}/>
 </Routes></MemoryRouter></div>;}
