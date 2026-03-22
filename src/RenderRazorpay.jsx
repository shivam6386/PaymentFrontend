import { useEffect } from "react";

const loadRazorpayScript = (src) => {
  return new Promise((res, rej) => {
    const script = document.createElement("script");
    script.src = src;

    script.onload = () => {
      console.log("Razorpay script loaded");
      res(true);
    };

    script.onerror = () => {
      console.log("Error loading Razorpay script");
      res(false);
    };

    document.body.appendChild(script);
  });
};

export const RenderRazorpay = ({
  keyId,
  currency,
  amount,
  orderId,
}) => {

  const display = async (options) => {
    const scriptLoaded = await loadRazorpayScript(
      "https://checkout.razorpay.com/v1/checkout.js"
    );

    if (!scriptLoaded) {
      console.log("Script failed to load");
      return;
    }

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  const handlePayment = async () => {
   
  };

  useEffect(() => {
    display({
      key: keyId,
      amount,
      currency,
      name: "Shivam Tripathi", // name of the company
      description: "Test Transaction",
      order_id: orderId,
    
    });
  }, [orderId]);

  return null;
};