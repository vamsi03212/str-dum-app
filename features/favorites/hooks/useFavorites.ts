import { useState } from "react";
// import { API } from "@/core/url";
import { useFavoriteStore } from "../store/useFavoriteStore";
// import { useDebounce } from "@/common/hooks/useDebounce";

export const useFavorites = () => {
  const { favoriteShops, toggleFavorite } = useFavoriteStore();
  const [searchQuery, setSearchQuery] = useState("");

  const mapToFavoriteItem = (shop: any) => ({
    id: shop.id,
    name: shop.name,
    category: shop.categories?.[0]?.name || "Service",
    rating: shop.rating || 4.5,
    reviews: shop.totalReviews || 0,
    distance: shop.distance != null ? `${shop.distance} km` : "—",
    openNow: true,
    nextSlot: "Available",
    image: shop.images?.[0] || '',
    tags: shop.categories?.map((c: any) => c.name) || [],
    priceRange: "CHF",
    rawShop: shop,
  });

  const q = searchQuery.toLowerCase().trim();
  const filtered = q
    ? favoriteShops.filter(
        (s) =>
          s.name?.toLowerCase().includes(q) ||
          s.location?.toLowerCase().includes(q) ||
          s.categories?.some((c: any) => c.name?.toLowerCase().includes(q))
      )
    : favoriteShops;

  const favorites = filtered.map(mapToFavoriteItem);

  const handleUnfavorite = async (id: string) => {
    await toggleFavorite(id);
  };

  return {
    favorites,
    isLoading: false,
    isFetchingMore: false,
    handleUnfavorite,
    searchQuery,
    setSearchQuery,
    loadMore: () => {},
    refresh: () => {},
  };

  // ── Original API-backed implementation ──────────────────────────────────────
  // const [favorites, setFavorites] = useState<any[]>([]);
  // const [isLoading, setIsLoading] = useState(false);
  // const [isFetchingMore, setIsFetchingMore] = useState(false);
  // const [page, setPage] = useState(1);
  // const [hasMore, setHasMore] = useState(false);
  // const debouncedSearch = useDebounce(searchQuery, 500);
  //
  // const fetchFavorites = useCallback(async (pageNum = 1, search = "", isRefresh = false) => {
  //   try {
  //     if (pageNum === 1) setIsLoading(true);
  //     else setIsFetchingMore(true);
  //     const response = await API.get("/favorites", {
  //       params: { search, page: pageNum, limit: 10 }
  //     });
  //     if (response.data.success) {
  //       const mappedFavorites = response.data.favorites.map((shop: any) => ({
  //         id: shop.id,
  //         name: shop.name,
  //         category: shop.categories?.[0]?.name || "Service",
  //         rating: shop.rating || 4.5,
  //         reviews: shop.totalReviews || 0,
  //         distance: "1.2 km",
  //         openNow: true,
  //         nextSlot: "Available",
  //         image: getImageUrl(shop.images?.[0]).uri,
  //         tags: shop.categories?.map((c: any) => c.name) || [],
  //         priceRange: "CHF",
  //         rawShop: shop,
  //       }));
  //       setFavorites(prev => isRefresh || pageNum === 1 ? mappedFavorites : [...prev, ...mappedFavorites]);
  //       setHasMore(response.data.pagination.hasMore);
  //       setPage(pageNum);
  //     }
  //   } catch (error) {
  //     console.error("Fetch favorites error:", error);
  //   } finally {
  //     setIsLoading(false);
  //     setIsFetchingMore(false);
  //   }
  // }, []);
  //
  // useEffect(() => {
  //   fetchFavorites(1, debouncedSearch, true);
  // }, [debouncedSearch, fetchFavorites]);
  //
  // const loadMore = () => {
  //   if (hasMore && !isFetchingMore && !isLoading) fetchFavorites(page + 1, searchQuery);
  // };
  //
  // const handleUnfavorite = async (id: string) => {
  //   const success = await toggleFavorite(id);
  //   if (success) setFavorites((prev) => prev.filter((s) => s.id !== id));
  // };
  //
  // return { favorites, isLoading, isFetchingMore, handleUnfavorite, searchQuery, setSearchQuery,
  //   loadMore, refresh: () => fetchFavorites(1, searchQuery, true) };
};
