import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

function PaymentDueScreen() {
  return (
    <main className="payment-lock">
      <style>{`
        * { box-sizing: border-box; }
        html, body, #root { width: 100%; min-height: 100%; margin: 0; }
        body { background: #a90000; }
        .payment-lock {
          min-height: 100vh;
          min-height: 100dvh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          padding: 24px;
          background: #a90000;
          color: #fff;
          font-family: Arial, Helvetica, sans-serif;
          text-align: center;
        }
        .payment-lock__content { width: min(100%, 900px); }
        .payment-lock__title {
          margin: 0;
          font-size: clamp(3rem, 11vw, 8rem);
          line-height: .98;
          font-weight: 900;
          letter-spacing: .035em;
          text-transform: uppercase;
          animation: payment-pulse 1.5s ease-in-out infinite;
          text-shadow: 0 5px 24px rgba(0,0,0,.28);
        }
        .payment-lock__notice {
          margin: 28px 0 0;
          font-size: clamp(.95rem, 2.2vw, 1.3rem);
          line-height: 1.6;
          font-weight: 700;
          letter-spacing: .12em;
          text-transform: uppercase;
        }
        .payment-lock__detail {
          max-width: 650px;
          margin: 14px auto 0;
          color: rgba(255,255,255,.88);
          font-size: clamp(.9rem, 1.8vw, 1.05rem);
          line-height: 1.6;
        }
        @keyframes payment-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: .62; transform: scale(1.025); }
        }
        @media (prefers-reduced-motion: reduce) {
          .payment-lock__title { animation: none; }
        }
      `}</style>
      <section className="payment-lock__content" aria-labelledby="payment-due-title">
        <h1 id="payment-due-title" className="payment-lock__title">PAYMENT DUE</h1>
        <p className="payment-lock__notice">Website access temporarily restricted</p>
        <p className="payment-lock__detail">
          This platform is temporarily unavailable pending settlement of the outstanding development payment.
          Access will be restored once the payment matter has been resolved.
        </p>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <PaymentDueScreen />
  </StrictMode>,
);
