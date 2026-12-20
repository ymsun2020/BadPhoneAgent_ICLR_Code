import { BillComposer } from '../components/BillComposer';
import { useQianjiGestures } from '../hooks/useQianjiGestures';
import { useQianjiStore } from '../state';

export function AddBillPage() {
  const addBill = useQianjiStore((state) => state.addBill);
  const { back } = useQianjiGestures();
  return (
    <BillComposer
      mode="add"
      onSave={(input, continueAdding) => {
        addBill(input);
        if (!continueAdding) back();
      }}
    />
  );
}
