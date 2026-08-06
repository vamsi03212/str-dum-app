import { API } from "@/core/url";
import { ServiceResponse } from "./auth.service";

const userService = {
  /**
   * Update user's geolocation coordinates in the database
   */
  updateLocation: async (latitude: number, longitude: number): Promise<ServiceResponse> => {
    try {
      const response = await API.patch("/users/location", {
        latitude,
        longitude
      });
      return { status: true, data: response.data };
    } catch (error: any) {
      const errorMsg = error.response?.data?.message || "Failed to update location in database.";
      return { status: false, message: errorMsg };
    }
  },
};

export default userService;
