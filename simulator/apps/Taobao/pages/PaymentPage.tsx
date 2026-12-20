import React, { useEffect, useState } from 'react';
import { useLocale } from '../../../os/locale';
import { BackDispatcher } from '../../../os/BackDispatcher';
import { useActivityContext } from '../../../os/ActivityContext';
import { useTaobaoStore } from '../state';
import { useTaobaoGestures } from '../hooks/useTaobaoGestures';
import { IcClose } from '../res/icons';
import '../Purchase.css';

export default function PaymentPage() {
  const zh = useLocale() === 'zh-Hans';
  const { activityId } = useActivityContext();
  const { bindTap, go } = useTaobaoGestures();
  const orders = useTaobaoStore(s => s.orders);
  const ids = useTaobaoStore(s => s.pendingPaymentIds);
  const confirmPayment = useTaobaoStore(s => s.confirmPayment);
  const abandonPayment = useTaobaoStore(s => s.abandonPayment);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [method, setMethod] = useState<'balance'|'bank'>('balance');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const pending = orders.filter(order => order.status === 'unpaid' && ids.includes(order.id));
  const total = pending.reduce((sum, order) => sum + order.totalCents, 0);
  const product = pending[0]?.items[0];
  const account = pending[0]?.address.phone.replace(/^(\d{3})\d+(\d{2})$/, '$1******$2');

  useEffect(() => BackDispatcher.register(`taobao.payment.${activityId}`, () => {
    const os = window.__OS__?.getState();
    const active = os?.tasks.find(task => task.taskId === os.activeTaskId);
    if (active?.stack.at(-1)?.activityId !== activityId) return false;
    if (!pending.length) return false;
    if (confirmOpen) setConfirmOpen(false); else setCancelOpen(value => !value);
    return true;
  }, 220), [activityId, pending.length, confirmOpen]);

  const abandon = () => { abandonPayment(); go('payment.cancel'); };
  return <div className="tb-payment" data-status-bar-foreground="light">
    <div className="tb-payment-backdrop">{product && <img src={product.image} alt="" />}<span>{zh ? '宝贝 · 种草' : 'Product'}</span></div>
    <section className="tb-payment-sheet" aria-label={zh ? '收银台' : 'Checkout'}>
      <button className="tb-payment-close" aria-label={zh ? '关闭收银台' : 'Close payment'} {...bindTap<HTMLButtonElement>({ kind: 'action', id: 'payment.cancel.open' }, { onTrigger: () => pending.length ? setCancelOpen(true) : abandon() })}><IcClose size={22} /></button>
      {pending.length ? <>
        <div className="tb-payment-amount"><small>¥</small>{(total / 100).toFixed(2)}</div>
        <p className="tb-payment-subtitle">{zh ? "请选择付款方式" : "Choose a payment method"}</p>
        <div className="tb-payment-account"><span>{zh ? '账号' : 'Account'}</span><span>{account}</span></div>
        <div className="tb-payment-methods">
          <p>{zh ? '选择付款方式' : 'Payment method'}</p>
          {[['balance', zh ? '支付宝余额' : 'Alipay balance'], ['bank', zh ? '银行卡' : 'Bank card']].map(([value, label]) => <button key={value} role="radio" aria-checked={method === value} onClick={() => setMethod(value as 'balance'|'bank')}><span className="tb-payment-method-icon">{value === 'balance' ? '支' : '▰'}</span>{label}<span className="tb-payment-check">{method === value ? '✓' : ''}</span></button>)}
        </div>
        <button className="tb-payment-confirm" {...bindTap<HTMLButtonElement>('payment.confirm', { onTrigger: () => setConfirmOpen(true) })}>{zh ? '确认交易' : 'Confirm payment'}</button>
      </> : <div className="tb-payment-empty">{zh ? '暂无待付款订单' : 'No pending payment'}</div>}
    </section>
    {confirmOpen && <div className="tb-payment-modal"><section role="dialog" aria-modal="true" aria-label={zh?"确认付款":"Confirm payment"}><h2>{zh?"确认付款":"Confirm payment"}</h2><p>{zh?`将使用${method==='bank'?"银行卡":"余额"}完成订单，金额 ¥${(total/100).toFixed(2)}。`:`Use ${method==='bank'?"a bank card":"balance"} for ¥${(total/100).toFixed(2)}.`}</p><div><button onClick={()=>setConfirmOpen(false)}>{zh?'取消':'Cancel'}</button><button onClick={()=>{if(confirmPayment(method))go('payment.confirm');}}>{zh?'确认付款':"Confirm payment"}</button></div></section></div>}
    {cancelOpen && <div className="tb-payment-modal" role="presentation">
      <section role="dialog" aria-modal="true" aria-labelledby="tb-cancel-title">
        <h2 id="tb-cancel-title">{zh ? '确定要放弃付款吗？' : 'Leave this payment?'}</h2>
        <p>{zh ? '订单将保留在待付款中，你可以稍后继续付款。' : 'Your order will remain unpaid. You can pay later.'}</p>
        <div><button {...bindTap<HTMLButtonElement>('payment.cancel', { onTrigger: abandon })}>{zh ? '放弃' : 'Leave'}</button><button onClick={() => setCancelOpen(false)}>{zh ? '继续付款' : 'Continue'}</button></div>
      </section>
    </div>}
  </div>;
}
