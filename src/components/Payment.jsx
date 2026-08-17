import React, { useState } from "react";
import axios from "axios";

const Payment = () => {
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    try {
      setLoading(true);

      // Backend se order create karna
      const { data } = await axios.post(
        "http://localhost:5000/api/payment/create-order",
        {
          amount: 500,
        }
      );

      // Razorpay Checkout
      const options = {
        key: "rzp_test_TOp4EgJ6nkB3UB",
        amount: data.amount,
        currency: data.currency,
        name: "My Website",
        description: "Premium Plan",
        order_id: data.id,

        handler: async (response) => {
          console.log("Payment Response:", response);

          try {
            // Backend par payment verify karna
            const verifyResponse = await axios.post(
              "http://localhost:5000/verify-payment",
              {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }
            );

            if (verifyResponse.data.success) {
              alert("Payment Successful 🎉");
            }
          } catch (error) {
            console.log(error);
            alert("Payment verification failed ❌");
          }
        },

        prefill: {
          name: "Customer",
          email: "customer@gmail.com",
          contact: "9999999999",
        },

        theme: {
          color: "#4f46e5",
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", (response) => {
        console.log("Payment Failed:", response.error);
        alert("Payment Failed ❌");
      });

      razorpay.open();
    } catch (error) {
      console.log("Order Error:", error);
      alert("Unable to create order!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden">

        {/* Header */}
        <div className="bg-indigo-600 px-6 py-7 text-white">
          <p className="text-sm text-indigo-200">
            Secure Checkout
          </p>

          <h1 className="text-2xl font-bold mt-1">
            Complete Your Payment
          </h1>
        </div>

        {/* Content */}
        <div className="p-6">

          {/* Product */}
          <div className="border border-gray-200 rounded-xl p-4">

            <div className="flex justify-between items-center">

              <div>
                <h2 className="font-semibold text-gray-800">
                  Premium Plan
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  30 Days Premium Access
                </p>
              </div>

              <span className="text-xl font-bold text-gray-800">
                ₹500
              </span>

            </div>
          </div>

          {/* Customer Details */}
          <div className="mt-6 space-y-4">

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Name
              </label>

              <input
                type="text"
                placeholder="Enter your name"
                className="w-full px-4 py-3 border border-gray-300
                rounded-lg outline-none focus:ring-2
                focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-3 border border-gray-300
                rounded-lg outline-none focus:ring-2
                focus:ring-indigo-500"
              />
            </div>

          </div>

          {/* Total */}
          <div className="border-t border-gray-200 mt-6 pt-5">

            <div className="flex justify-between items-center">
              <span className="text-gray-600">
                Total Amount
              </span>

              <span className="text-2xl font-bold">
                ₹500
              </span>
            </div>

          </div>

          {/* Button */}
          <button
            onClick={handlePayment}
            disabled={loading}
            className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700
            disabled:bg-gray-400 text-white font-semibold
            py-3.5 rounded-xl transition duration-200
            shadow-lg shadow-indigo-200"
          >
            {loading ? "Processing..." : "Pay ₹500"}
          </button>

          <p className="text-center text-xs text-gray-500 mt-4">
            🔒 Secure payment powered by Razorpay
          </p>

        </div>
      </div>
    </div>
  );
};

export default Payment;