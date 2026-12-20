import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { BillComposer } from '../components/BillComposer';
import { useQianjiGestures } from '../hooks/useQianjiGestures';
import { useQianjiStore } from '../state';

export function EditBillPage() {
  const { billId = '' } = useParams();
  const bill = useQianjiStore((state) => state.bills.find((item) => item.id === billId));
  const updateBill = useQianjiStore((state) => state.updateBill);
  const { back } = useQianjiGestures();

  useEffect(() => {
    if (!bill) back();
  }, [back, bill]);

  if (!bill) {
    return null;
  }

  return (
    <BillComposer
      mode="edit"
      initialBill={bill}
      onSave={(input) => {
        updateBill(bill.id, input);
        back(2);
      }}
    />
  );
}
