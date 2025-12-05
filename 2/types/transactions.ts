export type TransactionType = 'Thu' | 'Chi';

export type TransactionItemProps = {
  title: string;
  amount: number;
  createdAt: Date;
  type: TransactionType;
};

export type ApiTransaction = {
  title: string;
  amount: number;
  createdAt: string;
  type: TransactionType;
  deletedAt: string | null;
  id: string;
};
