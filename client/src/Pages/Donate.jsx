import { useState } from "react";

export function Donate() {
  const [amount, setAmount] = useState(100);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  function submit(e) {
    e.preventDefault();
    // Placeholder - integrate Paystack / Stripe / PayPal here
    alert(
      `Thank you ${
        name || "supporter"
      } — donation of ${amount} submitted. (Integrate payment gateway)`
    );
  }

  return (
    <section className="py-8 max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold mb-4">Donate</h2>
      <p className="text-gray-700">
        Your support provides daily meals to children in need. Select an amount
        and proceed to donate securely.
      </p>

      <form onSubmit={submit} className="mt-6 bg-white p-6 rounded-lg shadow">
        <label className="block">
          <span className="text-sm font-medium">Name</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-200 shadow-sm p-2"
            placeholder="Your full name"
          />
        </label>

        <label className="block mt-4">
          <span className="text-sm font-medium">Email</span>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-200 shadow-sm p-2"
            placeholder="you@example.com"
          />
        </label>

        <label className="block mt-4">
          <span className="text-sm font-medium">Amount (NGN)</span>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="mt-1 block w-full rounded-md border-gray-200 shadow-sm p-2"
          />
        </label>

        <div className="mt-6 flex items-center justify-between">
          <small className="text-gray-500">
            Secure payment powered by your chosen gateway
          </small>
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded-md font-semibold"
          >
            Donate Now
          </button>
        </div>

        <p className="text-xs text-gray-400 mt-3">
          Note: This form is a placeholder. I can help integrate
          Paystack/Flutterwave/Stripe when you are ready.
        </p>
      </form>
    </section>
  );
}
