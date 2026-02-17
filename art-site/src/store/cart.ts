"use client";

import { create } from "zustand";
import type { Print } from "@/lib/types";

// Simple cart state using module-level state (no external store library needed)
export interface CartItem {
  print: Print;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  isOpen: boolean;
}

// Simple in-memory cart (client-side only)
let cartState: CartState = {
  items: [],
  isOpen: false,
};

let listeners: (() => void)[] = [];

function notifyListeners() {
  listeners.forEach((l) => l());
}

export function subscribeToCart(listener: () => void) {
  listeners.push(listener);
  return () => {
    listeners = listeners.filter((l) => l !== listener);
  };
}

export function getCart(): CartState {
  return cartState;
}

export function addToCart(print: Print) {
  const existing = cartState.items.find((item) => item.print.id === print.id);
  if (existing) {
    cartState = {
      ...cartState,
      items: cartState.items.map((item) =>
        item.print.id === print.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ),
    };
  } else {
    cartState = {
      ...cartState,
      items: [...cartState.items, { print, quantity: 1 }],
    };
  }
  notifyListeners();
}

export function removeFromCart(printId: string) {
  cartState = {
    ...cartState,
    items: cartState.items.filter((item) => item.print.id !== printId),
  };
  notifyListeners();
}

export function updateQuantity(printId: string, quantity: number) {
  if (quantity <= 0) {
    removeFromCart(printId);
    return;
  }
  cartState = {
    ...cartState,
    items: cartState.items.map((item) =>
      item.print.id === printId ? { ...item, quantity } : item
    ),
  };
  notifyListeners();
}

export function toggleCart() {
  cartState = { ...cartState, isOpen: !cartState.isOpen };
  notifyListeners();
}

export function closeCart() {
  cartState = { ...cartState, isOpen: false };
  notifyListeners();
}

export function clearCart() {
  cartState = { items: [], isOpen: false };
  notifyListeners();
}

export function getCartTotal(): number {
  return cartState.items.reduce(
    (total, item) => total + item.print.price * item.quantity,
    0
  );
}

export function getCartCount(): number {
  return cartState.items.reduce((count, item) => count + item.quantity, 0);
}
