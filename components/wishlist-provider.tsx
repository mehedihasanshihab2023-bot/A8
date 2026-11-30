"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import { apiRequest, getErrorMessage } from "@/lib/api";
import { useAuth } from "@/components/auth-provider";

type WishlistContextValue = {
  ids: Set<string>;
  loading: boolean;
  isSaved: (studioId: string) => boolean;
  toggle: (studioId: string, title?: string) => Promise<boolean | void>;
  pending: string | null;
};

const WishlistContext = createContext<WishlistContextValue | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [ids, setIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(false);
  const [pending, setPending] = useState<string | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    let active = true;

    async function load() {
      if (!user) {
        setIds(new Set());
        return;
      }
      setLoading(true);
      try {
        const saved = await apiRequest<string[]>("/wishlist/ids");
        if (active) setIds(new Set(saved));
      } catch {
        if (active) setIds(new Set());
      } finally {
        if (active) setLoading(false);
      }
    }

    void load();
    return () => {
      active = false;
    };
  }, [user]);

  const isSaved = useCallback((studioId: string) => ids.has(studioId), [ids]);

  const toggle = useCallback(
    async (studioId: string, title?: string) => {
      if (!user) {
        toast.info("Sign in to save studios to your wishlist.");
        router.push(`/login?next=${encodeURIComponent(pathname)}`);
        return;
      }

      const saved = ids.has(studioId);
      setPending(studioId);

      // Optimistic update
      setIds((current) => {
        const next = new Set(current);
        if (saved) next.delete(studioId);
        else next.add(studioId);
        return next;
      });

      try {
        if (saved) {
          await apiRequest(`/wishlist/${studioId}`, { method: "DELETE" });
          toast.success("Removed from your saved studios.");
        } else {
          await apiRequest(`/wishlist/${studioId}`, { method: "POST" });
          toast.success(
            title ? `${title} saved to your wishlist.` : "Saved to your wishlist.",
          );
        }
      } catch (error) {
        setIds((current) => {
          const next = new Set(current);
          if (saved) next.add(studioId);
          else next.delete(studioId);
          return next;
        });
        toast.error(getErrorMessage(error));
      } finally {
        setPending(null);
      }

      return !saved;
    },
    [ids, pathname, router, user],
  );

  const value = useMemo(
    () => ({ ids, loading, isSaved, toggle, pending }),
    [ids, loading, isSaved, toggle, pending],
  );

  return (
    <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) throw new Error("useWishlist must be used inside WishlistProvider");
  return context;
}
