import CheckOtpForm from "@/components/templates/CheckOtpForm";
import SendOtpForm from "@/components/templates/SendOtpForm";
import { useState } from "react";
import { useLocation } from "react-router-dom";

function AuthPage() {
  const [step, setStep] = useState(1);
  const [mobile, setMobile] = useState("");
  const [code, setCode] = useState("");
  const location = useLocation();

  return (
    <div>
      {step === 1 && (
        <SendOtpForm setStep={setStep} mobile={mobile} setMobile={setMobile} />
      )}
      {step === 2 && (
        <CheckOtpForm
          code={code}
          setCode={setCode}
          mobile={mobile}
          setStep={setStep}
          location={location}
        />
      )}
    </div>
  );
}

export default AuthPage;
