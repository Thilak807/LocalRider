
import { getItem, setItem } from "@/utils/storage";
import { useEffect, useState } from "react";
import api from "@/services/api";
import Toast from "react-native-toast-message";
import { ToastAndroid } from "react-native";

type Prefix = "riders" | "users";

export default function useOtpVerification(prefix: Prefix = "riders") {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const [phoneNumber, setPhoneNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [statusPassed, setStatusPassed] = useState<"verified" | "pending" | "rejected" | "not_registered" | null>(null)

  const [isChekingStatus, setIsCheckingStatus] = useState(false);
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);

  const [otpCooldown, setOtpCooldown] = useState(0);
  const [otpSendCount, setOtpSendCount] = useState(0);
  const MAX_OTP_REQUESTS = 5;

  const [otpFeedback, setOtpFeedback] = useState<{
    type: "success" | "error" | "info";
    message: string;
  } | null>(null);

  // ---------------------------
  // COOL DOWN TIMER
  // ---------------------------
  useEffect(() => {
    if (otpCooldown <= 0) return;

    const interval = setInterval(() => {
      setOtpCooldown((v) => Math.max(0, v - 1));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const loadAuthState = async () => {
      const token = await getItem("token");
      const rider = await getItem("rider");

      if (token && rider) {
        setIsAuthenticated(true);
        try {
          setPhoneNumber(JSON.parse(rider).phoneNumber); // optional
        } catch (e) {
          // ignore parse errors
        }
      }
    };
    loadAuthState();
  }, []);
  // ---------------------------
  // SEND OTP
  // ---------------------------
  //

  const handleSendOtp = async () => {
    if (!phoneNumber || phoneNumber.length !== 10) {
      setOtpFeedback({
        type: "error",
        message: "Enter a valid 10-digit phone number.",
      });
      return;
    }

    if (otpSendCount >= MAX_OTP_REQUESTS) {
      setOtpFeedback({
        type: "error",
        message: "You have reached the OTP request limit.",
      });
      return;
    }

    if (otpCooldown > 0) {
      setOtpFeedback({
        type: "info",
        message: `Please wait ${otpCooldown}s before requesting again.`,
      });
      return;
    }

    setIsSendingOtp(true);
    setOtpFeedback(null);
    console.log("[OTP] Sending OTP", { phoneNumber, endpoint: `/${prefix}/send-otp` });
    try {
      // lightweight debug toast for visibility on web
      Toast.show({ type: "info", text1: "Sending OTP...", text2: phoneNumber, position: "bottom", visibilityTime: 2000 });
    } catch {}

    try {
      console.log(phoneNumber)
      const res = await api.post(`/${prefix}/send-otp`, { phoneNumber });

      console.log("[OTP] send-otp response", res?.status, res?.data);
      try {
        Toast.show({ type: res?.data?.success ? "success" : "error", text1: res?.data?.message || (res?.data?.success ? "OTP sent" : "Send failed"), position: "bottom", visibilityTime: 3000 });
      } catch {}

      if (res.data?.success) {
        console.log(res.data)
        ToastAndroid.show(`OTP: ${res.data.devOtp}`, ToastAndroid.LONG)
        Toast.show({
          type: "success",
          text1: "Development build otp ...",
          text2: res.data.devOtp,
          position: "top",
          visibilityTime: 6000
        })

        setOtpSent(true);
        setOtpSendCount((v) => v + 1);
        setOtpCooldown(45);
        setOtpFeedback({ type: "success", message: "OTP sent successfully." });
      } else {
        setOtpFeedback({
          type: "error",
          message: res.data?.message || "Could not send OTP.",
        });
      }
    } catch (err: any) {
      console.log("didnt workl ", err)
      setOtpFeedback({
        type: "error",
        message: err?.response?.data?.message || "Failed to send OTP.",
      });
    } finally {
      setIsSendingOtp(false);
    }
  };

  const handleCheckAndSendOtp = async () => {
    if (!phoneNumber || phoneNumber.length !== 10) {
      setOtpFeedback({
        type: "error",
        message: "Enter a valid 10-digit phone number.",
      });
      return;
    }

    if (otpSendCount >= MAX_OTP_REQUESTS) {
      setOtpFeedback({
        type: "error",
        message: "You have reached the OTP request limit.",
      });
      return;
    }

    if (otpCooldown > 0) {
      setOtpFeedback({
        type: "info",
        message: `Please wait ${otpCooldown}s before requesting again.`,
      });
      return;
    }

    // Check status of rider
    try {
    // For rider flows we check driver status before sending OTP.
    if (prefix === "riders") {
      setIsCheckingStatus(true);
      try {
        const res = await api.post(`/${prefix}/check-status`, { phoneNumber });

        if (res.data?.success) {
          if (res.data.status === "not_registered") {
            setStatusPassed("not_registered");
            setOtpFeedback({ type: "error", message: res.data.message });
          } else {
            setStatusPassed(
              res.data.status === "rejected"
                ? "rejected"
                : res.data.status === "pending"
                ? "pending"
                : "verified"
            );
            setOtpFeedback({ type: "info", message: res.data.message });
            setIsCheckingStatus(false);
            handleSendOtp();
          }
        } else {
          setOtpFeedback({
            type: "error",
            message: res.data?.message || "You are not registered ...",
          });
        }
      } catch (err: any) {
        setOtpFeedback({
          type: "error",
          message:
            err?.response?.data?.message ||
            "Failed to check status, try after some time.",
        });
      } finally {
        setIsCheckingStatus(false);
      }
    } else {
      // User flow: directly send OTP
      await handleSendOtp();
    }
    } catch (err: any) {
      setOtpFeedback({
        type: "error",
        message: err?.response?.data?.message || "Failed to check status, try after some time.",
      });
    } finally {
      setIsCheckingStatus(false);
    }

  };

  // ---------------------------
  // VERIFY OTP
  // ---------------------------
  //
  type Context = "application" | null | undefined
  const handleVerifyOtp = async (context?: Context) => {

    if (!otp || otp.length !== 6) {
      setOtpFeedback({
        type: "error",
        message: "Enter a valid 6-digit OTP.",
      });
      return;
    }

    setIsVerifyingOtp(true);

    try {
      const payload: Record<string, any> = {
        phoneNumber,
        otp,
      };

      if (context === "application") {
        payload.context = "application";
      }

      const res = await api.post(`/${prefix}/verify-otp`, payload)

      if (res.data?.success) {
        setIsAuthenticated(true);
        setOtp("");
        setOtpSent(false);
        setOtpFeedback({
          type: "success",
          message: "Phone verified successfully.",
        });


        // Persist token/access token and refresh token (support both naming conventions)
        const accessToken = res.data?.token || res.data?.access;
        const refreshToken = res.data?.refreshToken || res.data?.refresh;

        if (accessToken) {
          await setItem("token", accessToken);
        }
        if (refreshToken) {
          await setItem("refreshToken", refreshToken);
        }
        await setItem("phoneVerified", "true"); // optional flag
      } else {
        setOtpFeedback({
          type: "error",
          message: res.data?.message || "Invalid OTP.",
        });
      }
    } catch (err: any) {
      console.log(err)
      setOtpFeedback({
        type: "error",
        message: err?.response?.data?.message || "OTP verification failed.",
      });
    } finally {
      setIsVerifyingOtp(false);
    }
  };

  return {
    isAuthenticated,
    phoneNumber,
    otp,
    otpSent,
    otpFeedback,
    isSendingOtp,
    isVerifyingOtp,
    otpCooldown,
    otpSendCount,
    MAX_OTP_REQUESTS,
    setPhoneNumber,
    setOtp,
    handleSendOtp,
    handleCheckAndSendOtp,
    handleVerifyOtp,
    isChekingStatus,
    statusPassed,
  };
}

