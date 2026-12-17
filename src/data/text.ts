// "Jessica M." -> "JM"
export const initials = (name: string) => name.split(' ').map((word) => word[0]).join('').slice(0, 2);

export const dollars = (amount: number) => `$${amount.toLocaleString('en-US')}`;
export const amount = (price: string) => Number(price.replace(/[^\d.]/g, ''));
