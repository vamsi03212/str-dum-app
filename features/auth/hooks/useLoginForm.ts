import { useState } from "react";
import { useForm } from "react-hook-form";
import { loginSchema, LoginFormValues } from "../validation/login-validation";
// import authService from "../services/auth.service";
import { useAuthStore } from "../store/useAuthStore";
import { Alert } from "react-native";

export const useLoginForm = () => {
  const setAuth = useAuthStore((state) => state.setAuth);

  const [showOtp, setShowOtp] = useState(false);
  const [needsProfile, setNeedsProfile] = useState(false);
  const [loading, setLoading] = useState(false);
  const [otp, setOtp] = useState("");

  const {
    control,
    handleSubmit,
    formState: { errors },
    setError,
    getValues,
  } = useForm<LoginFormValues>({
    defaultValues: {
      identifier: "",
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    // Dummy: skip API, go straight to OTP screen
    setShowOtp(true);
    // setLoading(true);
    // const res = await authService.requestOtp(data.identifier);
    // if (res.status) {
    //   setShowOtp(true);
    // } else {
    //   setError("identifier", { message: res.message });
    // }
    // setLoading(false);
  };

  const onVerifyOtp = async () => {
    if (!otp) return;
    // Dummy: any OTP entered → log in immediately
    // Token is a valid JWT (header.payload.sig) with exp far in the future so isTokenExpired() passes
    const identifier = getValues("identifier");
    const dummyUser = { id: 'dummy-user-1', name: 'Demo User', email: identifier || 'demo@stryk.app', role: 'CLIENT' };
    setAuth(dummyUser, 'eyJhbGciOiJub25lIn0.eyJleHAiOjk5OTk5OTk5OTl9.dummy');
    // setLoading(true);
    // try {
    //   const identifier = getValues("identifier");
    //   const res = await authService.verifyOtp(identifier, otp);
    //   if (res.status && res.data) {
    //     if (res.data.needsProfile) {
    //       setNeedsProfile(true);
    //       return;
    //     }
    //     setAuth(res.data.user, res.data.token);
    //     handleNavigation(res.data.user.role);
    //   } else {
    //     setError("identifier", { message: res.message });
    //     setOtp("");
    //   }
    // } catch (error: any) {
    //   setError("identifier", { message: "An unexpected error occurred. Please try again." });
    // } finally {
    //   setLoading(false);
    // }
  };

  const onCompleteProfile = async (name: string, age: string, zipcode: string) => {
    // setLoading(true);
    // try {
    //   const identifier = getValues("identifier");
    //   const res = await authService.completeProfile(identifier, name, age, zipcode);
    //   if (res.status && res.data) {
    //     setAuth(res.data.user, res.data.token);
    //     handleNavigation(res.data.user.role);
    //   } else {
    //     Alert.alert("Registration Failed", res.message || "Something went wrong.");
    //   }
    // } catch (error: any) {
    //   Alert.alert("Error", "Could not complete registration.");
    // } finally {
    //   setLoading(false);
    // }
  };

  const handleNavigation = (_role: string) => {
    // Navigation is handled by _layout.tsx routing effect watching isAuthenticated
  };

  return {
    control,
    onSubmit: handleSubmit(onSubmit),
    onVerifyOtp,
    onCompleteProfile,
    errors,
    showOtp,
    setShowOtp,
    needsProfile,
    setNeedsProfile,
    otp,
    setOtp,
    loading,
    identifier: getValues("identifier"),
  };
};
