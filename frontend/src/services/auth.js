import api from "@/config/api";

const sendOTP = async (mobile) => {
  try {
    const response = await api.post("/auth/send-otp", { mobile });
    return { response: response.data };
  } catch (error) {
    return { error };
  }
};

const checkOTP = async (mobile, code) => {
  try {
    const response = await api.post("/auth/check-otp", { mobile, code });
    return { response: response.data };
  } catch (error) {
    return { error };
  }
};

export { sendOTP, checkOTP };
