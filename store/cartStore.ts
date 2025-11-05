import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface BasketItem {
	id: number;
	name: string;
	price: number;
	quantity: number;
	image: string;
}

interface BasketState {
	items: BasketItem[];
	basketItemCount: number;
	basketTotal: number;
	addToBasket: (item: BasketItem) => void;
	removeFromBasket: (id: number) => void;
	updateQuantity: (id: number, quantity: number) => void;
	emptyBasket: () => void;
}

export type { BasketItem, BasketState };

export const useBasketStore = create<BasketState>()(
	persist(
		(set) => ({
			items: [],
			basketItemCount: 0,
			basketTotal: 0,

			addToBasket: (item: BasketItem) => {
				set((state) => {
					const existingItem = state.items.find((i) => i.id === item.id);
					if (existingItem) {
						// If item exists, update quantity
						const updatedItems = state.items.map((i) =>
							i.id === item.id
								? { ...i, quantity: i.quantity + item.quantity }
								: i
						);
						const newCount = updatedItems.reduce(
							(sum, it) => sum + it.quantity,
							0
						);
						const newTotal = updatedItems.reduce(
							(sum, it) => sum + it.price * it.quantity,
							0
						);
						return {
							items: updatedItems,
							basketItemCount: newCount,
							basketTotal: newTotal,
						};
					} else {
						// If item is new, add it
						const updatedItems = [...state.items, item];
						const newCount = updatedItems.reduce(
							(sum, it) => sum + it.quantity,
							0
						);
						const newTotal = updatedItems.reduce(
							(sum, it) => sum + it.price * it.quantity,
							0
						);
						return {
							items: updatedItems,
							basketItemCount: newCount,
							basketTotal: newTotal,
						};
					}
				});
			},

			removeFromBasket: (id: number) => {
				set((state) => {
					const updatedItems = state.items.filter((item) => item.id !== id);
					const newCount = updatedItems.reduce(
						(sum, it) => sum + it.quantity,
						0
					);
					const newTotal = updatedItems.reduce(
						(sum, it) => sum + it.price * it.quantity,
						0
					);
					return {
						items: updatedItems,
						basketItemCount: newCount,
						basketTotal: newTotal,
					};
				});
			},

			updateQuantity: (id: number, quantity: number) => {
				set((state) => {
					const updatedItems = state.items.map((item) =>
						item.id === id ? { ...item, quantity } : item
					);
					const newCount = updatedItems.reduce(
						(sum, it) => sum + it.quantity,
						0
					);
					const newTotal = updatedItems.reduce(
						(sum, it) => sum + it.price * it.quantity,
						0
					);
					return {
						items: updatedItems,
						basketItemCount: newCount,
						basketTotal: newTotal,
					};
				});
			},

			emptyBasket: () => {
				set({ items: [], basketItemCount: 0, basketTotal: 0 });
			},
		}),
		{
			name: "audiophile-basket",
			storage: createJSONStorage(() => localStorage),
		}
	)
);
