import { Fragment, useEffect, useState } from "react";
import AdminLayout from "../../../layouts/AdminLayout";
import { useBookingsStore } from "../../../store/masters/bookingsStore";
import { NavLink, useLocation, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { handleApiError } from "../../../utils/apiErrorHandler";
import QRCodeDisplay from "./QrCodeDisplay";
import { formatToCurrency, toTitleCase } from "../../../utils/TypographyHelper";
import { PaymentQR } from "./PaymentQR";
import Logo from "../../../images/MeeTicketLogo.svg";
import TransactionProcessingLoader from "../../../components/bookings_management/TransactionProcessingLoader";
import useAuthStore from "../../../store/authStore";
import { clearTestZooParkBookingDraft } from "../../../components/bookings_management/testZooParkBookingDraft";
import { useQuantitiesStore } from "../../../store/quantitiesStore";
import { TEST_ZOO_PARK_ID } from "../../../constants/appConfig";
import TestZooTicketPrint, {
  formatBookingDateTime,
  printTestZooTicket,
} from "./TestZooTicketPrint";

export default function BookingDetails() {
  const { id } = useParams();
  const location = useLocation();
  const fromBookingFlow = Boolean(location.state?.fromBookingFlow);
  const [bookingDetails, setBookingDetails] = useState(null);
  const [bookingDetailsResponse, setBookingDetailsResponse] = useState(null);
  const [isSmsModalOpen, setIsSmsModalOpen] = useState(false);
  const [smsMobileNumber, setSmsMobileNumber] = useState("");
  const {
    fetchCurrentBookingDetailsByBookingId,
    fetchPublicBookingDetailsByBookingId,
    publicBookingDetailsData,
    isFetchCurrentBookingDetailsLoading,
    sendBookingSms,
    isSendBookingSmsLoading,
    setIsFirstStepTransaction,
    isCompletedZooCounterBookings,
    isCompleteBookings,
    setCheckPosTsxStatusData,
    PosPaymentTransactionNAvigate,
    PaymentTransactionNAvigate,
    PosIndividualNAvigate,
    setPaymentStatus,
    setPosIndividualNAvigate,
    setPosPaymentTransactionNAvigate,
    setisCompletedZooCounterBookings,
    setPaymentTransactionNAvigate,
    setisCompleteBookings,
    setIsBookingFormVisible,
  } = useBookingsStore();
  const { setQuantities } = useQuantitiesStore();

  const { roleDetails, decodedTokenData } = useAuthStore();
  const role = roleDetails?.name;

  // After a fresh booking, ignore leftover report-nav flags so Back returns
  // to Book Tickets instead of Individual Booking Details.
  useEffect(() => {
    if (!fromBookingFlow) return;
    setPosIndividualNAvigate(false);
    setPosPaymentTransactionNAvigate(false);
    setisCompletedZooCounterBookings(false);
    setPaymentTransactionNAvigate(false);
    setisCompleteBookings(false);
  }, [fromBookingFlow]);

  useEffect(() => {
    fetchQRsForBooking(id);
  }, []);

  const fetchQRsForBooking = async (bookingId) => {
    try {
      const [result, publicResult] = await Promise.all([
        fetchCurrentBookingDetailsByBookingId(bookingId),
        fetchPublicBookingDetailsByBookingId(bookingId),
      ]);
      if (result && result.data && result.data.status === 200) {
        setBookingDetails(result.data.data.data.bookingDetails);
        setBookingDetailsResponse(result.data.data.data);
      } else if (
        publicResult?.success &&
        publicResult?.data?.status === 200 &&
        publicResult?.data?.data?.data
      ) {
        const publicData = publicResult.data.data.data;
        setBookingDetails(publicData.bookingDetails || []);
        setBookingDetailsResponse(publicData);
      } else {
        toast.error("Unexpected response from the server.");
      }
    } catch (xhr) {
      handleApiError(xhr);
    }
  };

  // Prefer booking response Park ID; fall back to token ParkId (not booking/service/facility IDs)
  const parkId =
    bookingDetailsResponse?.parkId ||
    bookingDetailsResponse?.ParkId ||
    decodedTokenData?.data?.ParkId ||
    "";

  const useNewTicketPrint = parkId === TEST_ZOO_PARK_ID;

  const mobileNumber =
    publicBookingDetailsData?.mobileNumber ||
    publicBookingDetailsData?.MobileNumber ||
    bookingDetailsResponse?.mobileNumber ||
    bookingDetailsResponse?.MobileNumber ||
    "";

  const handleOpenSmsModal = () => {
    const prefilled =
      mobileNumber && mobileNumber !== "N/A" ? String(mobileNumber).trim() : "";
    setSmsMobileNumber(prefilled);
    setIsSmsModalOpen(true);
  };

  const handleSendSmsSubmit = async (e) => {
    e.preventDefault();
    const cleanedMobile = String(smsMobileNumber || "").replace(/\D/g, "");
    if (!/^\d{10}$/.test(cleanedMobile)) {
      toast.error("Please enter a valid 10-digit mobile number.");
      return;
    }

    const smsSourceData = publicBookingDetailsData || bookingDetailsResponse;
    const smsPayload = {
      referenceNo: String(smsSourceData?.referenceId || smsSourceData?.id || "").trim(),
      mobileNumber: cleanedMobile,
      // url: `https://meeticket.telangana.gov.in/NZPTicketDetails/?id=${id}`,
      url: `${window.location.origin}/NZPTicketDetails/?id=${id}`,
      // userID: smsSourceData?.userId || "",
    };

    const result = await sendBookingSms(smsPayload);

    if (result?.success) {
      setIsSmsModalOpen(false);
      Swal.fire({
        title: "SMS sent successfully",
        text: `The ticket link has been sent to ${cleanedMobile}.`,
        icon: "success",
        confirmButtonText: "OK",
        customClass: {
          confirmButton: "swal-custom-btn",
        },
      });
    } else {
      handleApiError(result?.error);
    }
  };

  // Existing (legacy) consolidated layout data
  const consolidatedData = [];
  bookingDetails?.forEach((item) => {
    const existingEntry = consolidatedData.find(
      (entry) =>
        entry.facilityId === item.facilityId &&
        entry.serviceId === item.serviceId
    );

    if (existingEntry) {
      existingEntry.details.push({
        serviceVariantId: item.serviceVariantId,
        serviceVariantName: item.serviceVariantName,
        amount: item.amount,
        quantity: item.quantity,
      });
    } else {
      consolidatedData.push({
        facilityId: item.facilityId,
        serviceId: item.serviceId,
        facilityName: item.facilityName,
        serviceName: item.serviceName,
        details: [
          {
            serviceVariantId: item.serviceVariantId,
            serviceVariantName: item.serviceVariantName,
            amount: item.amount,
            quantity: item.quantity,
            totalAmount: item.totalAmount,
          },
        ],
      });
    }
  });

  const grandTotal = consolidatedData?.reduce((sum, item) => {
    return (
      sum +
      item.details?.reduce(
        (detailSum, detail) =>
          detailSum +
          (detail.totalAmount || detail.amount * detail.quantity || 0),
        0
      )
    );
  }, 0);

  const handlePrint = () => {
    if (useNewTicketPrint) {
      printTestZooTicket();
      return;
    }

    const printContents = document.querySelectorAll(".printable-card");
    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      toast.error("Please allow pop-ups to print the ticket.");
      return;
    }

    let content = "";
    printContents.forEach((card) => {
      content += card.outerHTML;
    });

    const legacyPrintStyles = `
    <style>
      @page {
        size: 80mm auto;
        margin: 0mm auto;
      }
      body {
        font-family: "Verdana";
        margin: 0;
        padding: 0;
        width: 220mm;
      }
      .printable-card {
        width: 100%;
        padding: 3mm;
        margin-bottom: 3mm;
        page-break-inside: avoid;
        margin: 0 auto;
      }
      .printable-card ul {
        list-style-type: none;
        padding: 0;
        margin: 0;
      }
      .printable-card li {
        margin-bottom: 5px;
      }
      .printable-card hr {
        border: none;
        border-top: 1px solid #ccc;
        margin: 5px 0;
      }
    </style>
  `;

    printWindow.document.open();
    printWindow.document.write(`
    <html>
      <head>
        <title>Ticket</title>
        ${legacyPrintStyles}
      </head>
      <body>
        ${content}
      </body>
    </html>
  `);
    printWindow.document.close();

    const triggerPrint = () => {
      printWindow.focus();
      printWindow.print();
    };
    const images = printWindow.document.images;
    if (!images.length) {
      triggerPrint();
      return;
    }
    let loaded = 0;
    const done = () => {
      loaded += 1;
      if (loaded >= images.length) triggerPrint();
    };
    Array.from(images).forEach((img) => {
      if (img.complete) done();
      else {
        img.onload = done;
        img.onerror = done;
      }
    });
  };

  // Clean Book Tickets page (no Individual Booking Details title / Back).
  const bookTicketsPath = "/book-tickets";
  const reportOrBookTicketsPath =
    role === "ROLE_ZOOPARKADMIN" ? "/book-tickets" : "/entity-bookings";

  const backLink = fromBookingFlow
    ? bookTicketsPath
    : PosIndividualNAvigate
      ? "/pos-individual-booking-reports"
      : PosPaymentTransactionNAvigate
        ? "/pos-payment-transactions-reports"
        : isCompletedZooCounterBookings
          ? "/pos-consolidated-booking-reports"
          : PaymentTransactionNAvigate
            ? "/payment-transaction-report"
            : isCompleteBookings
              ? "/completed-bookings"
              : reportOrBookTicketsPath;

  return (
    <AdminLayout>
      {isFetchCurrentBookingDetailsLoading ? (
        <TransactionProcessingLoader />
      ) : (
        <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-9xl mx-auto">
          <div className="sm:flex sm:justify-between sm:items-center mb-8">
            <div className="mb-4 sm:mb-0">
              <h1 className="text-2xl md:text-3xl text-gray-600 dark:text-gray-100 font-bold">
                Bookings
              </h1>
            </div>
            <div className="grid grid-flow-col sm:auto-cols-max justify-start sm:justify-end items-center gap-2">
              {useNewTicketPrint && (
                <button
                  type="button"
                  onClick={handleOpenSmsModal}
                  className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition"
                >
                  Send SMS
                </button>
              )}
              <PaymentQR />
              <NavLink
                end
                to={backLink}
                onClick={() => {
                  setIsFirstStepTransaction(false);
                  setPaymentStatus({});
                  setCheckPosTsxStatusData([]);
                  sessionStorage.removeItem("bookingPayload");
                  if (fromBookingFlow || backLink === bookTicketsPath) {
                    setPosIndividualNAvigate(false);
                    setPosPaymentTransactionNAvigate(false);
                    setisCompletedZooCounterBookings(false);
                    setPaymentTransactionNAvigate(false);
                    setisCompleteBookings(false);
                    setIsBookingFormVisible(false);
                    setQuantities({});
                    clearTestZooParkBookingDraft();
                  }
                }}
                className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition"
              >
                Back
              </NavLink>
            </div>
          </div>

          <div className="flex justify-center gap-4">
            <div className="flex justify-center mb-6">
              <button
                onClick={() => handlePrint()}
                className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition"
              >
                Print QR Code Cards
              </button>
            </div>
          </div>

          <div className="flex justify-center">
            {useNewTicketPrint ? (
              /* ========== NEW print layout: TEST_ZOO_PARK_ID only ========== */
              <TestZooTicketPrint
                bookingDetailsResponse={bookingDetailsResponse}
                bookingDetails={bookingDetails}
                fallbackParkName={decodedTokenData?.data?.ParkName || ""}
              />
            ) : (
              /* ========== EXISTING print layout (all other parks) ========== */
              <div
                aria-label="card"
                className="p-2 rounded-2xl bg-white/30 backdrop-blur-sm w-[400px] printable-card"
                style={{ width: 700 }}
              >
                <div style={{ textAlign: "center" }}>
                  <img
                    src={Logo}
                    width={100}
                    height={100}
                    style={{ margin: "0 auto" }}
                    alt="Mee Ticket"
                  />
                </div>
                <h2
                  style={{
                    fontSize: 30,
                    color: "green",
                    textAlign: "center",
                    fontWeight: "600",
                    marginBottom: 12,
                    textTransform: "uppercase",
                  }}
                >
                  Ticket
                </h2>
                <div
                  aria-label="header"
                  className="flex items-center rounded-2xl border"
                  style={{ width: 400, margin: "0 auto" }}
                >
                  <div
                    className="backdrop-blur-sm"
                    style={{
                      backgroundColor: "rgba(255, 255, 255, 0.5)",
                    }}
                  >
                    <QRCodeDisplay
                      binaryQRCode={bookingDetailsResponse?.binaryQRCode}
                    />
                  </div>
                </div>

                <div
                  aria-label="content"
                  style={{ padding: 20 }}
                  className="mt-2 grid gap-1 rounded-md overflow-hidden"
                >
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <div style={{ fontSize: 20 }}>
                      <span
                        style={{
                          color: "#4b5563",
                          paddingLeft: 10,
                          paddingTop: 15,
                          fontWeight: 700,
                        }}
                      >
                        Booking Date
                      </span>{" "}
                      <span
                        style={{
                          color: "#000",
                          paddingLeft: 10,
                          paddingTop: 15,
                          fontWeight: 800,
                        }}
                      >
                        :{" "}
                        {formatBookingDateTime(
                          bookingDetailsResponse?.bookingDate
                        )}
                      </span>
                    </div>
                    <div style={{ fontSize: 20, whiteSpace: "nowrap" }}>
                      <span
                        style={{
                          color: "#4b5563",
                          paddingLeft: 10,
                          paddingTop: 15,
                          fontWeight: 700,
                        }}
                      >
                        Booking ID
                      </span>{" "}
                      <span
                        style={{
                          color: "#000",
                          paddingLeft: 10,
                          paddingTop: 15,
                          fontWeight: 700,
                          whiteSpace: "nowrap",
                        }}
                      >
                        :{" "}
                        {bookingDetailsResponse?.referenceId ||
                          bookingDetailsResponse?.id ||
                          "N/A"}
                      </span>
                    </div>
                  </div>
                  <table
                    width={"100%"}
                    style={{
                      borderSpacing: 10,
                      fontSize: 23,
                      marginBottom: 20,
                    }}
                  >
                    <tbody>
                      {Array.isArray(consolidatedData) &&
                        consolidatedData.map((item) => (
                          <Fragment
                            key={`${item.facilityId}-${item.serviceId}`}
                          >
                            <tr>
                              <td
                                style={{
                                  color: "#4b5563",
                                  paddingLeft: 10,
                                  paddingTop: 15,
                                  fontWeight: 700,
                                }}
                              >
                                Facility
                              </td>
                              <td style={{ color: "black", paddingTop: 15 }}>
                                : {toTitleCase(item.facilityName) || "N/A"}
                              </td>
                            </tr>
                            <tr>
                              <td
                                style={{
                                  color: "#4b5563",
                                  paddingLeft: 10,
                                  fontWeight: 700,
                                }}
                              >
                                SubFacility
                              </td>
                              <td style={{ color: "black" }}>
                                : {toTitleCase(item.serviceName) || "N/A"}
                              </td>
                            </tr>
                            {item.details.map((detail, index) => (
                              <Fragment
                                key={`${item.serviceId}-detail-${index}`}
                              >
                                <tr>
                                  <td
                                    style={{
                                      color: "#4b5563",
                                      paddingLeft: 10,
                                      fontWeight: 700,
                                    }}
                                  >
                                    Ticket Type
                                  </td>
                                  <td style={{ color: "black" }}>
                                    :{" "}
                                    {toTitleCase(detail?.serviceVariantName) ||
                                      "N/A"}
                                  </td>
                                </tr>
                                <tr>
                                  <td
                                    style={{
                                      color: "#4b5563",
                                      paddingLeft: 10,
                                      fontWeight: 700,
                                    }}
                                  >
                                    Qty
                                  </td>
                                  <td style={{ color: "black" }}>
                                    : {detail?.quantity || "N/A"}
                                  </td>
                                </tr>
                                <tr>
                                  <td
                                    style={{
                                      color: "black",
                                      padding: 5,
                                      fontSize: 20,
                                      fontWeight: "bold",
                                    }}
                                  >
                                    Total
                                  </td>
                                  <td
                                    style={{
                                      color: "black",
                                      padding: 5,
                                      fontSize: 20,
                                      fontWeight: "bold",
                                    }}
                                  >
                                    :{" "}
                                    {formatToCurrency(
                                      detail?.amount * detail?.quantity
                                    ) || "N/A"}
                                  </td>
                                </tr>
                              </Fragment>
                            ))}
                          </Fragment>
                        ))}
                      <tr
                        style={{
                          border: "0px solid black",
                          background: "#D3D3D3",
                        }}
                      >
                        <td
                          style={{
                            color: "black",
                            padding: 5,
                            fontSize: 22,
                            fontWeight: "bold",
                          }}
                        >
                          Grand Total
                        </td>
                        <td
                          style={{
                            color: "black",
                            padding: 5,
                            fontSize: 20,
                            fontWeight: "bold",
                          }}
                        >
                          : {formatToCurrency(grandTotal) || "N/A"}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {isSmsModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="send-sms-modal-title"
        >
          <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
            <h2
              id="send-sms-modal-title"
              className="text-lg font-bold text-gray-800 mb-2"
            >
              Send Booking Ticket via SMS
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              Confirm the recipient&apos;s mobile number to send the public
              ticket link.
            </p>
            <form onSubmit={handleSendSmsSubmit}>
              <label
                htmlFor="sms-mobile-number"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Mobile Number
              </label>
              <input
                id="sms-mobile-number"
                type="tel"
                maxLength={10}
                value={smsMobileNumber}
                readOnly
                placeholder="No mobile number available"
                className="w-full rounded-md border border-gray-300 bg-gray-100 px-3 py-2 text-sm text-gray-700 cursor-not-allowed focus:outline-none mb-4"
                required
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsSmsModalOpen(false)}
                  disabled={isSendBookingSmsLoading}
                  className="rounded-md border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSendBookingSmsLoading}
                  className="rounded-md bg-gray-600 px-4 py-2 text-sm text-white hover:bg-gray-700 transition disabled:opacity-50"
                >
                  {isSendBookingSmsLoading ? "Sending..." : "Send SMS"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
