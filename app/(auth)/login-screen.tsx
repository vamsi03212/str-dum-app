import React, { useLayoutEffect, useState } from "react";
import { moderateScale } from "react-native-size-matters";
import {
  View,
  ScrollView,
  ImageBackground,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  StyleSheet,
  Keyboard,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Mail } from "lucide-react-native";
import { useNavigation } from "expo-router";
import { Image } from "expo-image";
import { Controller } from "react-hook-form";
import Typography from "@/common/components/Typography";
import Input from "@/common/components/Input";
import OtpInput from "@/common/components/OtpInput";
import { useLoginForm } from "@/features/auth/hooks/useLoginForm";
import * as WebBrowser from "expo-web-browser";
import { WEB_REGISTER_URL } from "@/core/url";


const { height, width } = Dimensions.get("window");

const LoginScreen = () => {
  const navigation = useNavigation();
  const [profileData, setProfileData] = useState({
    name: "",
    age: "",
    zipcode: ""
  });

  const { 
    control, 
    onSubmit, 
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
    identifier 
  } = useLoginForm();

  useLayoutEffect(() => {
    navigation.getParent()?.setOptions({
      tabBarStyle: { display: "none" },
    });
    
    return () => {
      navigation.getParent()?.setOptions({
        tabBarStyle: undefined,
      });
    };
  }, [navigation]);

  const handleRegister = async () => {
    await WebBrowser.openBrowserAsync(WEB_REGISTER_URL);
  };

  const [profileErrors, setProfileErrors] = useState({
    name: "",
    age: "",
    zipcode: ""
  });

  const handleCompleteProfile = () => {
    const errors = { name: "", age: "", zipcode: "" };
    let hasError = false;

    // Name Validation (3-50)
    const trimmedName = profileData.name.trim();
    if (trimmedName.length < 3) {
      errors.name = "Name must be at least 3 characters";
      hasError = true;
    } else if (trimmedName.length > 50) {
      errors.name = "Name cannot exceed 50 characters";
      hasError = true;
    }

    // Age Validation (1-100)
    const ageNum = parseInt(profileData.age);
    if (profileData.age && (isNaN(ageNum) || ageNum < 1 || ageNum > 100)) {
      errors.age = "Enter age between 1-100";
      hasError = true;
    }

    // Zipcode Validation (1-9)
    const trimmedZip = profileData.zipcode.trim();
    if (trimmedZip && (trimmedZip.length < 1 || trimmedZip.length > 9)) {
      errors.zipcode = "Invalid zip code length";
      hasError = true;
    }

    if (hasError) {
      setProfileErrors(errors);
      return;
    }

    onCompleteProfile(trimmedName, profileData.age, trimmedZip);
  };

  const updateProfileField = (field: keyof typeof profileData, value: string) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
    setProfileErrors(prev => ({ ...prev, [field]: "" }));
  };

  const getHeading = () => {
    if (needsProfile) return "Complete your\nprofile";
    if (showOtp) return "Verify your\naccount";
    return "Find your\nperfect service";
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />
        
        {/* Decorative Background Elements */}
        <View 
          className="absolute top-[-100] right-[-50] w-[300] h-[300] rounded-full bg-primary/10" 
          style={{ transform: [{ scale: 1.5 }] }}
        />
        <View 
          className="absolute bottom-[-50] left-[-100] w-[400] h-[400] rounded-full bg-secondary/30" 
          style={{ transform: [{ scale: 1.2 }] }}
        />

        <KeyboardAvoidingView 
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
        >
          <ScrollView 
            contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 24, paddingTop: 64, paddingBottom: 48 }}
            showsVerticalScrollIndicator={false}
          >
            {/* Logo */}
            <View className="items-center">
              <Image 
                source={require("@/assets/logos/stryk-logo-transparent.svg")}
                style={{ width: 140, height: 40 }}
                contentFit="contain"
              />
              <View className="flex-row items-center mt-2">
                <View className="h-[0.5px] w-20 bg-[#DBD4CE]" />
                <Typography
                  variant="regular"
                  size={9}
                  className="tracking-[4px] text-[#6B6B6B] mx-4 uppercase"
                >
                  Beauty Everywhere
                </Typography>
                <View className="h-[0.5px] w-20 bg-[#DBD4CE]" />
              </View>
            </View>

            <View className="flex-1" />

            {/* Main Content Group */}
            <View className="items-center w-full">
              <Typography
                variant="medium"
                size={36}
                className="text-center leading-[44px] text-text-primary"
              >
                {getHeading()}
              </Typography>

              <View className="w-full mt-10">
                {!showOtp && !needsProfile && (
                  <View>
                    <Controller
                      control={control}
                      name="identifier"
                      render={({ field: { onChange, onBlur, value } }) => (
                        <Input
                          placeholder="Enter Email / Phone Number"
                          icon="Mail"
                          editable={!loading}
                          containerClassName={`bg-white h-14 rounded-2xl ${
                            errors.identifier ? "border-red-500" : "border-border-color"
                          }`}
                          onBlur={onBlur}
                          onChangeText={onChange}
                          value={value}
                          error={errors.identifier?.message}
                          keyboardType="default"
                          autoCapitalize="none"
                        />
                      )}
                    />
                  </View>
                )}

                {showOtp && !needsProfile && (
                  <View>
                    <Typography size={14} className="text-center text-text-secondary mb-6">
                      Enter the 6-digit code sent to{"\n"}
                      <Typography variant="semibold">{identifier}</Typography>
                    </Typography>
                    <OtpInput code={otp} setCode={setOtp} editable={!loading} />
                    {errors.identifier && (
                      <Typography size={12} className="text-red-500 text-center mt-4">
                        {errors.identifier.message}
                      </Typography>
                    )}
                    <TouchableOpacity disabled={loading} className="mt-4 items-center">
                      <Typography size={14} variant="medium" className={`text-text-primary ${loading ? "opacity-30" : ""}`}>
                        Resend code
                      </Typography>
                    </TouchableOpacity>
                  </View>
                )}

                {needsProfile && (
                  <View className="gap-4">
                    <Typography size={14} className="text-center text-text-secondary mb-2">
                      Please provide a few more details to create your account
                    </Typography>
                    <Input
                      placeholder="Full Name"
                      icon="User"
                      editable={!loading}
                      containerClassName={`bg-white h-14 rounded-2xl ${profileErrors.name ? 'border-red-500' : 'border-border-color'}`}
                      onChangeText={(val) => updateProfileField('name', val)}
                      value={profileData.name}
                      error={profileErrors.name}
                    />
                    <View className="flex-row gap-4">
                      <View className="flex-1">
                        <Input
                          placeholder="Age"
                          icon="Calendar"
                          editable={!loading}
                          containerClassName={`bg-white h-14 rounded-2xl ${profileErrors.age ? 'border-red-500' : 'border-border-color'}`}
                          onChangeText={(val) => updateProfileField('age', val)}
                          value={profileData.age}
                          keyboardType="numeric"
                          error={profileErrors.age}
                        />
                      </View>
                      <View className="flex-1">
                        <Input
                          placeholder="Zip Code"
                          icon="MapPin"
                          editable={!loading}
                          containerClassName={`bg-white h-14 rounded-2xl ${profileErrors.zipcode ? 'border-red-500' : 'border-border-color'}`}
                          onChangeText={(val) => updateProfileField('zipcode', val)}
                          value={profileData.zipcode}
                          keyboardType="numeric"
                          error={profileErrors.zipcode}
                        />
                      </View>
                    </View>
                  </View>
                )}
                
                {!errors.identifier && !showOtp && !needsProfile && (
                  <Typography size={12} className="mt-3 text-center text-text-secondary">
                    We'll send you a code to verify your account
                  </Typography>
                )}
              </View>

              {/* Primary Action Button */}
              <TouchableOpacity 
                className={`bg-text-primary w-full h-14 rounded-2xl items-center justify-center mt-8 ${loading ? "opacity-70" : ""}`}
                onPress={needsProfile ? handleCompleteProfile : (showOtp ? onVerifyOtp : onSubmit)}
                disabled={loading}
              >
                <Typography variant="semibold" size={moderateScale(14)} color="#FFFFFF">
                  {loading ? "Please wait..." : (needsProfile ? "Complete Registration" : (showOtp ? "Verify" : "Continue"))}
                </Typography>
              </TouchableOpacity>

              {/* Social Login Buttons - commented out for demo build */}
              {false && !showOtp && !needsProfile && (
                <>
                  {/* Divider */}
                  <View className="flex-row items-center w-full mt-8 mb-4">
                    <View className="flex-1 h-[0.5px] bg-border-color" />
                    <Typography size={moderateScale(11)} className="mx-3 text-text-secondary">
                      or continue with
                    </Typography>
                    <View className="flex-1 h-[0.5px] bg-border-color" />
                  </View>

                  {/* Continue with Google */}
                  <TouchableOpacity
                    className="w-full h-14 flex-row items-center justify-center rounded-2xl border border-border-color bg-background gap-3"
                    activeOpacity={0.75}
                  >
                    <Image
                      source={require("@/assets/images/google-logo.png")}
                      style={{ width: 18, height: 18 }}
                      contentFit="contain"
                    />
                    <Typography variant="medium" size={moderateScale(13)} color="#0B0B0B">
                      Continue with Google
                    </Typography>
                  </TouchableOpacity>

                  {/* Continue with Apple */}
                  <TouchableOpacity
                    className="w-full h-14 flex-row items-center justify-center rounded-2xl border border-border-color bg-background gap-3 mt-3"
                    activeOpacity={0.75}
                  >
                    <Image
                      source={require("@/assets/images/apple-logo.png")}
                      style={{ width: 18, height: 18 }}
                      contentFit="contain"
                    />
                    <Typography variant="medium" size={moderateScale(13)} color="#0B0B0B">
                      Continue with Apple
                    </Typography>
                  </TouchableOpacity>
                </>
              )}
            </View>

            <View className="flex-1" />

            {/* Bottom Section: Partner Registration */}
            <View className="w-full">
              {!showOtp && !needsProfile ? (
                null /* Register as Freelancer / Register as Vendor — commented out for demo build */
              ) : (
                <TouchableOpacity 
                  className="py-4 items-center"
                  onPress={() => {
                    setShowOtp(false);
                    setNeedsProfile(false);
                  }}
                >
                  <Typography variant="medium" size={14} className="underline text-text-secondary">
                    {needsProfile ? "Back to verification" : "Change email or phone number"}
                  </Typography>
                </TouchableOpacity>
              )}

            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </TouchableWithoutFeedback>
  );
};




const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F4F2",
  },
  backgroundImage: {
    display: "none",
  },
});

export default LoginScreen;