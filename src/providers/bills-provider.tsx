import { createContext, useContext, useState, type ReactNode } from "react";
import type { Item } from "../models/item";


/** Base item type (without quantity) */
export interface BillItem extends Item {
  quantity: number;
}

export interface Bill {
  id: string;
  items: BillItem[];
  total: number;
  discount: number;
  payable: number;
  receivedAmount: number;
  createdAt: number;
}



type BillsContextType = {
  billItems: BillItem[];
  addItem: (item: Item) => void;
  removeItem: (itemNumber: string) => void;
  clearBill: () => void;
  total: number;
  receivedAmount: number;
  balance: number;
  setReceivedAmount: (amount: number) => void;
  payable: number;
  setDiscount: (discount: number) => void;
  discount: number,
  selectedItemNumber: string | null;
  setSelectedItemNumber: (itemNumber: string | null) => void;
  updateQuantity: (itemNumber: string, quantity: number) => void;
  increaseSelectedItemQuantity: ()=> void;
  reduceSelectedItemQuantity: () => void;
  removeSelectedItem: () => void;

  holdBill: () => void;
  recallHeldBill: () => void;
  heldBills: Bill[];

  completeBill: () => Promise<void>;

  addPolythene: () => void;
};

const BillsContext = createContext<BillsContextType | undefined>(undefined);

type BillsProviderProps = {
  children: ReactNode;
};

export const BillsProvider = ({ children }: BillsProviderProps) => {
  const [billItems, setBillItems] = useState<BillItem[]>([]);
  const [receivedAmount, setReceivedAmount] = useState<number>(0);
  const [discount, setDiscount] = useState<number>(0);
  const [selectedItemNumber, setSelectedItemNumber] = useState<string | null>(null);
  const [heldBills, setHeldBills] = useState<Bill[]>([]);


  const POLYTHENE_ITEM: Item = {
    itemNumber: "POLY001",
    itemName: "Polythene",
    itemPrice: 5,
  };

  const addItem = (item: Item) => {
    setBillItems(prev => {
      const existing = prev.find(
        bi => bi.itemNumber === item.itemNumber
      );

      let updated;

      if (existing) {
        updated = prev.map(bi =>
          bi.itemNumber === item.itemNumber
            ? { ...bi, quantity: bi.quantity + 1 }
            : bi
        );
      } else {
        updated = [...prev, { ...item, quantity: 1 }];
      }

      // Always select last added/updated item
      setSelectedItemNumber(item.itemNumber);
      return updated;
    });
  };

  const updateQuantity = (itemNumber: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(itemNumber);
      return;
    }

    setBillItems(prev =>
      prev.map(bi =>
        bi.itemNumber === itemNumber ? { ...bi, quantity: quantity } : bi
      )
    );


  }

  const selectNearestItem = (
    items: BillItem[],
    removedIndex: number
  ) => {
    if (items.length === 0) {
      setSelectedItemNumber(null);
      return;
    }
  
    const newIndex =
      removedIndex > 0 ? removedIndex - 1 : 0;
  
    setSelectedItemNumber(items[newIndex].itemNumber);
  };

  const removeSelectedItem = () => {
    if (!selectedItemNumber) return;
  
    setBillItems(prev => {
      const index = prev.findIndex(
        i => i.itemNumber === selectedItemNumber
      );
  
      if (index === -1) return prev;
  
      const updated = prev.filter(
        i => i.itemNumber !== selectedItemNumber
      );
  
      selectNearestItem(updated, index);
      return updated;
    });
  };

  const reduceSelectedItemQuantity = () => {
    if (!selectedItemNumber) return;
  
    setBillItems(prev => {
      const index = prev.findIndex(
        i => i.itemNumber === selectedItemNumber
      );
  
      if (index === -1) return prev;
  
      const item = prev[index];
  
      // Remove item if qty <= 1
      if (item.quantity <= 1) {
        const updated = prev.filter(
          i => i.itemNumber !== selectedItemNumber
        );
  
        selectNearestItem(updated, index);
        return updated;
      }
  
      // Otherwise just reduce quantity
      return prev.map(i =>
        i.itemNumber === selectedItemNumber
          ? { ...i, quantity: i.quantity - 1 }
          : i
      );
    });
  };
  

  const removeItem = (itemNumber: string) => {
    setBillItems(prev => prev.filter(bi => bi.itemNumber !== itemNumber));
    setSelectedItemNumber(null);
  };

  const clearBill = () => {
    setBillItems([]);
  };

  const increaseSelectedItemQuantity = () => {
    if (!selectedItemNumber) return;
  
    setBillItems(prev =>
      prev.map(item =>
        item.itemNumber === selectedItemNumber
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const total = billItems.reduce((acc, item) => acc + item.itemPrice * item.quantity, 0);

  const payable = total - discount;

  const balance =
  receivedAmount > 0
    ? Math.max(receivedAmount - payable, 0)
    : 0;

    const buildCurrentBill = (): Bill => ({
      id: crypto.randomUUID(),
      items: billItems,
      total,
      discount,
      payable,
      receivedAmount,
      createdAt: Date.now(),
    });


    const holdBill = () => {
      if (billItems.length === 0) return;
    
      const bill = buildCurrentBill();
    
      setHeldBills(prev => [...prev, bill]); // stack (LIFO if you want)
      clearBill();
      setDiscount(0);
      setReceivedAmount(0);
    };

    const recallHeldBill = () => {
      setHeldBills(prev => {
        if (prev.length === 0) return prev;
    
        const lastBill = prev[prev.length - 1];
    
        setBillItems(lastBill.items);
        setDiscount(lastBill.discount);
        setReceivedAmount(lastBill.receivedAmount);
        setSelectedItemNumber(
          lastBill.items.length
            ? lastBill.items[lastBill.items.length - 1].itemNumber
            : null
        );
    
        return prev.slice(0, -1); // pop stack
      });
    };

    const completeBill = async () => {
      if (billItems.length === 0) return;
    
      const bill = buildCurrentBill();
    
      try {
        await fetch("/api/bills", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(bill),
        });
    
        // success → clear
        clearBill();
        setDiscount(0);
        setReceivedAmount(0);
        setSelectedItemNumber(null);
    
      } catch (err) {
        console.error("Failed to complete bill", err);
        // optionally show toast
      }
    };


    const addPolythene = () => {
      setBillItems(prev => {
        const existing = prev.find(
          item => item.itemNumber === POLYTHENE_ITEM.itemNumber
        );
    
        if (existing) {
          return prev.map(item =>
            item.itemNumber === POLYTHENE_ITEM.itemNumber
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        }
    
        return [...prev, { ...POLYTHENE_ITEM, quantity: 1 }];
      });
    
      setSelectedItemNumber(POLYTHENE_ITEM.itemNumber);
    };



  return (
    <BillsContext.Provider
      value={{
        billItems,
        addItem,
        removeItem,
        clearBill,
        total,
        receivedAmount,
        balance,
        setReceivedAmount,
        payable,
        setDiscount,
        discount,
        selectedItemNumber,
        setSelectedItemNumber,
        updateQuantity,
        increaseSelectedItemQuantity,
        reduceSelectedItemQuantity,
        removeSelectedItem,

        recallHeldBill,
        holdBill,
        heldBills,
        completeBill,
        addPolythene,
      }}
    >
      {children}
    </BillsContext.Provider>
  );
};



/** Custom hook for consuming the context */
export const useBills = () => {
  const context = useContext(BillsContext);

  if (!context) {
    throw new Error("useBills must be used within a BillsProvider");
  }

  return context;
};
