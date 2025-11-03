"use client";
import { useEffect, useState } from "react";
import PaymentHistory from "./PaymentHistory";
import useWindowDimensions from "./useWindowDimensions";
import { PaymentData } from "./shared";

const URL =
  "https://www.greatfrontend.com/api/projects/challenges/account/billing/history";

const BillingHistory = () => {
  const [paymentHistory, setPaymentHistory] = useState<PaymentData[]>([]);
  const { device } = useWindowDimensions();

  // TODO can be moved to a helper file
  const getHistory = async () => {
    try {
      const response = await fetch(URL);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }
      const result = await response.json();
      console.log("result", result);
      setPaymentHistory(result.data);
    } catch (error) {
      // TODO show a toast message
      console.error("error", error);
    }
  };

  useEffect(() => {
    getHistory();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Payment History</h1>
      <p>
        Please reach out to our friendly team via team@codepulse.com if you have
        questions.
      </p>
      <div>
        <PaymentHistory paymentHistory={paymentHistory} device={device} />
      </div>
    </div>
  );
};

export default BillingHistory;
