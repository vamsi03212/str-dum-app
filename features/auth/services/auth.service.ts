import { API } from "@/core/url";

export interface ServiceResponse<T = any> {
  status: boolean;
  data?: T;
  message?: string;
}

const authService = {
  /**
   * Request OTP for login or signup
   * Pattern: { status: true, data } or { status: false, message }
   */
  requestOtp: async (identifier: string, role?: string): Promise<ServiceResponse> => {
    try {
      const response = await API.post("/auth/otp-request", { 
        email: identifier,
        role: role
      });
      return { status: true, data: response.data };
    } catch (error: any) {
      const errorMsg = error.response?.data?.message || "Failed to request OTP. Please check your connection.";
      return { status: false, message: errorMsg };
    }
  },

  /**
   * Verify OTP and get login token
   */
  verifyOtp: async (identifier: string, otp: string): Promise<ServiceResponse> => {
    try {
      const response = await API.post("/auth/otp-verify", { 
        email: identifier, 
        otp 
      });
      return { status: true, data: response.data };
    } catch (error: any) {
      const errorMsg = error.response?.data?.message || "Invalid or expired OTP. Please try again.";
      return { status: false, message: errorMsg };
    }
  },

  /**
   * Complete user profile for new registrations
   */
  completeProfile: async (email: string, name: string, age: string, zipcode: string): Promise<ServiceResponse> => {
    try {
      const response = await API.post("/auth/complete-profile", {
        email,
        name,
        age,
        zipcode
      });
      return { status: true, data: response.data };
    } catch (error: any) {
      const errorMsg = error.response?.data?.message || "Failed to complete profile. Please try again.";
      return { status: false, message: errorMsg };
    }
  },
};

export default authService;
