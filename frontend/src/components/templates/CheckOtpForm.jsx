import { checkOTP } from "@/services/auth";
import { getProfile } from "@/services/user";
import { setCookie } from "@/utils/cookie";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

import styles from "./CheckOtpForm.module.css";
import toast from "react-hot-toast";

function CheckOtpForm({ code, setCode, mobile, setStep, location }) {
  const navigate = useNavigate();

  const { refetch } = useQuery({
    queryKey: ["user"],
    queryFn: getProfile,
    enabled: false,
  });

  const submitHandler = async (e) => {
    e.preventDefault();
    if (code.length !== 5) return;
    const { response, error } = await checkOTP(mobile, code);
    if (error) return toast.error(error.response.data.message);
    if (response) setCookie(response);
    if (location.state?.from) {
      navigate(location.state.from);
    } else {
      navigate("/dashboard");
    }
    refetch();
  };
  return (
    <form onSubmit={submitHandler} className={styles.form}>
      <p>تایید کد تایید</p>
      <span>
        کد تایید به شماره {mobile} ارسال شد. لطفا کد تایید را وارد کنید.
      </span>
      <label htmlFor="input">کد تایید را وارد کنید</label>
      <input type="text" id="input" onChange={(e) => setCode(e.target.value)} />
      <button type="submit">ارسال کد تایید</button>
      <button onClick={() => setStep(1)} className={styles.backButton}>
        تغییر شماره موبایل
      </button>
    </form>
  );
}

export default CheckOtpForm;
