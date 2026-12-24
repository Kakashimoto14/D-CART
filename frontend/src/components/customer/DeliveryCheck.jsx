import { LocateFixed } from "lucide-react";
import { useState } from "react";
import { geofencingApi } from "../../api/geofencingApi.js";
import { getApiErrorMessage } from "../../utils/apiError.js";
import { currency } from "../../utils/format.js";

const getPosition = () =>
  new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("unsupported"));
      return;
    }
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: true,
      timeout: 15_000,
      maximumAge: 60_000
    });
  });

const locationErrors = {
  1: "Location access is off for this site. Allow it in your browser, or enter your address at checkout.",
  3: "Finding your location took too long. Please try again."
};

const describe = (quote) => {
  if (quote.isWithinRadius) {
    return {
      tone: "bg-tag text-ink",
      title: "Yes, we deliver to you",
      body: `You are ${quote.displayDistanceKm} km from the store. Standard delivery from here is ${currency(quote.deliveryFee)} before any small-order fee.`
    };
  }
  if (quote.decision === "UNCERTAIN") {
    return { tone: "bg-white text-ink", title: "We need a better reading", body: quote.reason };
  }
  return {
    tone: "bg-white text-ink",
    title: "You are outside our delivery area",
    body: `You are ${quote.displayDistanceKm} km from the store. We deliver around Rodriguez, Rizal for now.`
  };
};

export function DeliveryCheck() {
  const [isChecking, setIsChecking] = useState(false);
  const [result, setResult] = useState(null);

  const check = async () => {
    setIsChecking(true);
    setResult(null);

    let position;
    try {
      position = await getPosition();
    } catch (locationError) {
      setResult({
        tone: "bg-white text-ink",
        title: "We could not find you",
        body: locationErrors[locationError.code] || "Your browser did not share a location. You can enter your address at checkout."
      });
      setIsChecking(false);
      return;
    }

    try {
      const { latitude, longitude, accuracy } = position.coords;
      setResult(
        describe(
          await geofencingApi.validateLocation({
            latitude,
            longitude,
            accuracyMeters: accuracy,
            deliveryType: "STANDARD"
          })
        )
      );
    } catch (requestError) {
      setResult({
        tone: "bg-white text-ink",
        title: "The check did not go through",
        body: getApiErrorMessage(requestError, "Please try again in a moment.")
      });
    } finally {
      setIsChecking(false);
    }
  };

  return (
    <div>
      <h2 className="display text-4xl text-white sm:text-5xl">Do we reach your street?</h2>
      <p className="mt-4 max-w-md leading-7 text-slate-200">
        Decolores delivers around Rodriguez, Rizal. Check your spot now and see the fee before you fill a basket.
      </p>
      <button type="button" onClick={check} disabled={isChecking} className="btn-primary mt-6 gap-2">
        <LocateFixed className="h-5 w-5" />
        {isChecking ? "Checking..." : "Check my location"}
      </button>
      <div role="status">
        {result ? (
          <div className={`mt-6 max-w-md rounded-2xl p-5 ${result.tone}`}>
            <p className="text-lg font-bold">{result.title}</p>
            <p className="mt-1 leading-6">{result.body}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
