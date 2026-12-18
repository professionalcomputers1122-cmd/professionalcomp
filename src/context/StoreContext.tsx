"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  INITIAL_TICKETS,
  PRODUCTS,
  Product,
  ServiceTicket,
} from "@/data/mockData";

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CustomerOrder {
  orderId: string;
  date: string;
  status: "Delivered" | "Processing" | "Shipped";
  total: number;
  items: { name: string; quantity: number; price: number; image: string }[];
}

export interface CustomerProfile {
  name: string;
  phone: string;
  address: string;
  city: string;
}

interface StoreContextValue {
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  addToCart: (product: Product) => void;
  updateQty: (productId: string, delta: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  tickets: Record<string, ServiceTicket>;
  createBookingTicket: (payload: {
    name: string;
    phone: string;
    deviceType: string;
    serviceRequired: string;
    address: string;
    preferredDate: string;
    preferredTime: string;
    issueNotes?: string;
  }) => ServiceTicket;
  orders: CustomerOrder[];
  placePreviewOrder: () => CustomerOrder | null;
  profile: CustomerProfile;
  updateProfile: (next: CustomerProfile) => void;
  isLoginOpen: boolean;
  openLogin: () => void;
  closeLogin: () => void;
  userEmail: string | null;
  loginDemoUser: (email: string) => void;
  logoutDemoUser: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const DEFAULT_CART: CartItem[] = [
  { product: PRODUCTS[0], quantity: 1 }, // Lenovo IdeaPad Slim 3 - ₹42,990
  { product: PRODUCTS[4], quantity: 1 }, // Logitech M331 Silent Mouse - ₹999 (Subtotal ₹43,989!)
];

const DEFAULT_ORDERS: CustomerOrder[] = [
  {
    orderId: "ORD-2025-8841",
    date: "01 Dec 2025",
    status: "Delivered",
    total: 8999,
    items: [
      {
        name: PRODUCTS[3].name,
        quantity: 1,
        price: PRODUCTS[3].price,
        image: PRODUCTS[3].image,
      },
    ],
  },
];

const DEFAULT_PROFILE: CustomerProfile = {
  name: "Arun Kumar",
  phone: "+91 6380488373",
  address: "No. 24, Anna Salai, Tech Park Avenue",
  city: "Chennai, Tamil Nadu - 600002",
};

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(DEFAULT_CART);
  const [wishlist, setWishlist] = useState<string[]>([PRODUCTS[1].id]);
  const [tickets, setTickets] = useState<Record<string, ServiceTicket>>(INITIAL_TICKETS);
  const [orders, setOrders] = useState<CustomerOrder[]>(DEFAULT_ORDERS);
  const [profile, setProfile] = useState<CustomerProfile>(DEFAULT_PROFILE);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("pc_frontend_cart");
      if (savedCart) setCart(JSON.parse(savedCart));
      const savedWishlist = localStorage.getItem("pc_frontend_wishlist");
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
      const savedTickets = localStorage.getItem("pc_frontend_tickets");
      if (savedTickets) {
        const parsed = JSON.parse(savedTickets) as Record<string, ServiceTicket>;
        const numericOnly = Object.fromEntries(
          Object.entries(parsed).filter(([key]) => /^\d+$/.test(key))
        );
        setTickets({ ...INITIAL_TICKETS, ...numericOnly });
      }
      const savedOrders = localStorage.getItem("pc_frontend_orders");
      if (savedOrders) setOrders(JSON.parse(savedOrders));
      const savedProfile = localStorage.getItem("pc_frontend_profile");
      if (savedProfile) {
        const parsedProfile = JSON.parse(savedProfile) as CustomerProfile;
        if (parsedProfile.city?.toLowerCase().includes("tiruvallur")) {
          setProfile(DEFAULT_PROFILE);
        } else {
          setProfile(parsedProfile);
        }
      }
      const savedUser = localStorage.getItem("pc_frontend_user");
      if (savedUser) setUserEmail(savedUser);
    } catch {
      // Ignore storage errors in private browsing
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem("pc_frontend_cart", JSON.stringify(cart));
      localStorage.setItem("pc_frontend_wishlist", JSON.stringify(wishlist));
      localStorage.setItem("pc_frontend_tickets", JSON.stringify(tickets));
      localStorage.setItem("pc_frontend_orders", JSON.stringify(orders));
      localStorage.setItem("pc_frontend_profile", JSON.stringify(profile));
    } catch {
      // Ignore storage errors
    }
  }, [cart, wishlist, tickets, orders, profile, hydrated]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    showToast(`Added "${product.name}" to your cart`);
  };

  const updateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const next = exists
        ? prev.filter((id) => id !== productId)
        : [...prev, productId];
      showToast(exists ? "Removed from wishlist" : "Saved to wishlist");
      return next;
    });
  };

  const createBookingTicket: StoreContextValue["createBookingTicket"] = (payload) => {
    let ticketId = String(Math.floor(1004 + Math.random() * 8995));
    while (tickets[ticketId]) {
      ticketId = String(Math.floor(1004 + Math.random() * 8995));
    }
    const newTicket: ServiceTicket = {
      ticketId,
      statusLabel: "Request Received",
      serviceDate: payload.preferredDate || "Scheduled Today",
      device: payload.deviceType,
      problem: payload.serviceRequired,
      estimatedCompletion: payload.preferredDate || "Within 24 Hours",
      estimatedTime: `(${payload.preferredTime || "Flexible Slot"})`,
      technicianName: "Ramesh Kumar",
      technicianPhone: "+91 6380488373",
      notes:
        payload.issueNotes ||
        `Doorstep visit booked for ${payload.name} at ${payload.address}.`,
      steps: [
        { label: "Request Received", timestamp: "Just now", status: "current" },
        { label: "Diagnosis Completed", status: "pending" },
        { label: "Service In Progress", status: "pending" },
        { label: "Testing & Quality Check", status: "pending" },
        { label: "Ready for Delivery", status: "pending" },
      ],
    };

    setTickets((prev) => ({ ...prev, [ticketId]: newTicket }));
    showToast(`Booking confirmed! Ticket ${ticketId} created.`);
    return newTicket;
  };

  const placePreviewOrder = () => {
    if (cart.length === 0) return null;
    const subtotal = cart.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );
    const order: CustomerOrder = {
      orderId: `ORD-2026-${Math.floor(1000 + Math.random() * 8999)}`,
      date: "Today",
      status: "Processing",
      total: subtotal,
      items: cart.map((c) => ({
        name: c.product.name,
        quantity: c.quantity,
        price: c.product.price,
        image: c.product.image,
      })),
    };
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    showToast(`Preview order ${order.orderId} saved to Customer Dashboard!`);
    return order;
  };

  const updateProfile = (next: CustomerProfile) => {
    setProfile(next);
    showToast("Profile details updated (Frontend Preview)");
  };

  const loginDemoUser = (email: string) => {
    setUserEmail(email);
    try {
      localStorage.setItem("pc_frontend_user", email);
    } catch {
      // ignore
    }
    setIsLoginOpen(false);
    showToast(`Signed in as ${email} (Frontend Preview)`);
  };

  const logoutDemoUser = () => {
    setUserEmail(null);
    try {
      localStorage.removeItem("pc_frontend_user");
    } catch {
      // ignore
    }
    showToast("Signed out");
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <StoreContext.Provider
      value={{
        cart,
        cartCount,
        cartSubtotal,
        addToCart,
        updateQty,
        removeFromCart,
        clearCart,
        wishlist,
        toggleWishlist,
        tickets,
        createBookingTicket,
        orders,
        placePreviewOrder,
        profile,
        updateProfile,
        isLoginOpen,
        openLogin: () => setIsLoginOpen(true),
        closeLogin: () => setIsLoginOpen(false),
        userEmail,
        loginDemoUser,
        logoutDemoUser,
        toastMessage,
        showToast,
      }}
    >
      {children}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#072452] text-white px-5 py-3 rounded-full shadow-xl border border-blue-400/30 text-sm font-medium flex items-center gap-2.5 animate-fade-in">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0" />
          {toastMessage}
        </div>
      )}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
