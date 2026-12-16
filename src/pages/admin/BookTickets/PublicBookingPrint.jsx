import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { useBookingsStore } from "../../../store/masters/bookingsStore";
import TransactionProcessingLoader from "../../../components/bookings_management/TransactionProcessingLoader";
import TestZooTicketPrint from "./TestZooTicketPrint";

export default function PublicBookingPrint() {
  const { id: routeId } = useParams();
  const [searchParams] = useSearchParams();
  const id = String(routeId || searchParams.get("id") || "").trim();
  const { fetchPublicBookingDetailsByBookingId } = useBookingsStore();

  const [bookingDetailsResponse, setBookingDetailsResponse] = useState(null);
  const [bookingDetails, setBookingDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let isMounted = true;

    const loadBookingDetails = async () => {
      if (!id || !String(id).trim()) {
        if (isMounted) {
          setErrorMessage("Invalid booking ID.");
          setIsLoading(false);
        }
        return;
      }

      setIsLoading(true);
      setErrorMessage("");

      const result = await fetchPublicBookingDetailsByBookingId(id);

      if (!isMounted) return;

      if (result?.success && result?.data?.status === 200) {
        const apiBody = result.data?.data;
        const payload = apiBody?.data ?? apiBody ?? null;
        if (payload && (payload.id || payload.parkName || payload.binaryQRCode)) {
          setBookingDetailsResponse(payload);
          setBookingDetails(payload.bookingDetails || []);
        } else {
          setErrorMessage(apiBody?.message || "Booking details not found.");
        }
      } else {
        const status = result?.error?.response?.status;
        const apiMessage =
          result?.error?.response?.data?.message ||
          result?.error?.response?.data?.Message;
        if (status === 404 || status === 400) {
          setErrorMessage(
            apiMessage || "Invalid booking ID or ticket not found."
          );
        } else {
          setErrorMessage(
            apiMessage ||
              "Unable to load booking details. Please try again later."
          );
        }
      }

      setIsLoading(false);
    };

    loadBookingDetails();

    return () => {
      isMounted = false;
    };
  }, [id, fetchPublicBookingDetailsByBookingId]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <TransactionProcessingLoader />
      </div>
    );
  }

  if (errorMessage || !bookingDetailsResponse) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white border border-gray-200 rounded-lg shadow-sm p-6 text-center">
          <h1 className="text-lg font-bold text-gray-800 mb-2">
            Unable to Load Ticket
          </h1>
          <p className="text-sm text-gray-600">
            {errorMessage || "Booking details could not be found."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-6 px-4">
      <div className="flex justify-center">
        <TestZooTicketPrint
          bookingDetailsResponse={bookingDetailsResponse}
          bookingDetails={bookingDetails}
        />
      </div>
    </div>
  );
}
