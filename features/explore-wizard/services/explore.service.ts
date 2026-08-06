import { API } from "@/core/url";
import { ServiceResponse } from "@/features/auth/services/auth.service";

export interface ExploreParams {
  locationType: 'salon' | 'home';
  serviceType: string | null;
  date: string;
  timeSlot: string;
  latitude?: number | null;
  longitude?: number | null;
  limit?: number;
  page?: number;
  search?: string;
  rating?: number;
  maxDistance?: number;
}

const exploreService = {
  /**
   * Explore professionals/shops based on user preferences
   * GET /shops/explore
   */
  exploreMatches: async (params: ExploreParams): Promise<ServiceResponse> => {
    try {
      const response = await API.get("/shops/explore", {
        params: {
          locationType: params.locationType,
          serviceType: params.serviceType,
          date: params.date,
          timeSlot: params.timeSlot,
          latitude: params.latitude,
          longitude: params.longitude,
          limit: params.limit,
        }
      });
      return { status: true, data: response.data };
    } catch (error: any) {
      const errorMsg = error.response?.data?.message || "Failed to find matches. Please try again.";
      return { status: false, message: errorMsg };
    }
  },

  /**
   * Discovery professionals/shops with pagination and search
   * GET /shops/discovery
   */
  discoveryMatches: async (params: ExploreParams): Promise<ServiceResponse> => {
    try {
      const response = await API.get("/shops/discovery", {
        params: {
          locationType: params.locationType,
          serviceType: params.serviceType,
          date: params.date,
          timeSlot: params.timeSlot,
          latitude: params.latitude,
          longitude: params.longitude,
          limit: params.limit,
          page: params.page,
          search: params.search,
          rating: params.rating,
          maxDistance: params.maxDistance,
        }
      });
      return { status: true, data: response.data };
    } catch (error: any) {
      return {
        status: false,
        message: error.response?.data?.message || error.message,
      };
    }
  },
};

export default exploreService;
