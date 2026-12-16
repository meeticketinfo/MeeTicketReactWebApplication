import WalkerpassMain from "../components/book_walker_pass/WalkerpassMain";
import WalkerpassDetails from "../components/book_walker_pass/WalkerpassDetails";
import UpiPaymentQR from "../components/book_walker_pass/UpiPaymentQR";
import WalkerPassCard from "../components/book_walker_pass/WalkerPassCard";

import Dashboard from "../pages/Dashboard";
import AdminUsers from "../pages/admin/users/AdminUsers";
import AdminParks from "../pages/admin/parks/AdminParks";
import AdminFacilities from "../pages/admin/facilities/AdminFacilities";

import WorkingDays from "../pages/admin/working_days/WorkingDays";
import Holidays from "../pages/admin/holidays/Holidays";
import Login from "../auth/login/Login";
import ServiceVariant from "../pages/admin/service_varient/serviceVarient";

import Payments from "../pages/admin/payments/Payments";
import Services from "../pages/admin/services/services";
import AdminBookings from "../pages/admin/bookings/Bookings";
import ProtectedRoute from "./ProtectedRoute";
import BookTickets from "../pages/admin/BookTickets/BookTickets";
import GateKeepers from "../pages/park_admin/users/GateKeepers";
import MyProfile from "../pages/MyProfile/MyProfile";
import BookingDetails from "../pages/admin/BookTickets/BookingDetails";
import PublicBookingPrint from "../pages/admin/BookTickets/PublicBookingPrint";

import Departments from "../pages/admin/departments/Departments";

import EntityTypes from "../pages/admin/entity_types/EntityTypes";
import NodalOfficer from "../pages/admin/nodal_officer/NodalOfficer";
import RTCBookings from "../pages/admin/rtc_bookings/RtcBooking";
import MetroBookings from "../pages/admin/metro_bookings/Metrobookings";
import NotFound from "../pages/Error/NotFound";
import EntitiesDetails from "../pages/admin/parks/EntitiesDetails";

import UnifiedCreate from "../pages/admin/facilities/UnifiedCreate";
import SuperAdminFacilities from "../pages/admin/admin_facilities/SuperAdminFacilities";
import Unauthorized from "../pages/Error/Unauthorized";
import MobileBookingDetails from "../components/bookings_management/MobileBookingDetails";
import DownloadApks from "../components/mobile_apks/DownloadApks";
import SummaryReport from "../components/metro_reports/summary/SummaryReport";
import TrasactionReport from "../components/metro_reports/transaction/TrasactionReport";
import TermsAndConditions from "../components/terms_and_conditions_privacy_policy/termsAndConditions";
import PrivacyPolicy from "../components/terms_and_conditions_privacy_policy/privacyPolicy";
import AuthRoute from "./AuthRoute ";
import TransactionGeneralReport from "../components/metro_reports/transaction/TransactionGeneralReport";
import CompleteBookings from "../pages/admin/BookTickets/CompletedBookings";
import PaymentTransactionReport from "../pages/admin/BookTickets/PaymentTransactionReport";
import Support from "../pages/admin/support/Support";
import MetroBookingDetails from "../components/metro_reports/bookingdetails/MetroBookingDetails";
import MetroPendingTransactionDetails from "../components/metro_reports/pendingTransactions/MetroPendingTransactions";
import FacilityBookings from "../pages/admin/BookTickets/FacilityBookings";
import BankTransactions from "../pages/admin/BookTickets/BankTransactions";
import MetroCumulativeBookings from "../components/metro_reports/cumulativeBookings/MetroCumulativeBookings";
import CustomBookTickets from "../pages/admin/BookTickets/CustomBookTickets";

import GrievanceConsolidateReport from "../components/grievance/grievance_consolidate/GrievanceConsolidateReport";
import GrievanceIncident from "../components/grievance/grievance_incident/GrievanceIncident";
import GrievanceIndividualReport from "../components/grievance/grievance_individual/GrievanceIndividualReport";
import BankPaymentReport from "../components/tourism/bank_payment/BankPaymentReport";
import IndividualReport from "../components/tourism/individual/IndividualReport";
import Consolidate_Report from "../components/tourism/consolidate/Consolidate_Report";
import TourismPaymentTransactionReport from "../components/tourism/payment_transaction/TourismPaymentTransactionReport";
import DayPassReport from "../components/rtc/rtc_reports/day_pass/DayPassReport";
import OrdinaryPassReport from "../components/rtc/rtc_reports/ordinary_pass/OrdinaryPassReport";
import MstPassReport from "../components/rtc/rtc_reports/mst_pass/MstPassReport";
import ExpressPassReport from "../components/rtc/rtc_reports/express_pass/ExpressPassReport";
import StudentPass from "../components/rtc/rtc_reports/student_pass/StudentPass";
import PendingPassesReport from "../components/rtc/rtc_reports/pending_passes/PendingPassesReport";
import DashBoardDetailed from "../pages/DashBoardDetailed/DashBoardDetailed";
import PosConfirmation from "../components/bookings_management/PosConfirmation";
import BookingSummaryPreview from "../components/bookings_management/BookingSummaryPreview";
import DayWiseBookings from "../pages/admin/BookTickets/DayWiseBookings";
import ApplicationDayWiseBookings from "../pages/admin/BookTickets/ApplicationDayWiseBookings";
import UserTransactionReport from "../components/payments_management/UserTransactionReport";
import UserStatusTransactionReport from "../components/payments_management/UserStatusTransactionReport";
import { PrivacyPolicyMeeticketApp } from "../components/terms_and_conditions_privacy_policy/PrivacyPolicyMeeticketApp";
import MainPackages from "../pages/amrabad/masters/packages/MainPackages";

import AmrabadConsolidatedReports from "../pages/amrabad/amrabad_reports/amrabad_consolidated/AmrabadConsolidatedReports";
import AmrabadIndividualReports from "../pages/amrabad/amrabad_reports/amrabad_individual/AmrabadIndividualReports";
import AmrabadPaymentTransactionsReport from "../pages/amrabad/amrabad_reports/amrabad_payment_transactions/AmrabadPaymentTransactionsReport";
import AmrabadConsolidatedBookingDetails from "../pages/amrabad/amrabad_reports/amrabad_consolidated/AmrabadConsolidatedBookingDetails";
import TransactionsDashboard from "../pages/admin/userFailedTransactions/dashboard/MainTransactionsDashboard";
import FailedTransactions from "../pages/admin/userFailedTransactions/reports/FailedTransactions";
import Packages from "../pages/amrabad/user/packages/Packages";
import Houses from "../pages/amrabad/user/houses/Houses";
import AmarabadLogin from "../pages/amrabad/user/amarabadLogin/amarabadLogin";
import AmarabadRegister from "../pages/amrabad/user/amarabadRegister/AmarabadRegister";
import AmrabadProtectRoute from "./AmrabadProtectRoute";
import AmrabadAuthRoute from "./AmrabadAuthRoute";
import AmrabadTest from "../pages/amrabad/user/test/AmrabadTest";

import AmrabadForgetPinMobileNumber from "../pages/amrabad/user/amarabadLogin/AmrabadForgetPinMobileNumber";
import AmrabadResetPin from "../pages/amrabad/user/amarabadLogin/AmrabadResetPin";

import AmarabadRegisterOtp from "../pages/amrabad/user/amarabadRegister/AmarabadRegisterOtp";
import ResetPinOtp from "../pages/amrabad/user/amrabadOtp/ResetPinOtp";
import PackageDetail from "../pages/amrabad/user/packages/PackageDetail";
import MainTotalTransactions from "../pages/admin/users/total_transaction/dashboard/MainTotalTransactions";
import TransactionsOrderTracker from "../pages/admin/userFailedTransactions/reports/TransactionsOrderTracker";
import PosConsolidatedBookingReports from "../pages/admin/BookTickets/pos_reports/PosConsolidatedBookingReports";
import PosIndividualBookingReports from "../pages/admin/BookTickets/pos_reports/PosIndividualBookingReports";
import PosPaymentTransactionsReport from "../pages/admin/BookTickets/pos_reports/PosPaymentTransactionsReport";
import TotalPaymentTransactionReport from "../pages/admin/users/total_payment_transaction-report/TotalPaymentTransactionReport";
import UserReport from "../pages/admin/users/user_report/UserReport";
import UserDetailedReport from "../pages/admin/users/user_detailed_report/UserDetailedReport";
import MainRefundTransactions from "../pages/admin/users/refund_transactions/dashboard/MainRefundTransactions";
import RefundTransactionsReport from "../pages/admin/users/refund_transactions_report/RefundTransactionsReport";
import UserTransactionsOrderTracker from "../pages/admin/users/user_detailed_report/UserTransactionsOrderTracker";
import TotalPaymentTransactionOrderTracker from "../pages/admin/users/total_payment_transaction-report/TotalPaymentTransactionOrderTracker";
import MainTotalFailedTransactions from "../pages/admin/users/total_failed_transaction/dashboard/MainTotalFailedTransactions";
import MainTotalTicketNotGeneratedTransactions from "../pages/admin/users/total_ticket_not_generated_transaction/dashboard/MainTotalTicketNotGeneratedTransactions";
import TotalFailedPaymentTransactionReport from "../pages/admin/users/total_failed_payment_transaction_report/TotalFailedPaymentTransactionReport";
import TotalFailedPaymentTransactionOrderTracker from "../pages/admin/users/total_failed_payment_transaction_report/TotalFailedPaymentTransactionOrderTracker";
import TotalTicketNotGeneratedPaymentTransactionOrderTracker from "../pages/admin/users/total_ticket_not_generated_payment_transaction_report/TotalTicketNotGeneratedPaymentTransactionOrderTracker";
import TotalTicketNotGeneratedPaymentTransactionReport from "../pages/admin/users/total_ticket_not_generated_payment_transaction_report/TotalTicketNotGeneratedPaymentTransactionReport";
import MainTotalTransactionReport from "../pages/metro_transaction_reports/metro_total_transactions/MainTotalTransactionReport";
import MetroTotalReport from "../pages/metro_transaction_reports/metro_total_transactions/MetroTotalReport";
import FailedOtherReason from "../pages/metro_transaction_reports/metro_total_transactions/innerReasonsDashboard/failed_other_reason/FailedOtherReason";
import MetroFailedGateway from "../pages/metro_transaction_reports/metro_total_transactions/innerReasonsDashboard/metro_failed_gateway/MetroFailedGateway";
import MetroNotGenerated from "../pages/metro_transaction_reports/metro_total_transactions/innerReasonsDashboard/metro_not_generated/MetroNotGenerated";
import FailedOtherReasonReport from "../pages/metro_transaction_reports/metro_total_transactions/innerReasonsDashboard/failed_other_reason/FailedOtherReasonReport";
import MetroNotGeneratedReport from "../pages/metro_transaction_reports/metro_total_transactions/innerReasonsDashboard/metro_not_generated/MetroNotGeneratedReport";
import MetroFailedGatewayReport from "../pages/metro_transaction_reports/metro_total_transactions/innerReasonsDashboard/metro_failed_gateway/MetroFailedGatewayReport";
import MainTotalFailedGatewayTransactions from "../pages/admin/users/total_failed_payment_gateway_transaction/dashboard/MainTotalFailedGatewayTransactions";
import TotalFailedGatewayTransactionReport from "../pages/admin/users/total_failed_payment_gateway_transaction/report/TotalFailedGatewayTransactionReport";
import TotalFailedGatewayTransactionOrderTracker from "../pages/admin/users/total_failed_payment_gateway_transaction/report/TotalFailedGatewayTransactionOrderTracker";
import MetroTotalTracker from "../pages/metro_transaction_reports/metro_total_transactions/metro_track_order/MetroTotalTracker";
import MetroUserReport from "../pages/metro_transaction_reports/metro_user/metro_user_report/MetroUserReport";
import MetroUserDetailedReport from "../pages/metro_transaction_reports/metro_user/metro_user_detailed_report/MetroUserDetailedReport";
import MetroUserTransactionsOrderTracker from "../pages/metro_transaction_reports/metro_user/metro_user_detailed_report/MetroUserTransactionsOrderTracker";
import MainMetroRefundTransactions from "../pages/metro_transaction_reports/metro_refunds/dashboard/MainMetroRefundTransactions";
import MetroRefundTransactionsReport from "../pages/metro_transaction_reports/metro_refunds/metro_refund_transactions_report/MetroRefundTransactionsReport";
import BookNow from "../pages/amrabad/user/bookNow/bookNow";
import CheckoutDetails from "../pages/amrabad/user/checkoutDetails/checkoutDetails";
import AmarabadBookingDetails from "../pages/amrabad/user/bookingDetails/bookingDetails";
import ConfirmedDetails from "../pages/amrabad/user/confirmedDetails/confirmedDetails";
import BookingHistory from "../pages/amrabad/user/bookingHistory/BookingHistory";
import AmrabadAvailabilityMain from "../pages/amrabad/amrabad_reports/availabilityReports/amrabadAvailabilityMain";
import TicketViewDetails from "../pages/amrabad/user/bookingHistory/components/amrabadTicketView/MainTicketViewDetails";
import AmrabadUserReport from "../pages/amrabad/amrabad_reports/amarabad_user/AmrabadUserReport";
import AmarabadUserDetailedReport from "../pages/amrabad/amrabad_reports/amarabad_user_detailed/AmarabadUserDetailedReport";
import AmrabadUserTransactionsOrderTracker from "../pages/amrabad/amrabad_reports/amarabad_user_detailed/AmrabadUserTransactionsOrderTracker";
import MainAmarabadRefundTransactions from "../pages/amrabad/amrabad_reports/amrabad_refund_transaction/reports/MainAmarabadRefundTransactions";
import AmrabadRefundTransactionsReport from "../pages/amrabad/amrabad_reports/amrabad_refund_transaction/amrabad_refund_transaction_inner/AmrabadRefundTransactionsReport";
import AmrabadViewTransactionTrackOrder from "../pages/amrabad/amrabad_reports/amrabad_track_order/AmrabadViewTransactionTrackOrder";
import MainAmarabadTotalTransaction from "../pages/amrabad/amrabad_reports/amrabad_total_transactions/MainAmarabadTotalTransaction";
import AmrabadComingSoon from "../pages/amrabad/user/amrabadComingSoon/AmrabadComingSoon";
import AmrabadFailedOtherReason from "../pages/amrabad/amrabad_reports/amrabad_total_transactions/inner_Reasons_dashboard/amrabad_failed_other_reasons/AmrabadFailedOtherReason";
import AmrabadFailedGateway from "../pages/amrabad/amrabad_reports/amrabad_total_transactions/inner_Reasons_dashboard/amrabad_failed_gateway/AmrabadFailedGateway";
import AmrabadNotGenerated from "../pages/amrabad/amrabad_reports/amrabad_total_transactions/inner_Reasons_dashboard/amrabad_not_generated/AmrabadNotGenerated";
import AmrabadAvailabilityInner from "../pages/amrabad/amrabad_reports/availabilityReports/AmrabadAvailabilityInner";
import RoomDetails from "../pages/amrabad/amrabad_reports/availabilityReports/RoomDetails";
import AmrabadTotalReport from "../pages/amrabad/amrabad_reports/amrabad_total_transactions/AmrabadTotalReport";
// import FailedOtherReasonReportForm from "../pages/amrabad/amrabad_reports/amrabad_total_transactions/inner_Reasons_dashboard/amrabad_failed_other_reasons/FailedOtherReasonReportForm";
import AmrabadFailedOtherReasonReport from "../pages/amrabad/amrabad_reports/amrabad_total_transactions/inner_Reasons_dashboard/amrabad_failed_other_reasons/AmrabadFailedOtherReasonReport";
import AmarabadNotGeneratedReport from "../pages/amrabad/amrabad_reports/amrabad_total_transactions/inner_Reasons_dashboard/amrabad_not_generated/AmarabadNotGeneratedReport";
import AmrabadFailedGatewayReport from "../pages/amrabad/amrabad_reports/amrabad_total_transactions/inner_Reasons_dashboard/amrabad_failed_gateway/AmrabadFailedGatewayReport";
import AmarabadViewTrackOrder from "../pages/amrabad/amrabad_reports/amrabad_track_order/AmarabadOtherReasonViewTrackOrder";
import AmarabadNotGeneratedViewTrackOrder from "../pages/amrabad/amrabad_reports/amrabad_track_order/AmarabadNotGeneratedTrackOrder";
import AmarabadGatewayViewTrackOrder from "../pages/amrabad/amrabad_reports/amrabad_track_order/AmarabadGateWayViewTrackOrder";
import AmarabadSuccessViewTrackOrder from "../pages/amrabad/amrabad_reports/amrabad_track_order/AmarabadSuccessfulViewTrackOrder";
import AmarabadUncategorizedViewTrackOrder from "../pages/amrabad/amrabad_reports/amrabad_track_order/AmarabadUncategorizedViewTrackOrder";
import MainReport from "../pages/admin_monthly_reports/MainReport";
import PosMain from "../pages/admin/pos/PosMain";
import BusPassUserReport from "../components/rtc/rtc_reports/bus_pass_reports/buspass_user_reports/BusPassUserReport";
import BusPassUserDetailedReport from "../components/rtc/rtc_reports/bus_pass_reports/buspass_user_detailed_report/BusPassUserDetailedReport";
import BusPassUserTransactionsOrderTracker from "../components/rtc/rtc_reports/bus_pass_reports/buspass_user_detailed_report/BusPassUserTransactionsOrderTracker";
import BusPassMainTotalTransactionReport from "../components/rtc/rtc_reports/bus_pass_reports/rtc_total_transaction/BusPassMainTotalTransactionReport";
import MainIntercityTotalTransaction from "../components/rtc/rtc_reports/intercity_reports/intercity_total_transactions/mainIntercityTotalTransactionReport";
// import IntercityNotGeneratedReport from "../components/rtc/rtc_reports/intercity_reports/intercity_total_transactions/inner_reasons_dashboard/intercity_not_generated/IntercityNotGenerated";
import IntercityNotGenerated from "../components/rtc/rtc_reports/intercity_reports/intercity_total_transactions/inner_reasons_dashboard/intercity_not_generated/IntercityNotGenerated";
import RtcFailedOtherReason from "../components/rtc/rtc_reports/bus_pass_reports/rtc_total_transaction/innerReasonsDashboard/rtc_failed_other_reason/RtcFailedOtherReason";
import RtcFailedGateway from "../components/rtc/rtc_reports/bus_pass_reports/rtc_total_transaction/innerReasonsDashboard/rtc_failed_gateway/RtcFailedGateway";
import RtcNotGenerated from "../components/rtc/rtc_reports/bus_pass_reports/rtc_total_transaction/innerReasonsDashboard/rtc_not_generated/RtcNotGenerated";
import BusPassTotalReport from "../components/rtc/rtc_reports/bus_pass_reports/rtc_total_transaction/busPassTotalReport";
import RtcFailedGatewayReport from "../components/rtc/rtc_reports/bus_pass_reports/rtc_total_transaction/innerReasonsDashboard/rtc_failed_gateway/RtcFailedGatewayReport";
import RtcFailedOtherReasonReport from "../components/rtc/rtc_reports/bus_pass_reports/rtc_total_transaction/innerReasonsDashboard/rtc_failed_other_reason/RtcFailedOtherReasonReport";
import RtcNotGeneratedReport from "../components/rtc/rtc_reports/bus_pass_reports/rtc_total_transaction/innerReasonsDashboard/rtc_not_generated/RtcNotGeneratedReport";
import RtcTotalTracker from "../components/rtc/rtc_reports/bus_pass_reports/rtc_total_transaction/rtc_track_order/RtcTotalTracker";
import IntercityNotGeneratedReport from "../components/rtc/rtc_reports/intercity_reports/intercity_total_transactions/inner_reasons_dashboard/intercity_not_generated/IntercityNotGeneratedReport";
import BusPassBookingReport from "../components/rtc/rtc_reports/bus_pass_reports/booking_report/BusPassBookingReport";
import BusPassSalesStatementReport from "../components/rtc/rtc_reports/bus_pass_reports/bus_pass_sales_statement/BusPassSalesStatementReport";
import ViewBusPass from "../components/rtc/components/ViewBusPass";
import BusPassRefundTransactionsReport from "../components/rtc/rtc_reports/bus_pass_reports/buspass_refund/buspass_refund_transaction_inner/BusPassRefundTransactionsReport";
import MainBusPassRefundTransactions from "../components/rtc/rtc_reports/bus_pass_reports/buspass_refund/buspass_refund_transaction_outer/MainBusPassRefundTransactions";
import IntercityFailedOtherReason from "../components/rtc/rtc_reports/intercity_reports/intercity_total_transactions/inner_reasons_dashboard/intercity_failed_other_reasons/IntercityFailedOtherReason";
import IntercityFailedOtherReasonReport from "../components/rtc/rtc_reports/intercity_reports/intercity_total_transactions/inner_reasons_dashboard/intercity_failed_other_reasons/IntercityFailedOtherReasonReport";
import IntercityFailedGateway from "../components/rtc/rtc_reports/intercity_reports/intercity_total_transactions/inner_reasons_dashboard/intercity_failed_gateway/IntercityFailedGateway";
import MainIntercityRefundTransactionReport from "../components/rtc/rtc_reports/intercity_reports/intercity_refund_transaction/intercity_refund_outer_report/MainIntercityRefundTransactionReport";
import IntercityRefundTransactionsReport from "../components/rtc/rtc_reports/intercity_reports/intercity_refund_transaction/intercity_refund_inner_report/IntercityRefundTransactionsReport";
import IntercityUserReport from "../components/rtc/rtc_reports/intercity_reports/intercity_user_report/IntercityUserReport";
import IntercityUserDetailedReport from "../components/rtc/rtc_reports/intercity_reports/intercity_user_report/IntercityUserDetailedReport";
import IntercityUserTrackOrder from "../components/rtc/rtc_reports/intercity_reports/intercity_user_report/IntercityUserTrackOrder";
import IntercityFailedGatewayReport from "../components/rtc/rtc_reports/intercity_reports/intercity_total_transactions/inner_reasons_dashboard/intercity_failed_gateway/IntercityFailedGatewayReport";
// import InetercityTotalReport from "../components/rtc/rtc_reports/intercity_reports/intercity_total_transactions/InetercityTotalReport";
import IntercityTicketView from "../components/rtc/rtc_reports/intercity_reports/intercity_ticket_view/IntercityTicketView";
import IntercityTotalReport from "../components/rtc/rtc_reports/intercity_reports/intercity_total_transactions/IntercityTotalReport";
import IntercityConsolidatedReport from "../components/rtc/rtc_reports/intercity_reports/intercity_consolidated_report/IntercityConsolidatedReport";
import IntercityIndividualReport from "../components/rtc/rtc_reports/intercity_reports/IntercityIndividual/IntercityIndividualReport";
import IntercityPaymentTransactionsReport from "../components/rtc/rtc_reports/intercity_reports/intercity_payment_transactions/IntercityPaymentTransactionsReport";
import CurrentConsolidatedReport from "../components/rtc/rtc_reports/current_bookings_reports/current_consolidated_report/CurrentConsolidatedReport";
import CurrentIndividualReport from "../components/rtc/rtc_reports/current_bookings_reports/current_individual/CurrentIndividualReport";
import CurrentPaymentTransactionsReport from "../components/rtc/rtc_reports/current_bookings_reports/current_payment_transactions/CurrentPaymentTransactionsReport";
import IntercityTotalTransactionTrackOrder from "../components/rtc/rtc_reports/intercity_reports/intercityTotalTransactionTrackOrder";
import AmrabadPosReport from "../pages/amrabad/amrabad_reports/amrabad_pos/AmrabadPosReport";
import AmrabadTermsConditions from "../pages/amrabad/user/information/AmrabadTermsConditions";
import AmrabadPrivacyPolicy from "../pages/amrabad/user/information/AmrabadPrivacyPolicy";
import HelpFaqs from "../pages/amrabad/user/information/HelpFaqs";
import DepartmentAdmin from "../pages/admin/DepartmentAdmin/DepartmentAdmin";
import AmrabadContactUs from "../pages/amrabad/user/information/AmrabadContactUs";
import MainBannerCreation from "../pages/admin/banner/MainBannerCreation";
import InstitutionalDiscount from "../pages/admin/nzp_services/InstitutionalDiscount";
import WalkersPassReport from "../pages/admin/walkers_pass_report/WalkersPassReport";
import WalkersPassSummaryreport from "../pages/admin/walkers_pass_summary_report/WalkersPassSummaryreport";
import PaymentGatewayReport from "../components/rtc/rtc_reports/bus_pass_reports/payment_gateway_report/paymentGatewayReport";
import MainPaymentGatewayReport from "../components/rtc/rtc_reports/bus_pass_reports/payment_gateway_report/mainPaymentGatewayReport";
import MainIntercitySettlementReport from "../components/rtc/rtc_reports/intercity_reports/intercity_settlement_report/mainIntercitySettlementReport";
import IntercitySettlementReport from "../components/rtc/rtc_reports/intercity_reports/intercity_settlement_report/intercitySettlementReport";
import AndroidIosForm from "../pages/admin/android_ios_entries/AndroidIosForm";
import AddIntercityCities from "../components/rtc/intercity_masters/IntercityCities";
import MainFacilityHoliday from "../pages/admin/holidays/facility_holidays/MainFacilityHoliday";
import MainGroupDetails from "../pages/admin/group_details/MainGroupDetails";
import MainLanguage from "../pages/admin/language_masters/MainLanguage";
import BusPassUserTransactionsRefundTracker from "../components/rtc/rtc_reports/bus_pass_reports/buspass_refund/buspass_refund_transaction_inner/BusPassUserTransactionsRefundTracker";
import CurrentRefundTransactionsReport from "../components/rtc/rtc_reports/current_bookings_reports/current_refund_report/current_refund_inner_report/CurrentRefundTransactionsReport";
import CounterWiseBooking from "../pages/admin/BookTickets/CounterWiseBookingReport/CounterWiseBooking";
import CityBusConsolidatedReport from "../components/rtc/rtc_reports/city_bus_reports/city_bus_consolidated_report/CityBusConsolidatedReport";
import CityBusIndividualReport from "../components/rtc/rtc_reports/city_bus_reports/city_bus_individual_report/CityBusIndividualReport";
import CityBusPaymentTransactionsReport from "../components/rtc/rtc_reports/city_bus_reports/city_payment_transactions_report/CityBusPaymentTransactionsReport";
import CityBusRefundTransactionsReport from "../components/rtc/rtc_reports/city_bus_reports/city_bus_refund_report/CityBusRefundTransactionsReport";
import DayWiseBookingReport from "../components/nzp_reports/day_wise_booking_report/DayWiseBookingReport";
import TicketBookingsTransactionReport from "../components/nzp_reports/ticket_bookings_transaction_report/TicketBookingsTransactionReport";
import DeskWiseBookingReport from "../components/nzp_reports/desk_wise_booking_report/DeskWiseBookingReport";

export const routes = [
  {
    path: "*",
    element: <NotFound />,
  },
  {
    path: "unauthorized",
    element: <Unauthorized />,
  },
  {
    path: "/",
    element: <AuthRoute element={<Login />} />,
  },
  { path: "/dashboard", element: <ProtectedRoute element={<Dashboard />} /> },

  {
    path: "/book-walker-pass",
    element: <ProtectedRoute element={<WalkerpassMain />} />,
  },

  {
    path: "/walker-pass-details",
    element: <WalkerpassDetails />,
  },

  {
    path: "/upi-payment-qr",
    element: <UpiPaymentQR />,
  },
  {
    path: "/walker-pass-card",
    element: <WalkerPassCard />,
  },

  // dashboard detailed report

  {
    path: "/dashboard-detailed-report",
    element: <ProtectedRoute element={<DashBoardDetailed />} />,
  },
  {
    path: "/entities",
    element: <ProtectedRoute element={<AdminParks />} />,
  },
  { path: "/entities/view-details/:id", element: <EntitiesDetails /> },
  {
    path: "/user-management/add",
    element: <ProtectedRoute element={<AdminUsers />} />,
  },
  {
    path: "/bookings",
    element: <ProtectedRoute element={<AdminBookings />} />,
  },
  {
    path: "/transaction-report",
    element: <ProtectedRoute element={<SummaryReport />} />,
  },

  {
    path: "/booking-details",
    element: <ProtectedRoute element={<MetroBookingDetails />} />,
  },

  {
    path: "/pending-transaction-details",
    element: <ProtectedRoute element={<MetroPendingTransactionDetails />} />,
  },

  {
    path: "/transaction-general-report",
    element: <ProtectedRoute element={<TransactionGeneralReport />} />,
  },
  {
    path: "/summary-report",
    element: <ProtectedRoute element={<TrasactionReport />} />,
  },

  {
    path: "/rtc-bookings",
    element: <ProtectedRoute element={<RTCBookings />} />,
  },
  {
    path: "/metro-bookings",
    element: <ProtectedRoute element={<MetroBookings />} />,
  },
  {
    path: "/metro-cumulative-bookings",
    element: <ProtectedRoute element={<MetroCumulativeBookings />} />,
  },
  { path: "/user-wise", element: <ProtectedRoute element={<AdminUsers />} /> },
  {
    path: "/entity-admins",
    element: <ProtectedRoute element={<AdminUsers />} />,
  },
  {
    path: "/facilites",
    element: <ProtectedRoute element={<AdminFacilities />} />,
  },
  { path: "/service", element: <ProtectedRoute element={<Services />} /> },
  {
    path: "/service-varient",
    element: <ProtectedRoute element={<ServiceVariant />} />,
  },
  {
    path: "/facility/unified-create",
    // element: <ProtectedRoute element={<UnifiedCreate />} />,
    element: <UnifiedCreate />,
  },
  {
    path: "/gate-keepers",
    element: <ProtectedRoute element={<GateKeepers />} />,
  },
  { path: "/payments", element: <ProtectedRoute element={<Payments />} /> },
  {
    path: "/working-days",
    element: <ProtectedRoute element={<WorkingDays />} />,
  },
  { path: "/holidays", element: <ProtectedRoute element={<Holidays />} /> },
  { path: "/facility-holidays", element: <ProtectedRoute element={<MainFacilityHoliday />} /> },
  { path: "/entity-bookings", element: <BookTickets /> },
  { path: "/book-tickets", element: <CustomBookTickets /> },
  {
    path: "/entity-bookings/booking-summary",
    element: <ProtectedRoute element={<BookingSummaryPreview />} />,
  },
  {
    path: "/facility-bookings",
    element: <ProtectedRoute element={<FacilityBookings />} />,
  },
  {
    path: "/day-wise-bookings",
    element: <ProtectedRoute element={<DayWiseBookings />} />,
  },
  {
    path: "/application-day-wise-bookings",
    element: <ProtectedRoute element={<ApplicationDayWiseBookings />} />,
  },
  {
    path: "/confirm-pos",
    element: <ProtectedRoute element={<PosConfirmation />} />,
  },
  {
    path: "/bank-transactions",
    element: <ProtectedRoute element={<BankTransactions />} />,
  },
  {
    path: "/total-transactions-dashboard",
    element: <ProtectedRoute element={<MainTotalTransactions />} />,
  },
  {
    path: "/total-payment-transaction-report",
    element: <ProtectedRoute element={<TotalPaymentTransactionReport />} />,
  },
  {
    path: "/failed-transactions-dashboard",
    element: <ProtectedRoute element={<MainTotalFailedTransactions />} />,
  },
  {
    path: "/total-failed-payment-transaction-order-tracker",
    element: (
      <ProtectedRoute element={<TotalFailedPaymentTransactionOrderTracker />} />
    ),
  },
  {
    path: "/total-failed-payment-transactions-report",
    element: (
      <ProtectedRoute element={<TotalFailedPaymentTransactionReport />} />
    ),
  },
  {
    path: "/failed-gateway-transactions-dashboard",
    element: (
      <ProtectedRoute element={<MainTotalFailedGatewayTransactions />} />
    ),
  },
  {
    path: "/failed-gateway-transactions-report",
    element: (
      <ProtectedRoute element={<TotalFailedGatewayTransactionReport />} />
    ),
  },
  {
    path: "/failed-gateway-transaction-order-tracker",
    element: (
      <ProtectedRoute element={<TotalFailedGatewayTransactionOrderTracker />} />
    ),
  },
  {
    path: "/ticket-not-generated-transactions-dashboard",
    element: (
      <ProtectedRoute element={<MainTotalTicketNotGeneratedTransactions />} />
    ),
  },
  {
    path: "/total-ticket-not-generated-payment-transaction-report",
    element: (
      <ProtectedRoute
        element={<TotalTicketNotGeneratedPaymentTransactionReport />}
      />
    ),
  },
  {
    path: "/total-ticket-not-generated-payment-transaction-order-tracker",
    element: (
      <ProtectedRoute
        element={<TotalTicketNotGeneratedPaymentTransactionOrderTracker />}
      />
    ),
  },
  {
    path: "/user-report",
    element: <ProtectedRoute element={<UserReport />} />,
  },
  {
    path: "/user-detailed-report",
    element: <ProtectedRoute element={<UserDetailedReport />} />,
  },
  {
    path: "/user-transactions-order-tracker",
    element: <ProtectedRoute element={<UserTransactionsOrderTracker />} />,
  },
  {
    path: "/monthly-reports",
    element: <ProtectedRoute element={<MainReport />} />,
  },
  {
    path: "/metro-user-report",
    element: <ProtectedRoute element={<MetroUserReport />} />,
  },
  {
    path: "/metro-user-detailed-report",
    element: <ProtectedRoute element={<MetroUserDetailedReport />} />,
  },
  {
    path: "/metro-user-transactions-order-tracker",
    element: <ProtectedRoute element={<MetroUserTransactionsOrderTracker />} />,
  },
  {
    path: "/total-payment-transaction-order-tracker",
    element: (
      <ProtectedRoute element={<TotalPaymentTransactionOrderTracker />} />
    ),
  },
  {
    path: "/refund-transactions",
    element: <ProtectedRoute element={<MainRefundTransactions />} />,
  },
  {
    path: "/refund-transactions-report",
    element: <ProtectedRoute element={<RefundTransactionsReport />} />,
  },
  {
    path: "/transactions-order-tracker",
    element: <ProtectedRoute element={<TransactionsOrderTracker />} />,
  },
  {
    path: "/transactions-dashboard",
    element: <ProtectedRoute element={<TransactionsDashboard />} />,
  },
  {
    path: "/failed-transactions",
    element: <ProtectedRoute element={<FailedTransactions />} />,
  },
  {
    path: "/amrabad-user-report",
    element: <ProtectedRoute element={<AmrabadUserReport />} />,
  },
  { path: "/entity-bookings/view-details/:id", element: <BookingDetails /> },
  {
    path: "/NZPTicketDetails/:id?",
    element: <PublicBookingPrint />,
  },
  {
    path: "/amrabad-entity-bookings/view-details/:id",
    element: <AmrabadConsolidatedBookingDetails />,
  },
  // -----
  { path: "/completed-bookings", element: <CompleteBookings /> },
  { path: "/counter-wise-booking-details", element: <CounterWiseBooking /> },
  // ------
  { path: "/meeticket-support", element: <Support /> },
  {
    path: "/payment-transaction-report",
    element: <PaymentTransactionReport />,
  },
  { path: "/my-profile", element: <ProtectedRoute element={<MyProfile />} /> },
  {
    path: "/super-admin-facilites",
    element: <ProtectedRoute element={<SuperAdminFacilities />} />,
  },
  {
    path: "/departments",
    element: <ProtectedRoute element={<Departments />} />,
  },
  {
    path: "/entity-types",
    element: <ProtectedRoute element={<EntityTypes />} />,
  },
  {
    path: "/nodal-officer",
    element: <ProtectedRoute element={<NodalOfficer />} />,
  },
  {
    path: "/department-admin",
    element: <ProtectedRoute element={<DepartmentAdmin />} />,
  },
  {
    path: "/mobile-bookings",
    element: <MobileBookingDetails />,
  },
  {
    path: "/apks",
    element: <DownloadApks />,
  },
  {
    path: "/terms",
    element: <TermsAndConditions />,
  },
  {
    path: "/privacy",
    element: <PrivacyPolicy />,
  },
  {
    path: "/privacy-policy-meeticket-app",
    element: <PrivacyPolicyMeeticketApp />,
  },
  //pos-zoo-park-reports
  {
    path: "/pos-consolidated-booking-reports",
    element: <PosConsolidatedBookingReports />,
  },
  {
    path: "/pos-individual-booking-reports",
    element: <PosIndividualBookingReports />,
  },
  {
    path: "/pos-payment-transactions-reports",
    element: <PosPaymentTransactionsReport />,
  },
  // Grievance
  {
    path: "/Grievance-consolidate",
    element: <ProtectedRoute element={<GrievanceConsolidateReport />} />,
  },
  {
    path: "/Grievance-Incident",
    element: <ProtectedRoute element={<GrievanceIncident />} />,
  },
  {
    path: "/Grievance-individual",
    element: <ProtectedRoute element={<GrievanceIndividualReport />} />,
  },

  // rtc Routs
  {
    path: "/bus-pass-total-transaction",
    element: <ProtectedRoute element={<BusPassMainTotalTransactionReport />} />,
  },
  {
    path: "/bus-pass-total-report",
    element: <ProtectedRoute element={<BusPassTotalReport />} />,
  },
  {
    path: "/bus-pass-failed-other-reason",
    element: <ProtectedRoute element={<RtcFailedOtherReason />} />,
  },

  {
    path: "/bus-pass-failed-gateway",
    element: <ProtectedRoute element={<RtcFailedGateway />} />,
  },
  {
    path: "/bus-pass-not-generated",
    element: <ProtectedRoute element={<RtcNotGenerated />} />,
  },

  {
    path: "/bus-pass-failed-other-reason-report",
    element: <ProtectedRoute element={<RtcFailedOtherReasonReport />} />,
  },

  {
    path: "/bus-pass-failed-gateway-report",
    element: <ProtectedRoute element={<RtcFailedGatewayReport />} />,
  },
  {
    path: "/bus-pass-not-generated-report",
    element: <ProtectedRoute element={<RtcNotGeneratedReport />} />,
  },
  {
    path: "/bus-pass-total-traker",
    element: <ProtectedRoute element={<RtcTotalTracker />} />,
  },

  {
    path: "/bus-pass-booking-report",
    element: <ProtectedRoute element={<BusPassBookingReport />} />,
  },

  {
    path: "/day-pass",
    element: <ProtectedRoute element={<DayPassReport />} />,
  },
  {
    path: "/ordinary-pass",
    element: <ProtectedRoute element={<OrdinaryPassReport />} />,
  },
  {
    path: "/mst-pass",
    element: <ProtectedRoute element={<MstPassReport />} />,
  },
  {
    path: "/express-pass",
    element: <ProtectedRoute element={<ExpressPassReport />} />,
  },
  {
    path: "/student-pass",
    element: <ProtectedRoute element={<StudentPass />} />,
  },
  {
    path: "/pending-pass",
    element: <ProtectedRoute element={<PendingPassesReport />} />,
  },
  {
    path: "/bus-pass-user-report",
    element: <ProtectedRoute element={<BusPassUserReport />} />,
  },
  {
    path: "/bus-pass-user-detailed-report",
    element: <ProtectedRoute element={<BusPassUserDetailedReport />} />,
  },
  {
    path: "/bus-pass-user-transactions-order-tracker",
    element: (
      <ProtectedRoute element={<BusPassUserTransactionsOrderTracker />} />
    ),
  },
  {
    path: "/bus-pass-user-transactions-Refund-tracker",
    element: (
      <ProtectedRoute element={<BusPassUserTransactionsRefundTracker />} />
    ),
  },
  {
    path: "/bus-pass-refund-report",
    element: <ProtectedRoute element={<MainBusPassRefundTransactions />} />,
  },
  {
    path: "/bus-pass-refund-inner-report",
    element: <ProtectedRoute element={<BusPassRefundTransactionsReport />} />,
  },
  {
    path: "/bus-pass-sales-statement-report",
    element: <ProtectedRoute element={<BusPassSalesStatementReport />} />,
  },
  {
    path: "/bus-pass-settlement-summary-report",
    element: <ProtectedRoute element={<MainPaymentGatewayReport />} />,
  },
  {
    path: "/bus-pass-settlement-summary-inner-report",
    element: <ProtectedRoute element={<PaymentGatewayReport />} />,
  },
  {
    path: "/bus-pass-view-pass",
    element: <ProtectedRoute element={<ViewBusPass />} />,
  },
  {
    path: "/add-intercity-cities",
    element: <ProtectedRoute element={<AddIntercityCities />} />,
  },

  // Tourism
  {
    path: "/tourism-individual",
    element: <ProtectedRoute element={<IndividualReport />} />,
  },
  {
    path: "/tourism-consolidate",
    element: <ProtectedRoute element={<Consolidate_Report />} />,
  },
  {
    path: "/tourism-payment-transaction",
    element: <ProtectedRoute element={<TourismPaymentTransactionReport />} />,
  },
  {
    path: "/toursim-bank-payments",
    element: <ProtectedRoute element={<BankPaymentReport />} />,
  },
  {
    path: "/user-transaction",
    element: <ProtectedRoute element={<UserTransactionReport />} />,
  },
  {
    path: "/user-status-transaction",
    element: <ProtectedRoute element={<UserStatusTransactionReport />} />,
  },
  //amarabad-user
  {
    path: "/amrabad-resort/terms-conditions",
    element: <AmrabadTermsConditions />,
  },
  {
    path: "/amrabad-resort/privacy-policy",
    element: <AmrabadPrivacyPolicy />,
  },
  {
    path: "/amrabad-resort/help-faqs",
    element: <HelpFaqs />,
  },
  {
    path: "/amrabad-resort/contact-us",
    element: <AmrabadContactUs />,
  },
  {
    path: "/amrabad-resort/login",
    element: <AmrabadAuthRoute element={<AmarabadLogin />} />,
  },
  {
    path: "/amrabad-resort/login",
    element: <AmrabadAuthRoute element={<AmarabadLogin />} />,
  },
  {
    path: "/forget-pin-mobile",
    element: <AmrabadForgetPinMobileNumber />,
  },
  {
    path: "/amrabad-resort/register",
    element: <AmrabadAuthRoute element={<AmarabadRegister />} />,
  },
  {
    path: "/amrabad-resort/register-otp",
    element: <AmarabadRegisterOtp />,
  },
  {
    path: "/amrabad-otp",
    element: <ResetPinOtp />,
  },
  {
    path: "/amrabad-reset-pin",
    element: <AmrabadResetPin />,
  },
  {
    path: "/amrabad-resort",
    element: <Packages />,
  },
  {
    path: "/amrabad-resort/coming-soon",
    element: <AmrabadComingSoon />,
  },
  {
    path: "/amrabad-resort/packages",
    element: <Packages />,
  },
  {
    path: "/amrabad-resort/packages/:packageId",
    element: <PackageDetail />,
  },
  {
    path: "/amrabad-resort/houses/:packageId",
    element: <Houses />,
  },
  {
    path: "/amrabad-resort/book-now/:packageId/:houseId",
    element: <AmrabadProtectRoute element={<BookNow />} />,
  },
  {
    path: "/amrabad-resort/checkout-details",
    element: <AmrabadProtectRoute element={<CheckoutDetails />} />,
  },
  {
    path: "/amrabad-resort/booking-details",
    element: <AmrabadProtectRoute element={<AmarabadBookingDetails />} />,
  },
  {
    path: "/amrabad-resort/confirmed-details/:bookingId",
    element: <AmrabadProtectRoute element={<ConfirmedDetails />} />,
  },
  {
    path: "/amrabad-resort/booking-history",
    element: <AmrabadProtectRoute element={<BookingHistory />} />,
  },
  {
    path: "/amrabad-resort/ticket-view-details/:bookingId",
    element: <AmrabadProtectRoute element={<TicketViewDetails />} />,
  },
  {
    path: "/amrabad-admin/ticket-view-details/:bookingId",
    element: <ProtectedRoute element={<TicketViewDetails />} />,
  },
  {
    path: "/amarabad/test",
    element: <AmrabadProtectRoute element={<AmrabadTest />} />,
  },
  // amrabad admin routes
  {
    path: "/packages",
    element: <ProtectedRoute element={<MainPackages />} />,
  },
  {
    path: "/amrabad-packages",
    element: <ProtectedRoute element={<MainPackages />} />,
  },
  {
    path: "/amrabad-view-transaction-track-order",
    element: <ProtectedRoute element={<AmrabadViewTransactionTrackOrder />} />,
  },
  {
    path: "/amrabad-booking-reports",
    element: <ProtectedRoute element={<AmrabadConsolidatedReports />} />,
  },
  {
    path: "/pos-reports",
    element: <ProtectedRoute element={<AmrabadPosReport />} />,
  },
  {
    path: "/amrabad-house-wise-reports",
    element: <ProtectedRoute element={<AmrabadIndividualReports />} />,
  },
  {
    path: "/amrabad-payment-transactions",
    element: <ProtectedRoute element={<AmrabadPaymentTransactionsReport />} />,
  },
  {
    path: "/amrabad-availability-report",
    element: <ProtectedRoute element={<AmrabadAvailabilityMain />} />,
  },
  {
    path: "/amrabad-availability-inner-report",
    element: <ProtectedRoute element={<AmrabadAvailabilityInner />} />,
  },
  {
    path: "/amrabad/room-details",
    element: <ProtectedRoute element={<RoomDetails />} />,
  },
  {
    path: "/amrabad-user-detailed-report",
    element: <ProtectedRoute element={<AmarabadUserDetailedReport />} />,
  },
  {
    path: "/amrabad-user-transactions-order-tracker",
    element: (
      <ProtectedRoute element={<AmrabadUserTransactionsOrderTracker />} />
    ),
  },
  {
    path: "/amrabad-refund-transaction-report",
    element: <ProtectedRoute element={<MainAmarabadRefundTransactions />} />,
  },
  {
    path: "/amrabad-refund-transaction-inner-report",
    element: <ProtectedRoute element={<AmrabadRefundTransactionsReport />} />,
  },
  // metro transaction reports

  {
    path: "/metro-total-transaction",
    element: <ProtectedRoute element={<MainTotalTransactionReport />} />,
  },
  {
    path: "/metro-total-report",
    element: <ProtectedRoute element={<MetroTotalReport />} />,
  },
  {
    path: "/metro-failed-other-reason",
    element: <ProtectedRoute element={<FailedOtherReason />} />,
  },

  {
    path: "/metro-failed-gateway",
    element: <ProtectedRoute element={<MetroFailedGateway />} />,
  },
  {
    path: "/metro-not-generated",
    element: <ProtectedRoute element={<MetroNotGenerated />} />,
  },

  {
    path: "/metro-failed-other-reason-report",
    element: <ProtectedRoute element={<FailedOtherReasonReport />} />,
  },

  {
    path: "/metro-failed-gateway-report",
    element: <ProtectedRoute element={<MetroFailedGatewayReport />} />,
  },
  {
    path: "/metro-not-generated-report",
    element: <ProtectedRoute element={<MetroNotGeneratedReport />} />,
  },
  {
    path: "/metro-refund-transactions",
    element: <ProtectedRoute element={<MainMetroRefundTransactions />} />,
  },
  {
    path: "/metro-refund-transactions-report",
    element: <ProtectedRoute element={<MetroRefundTransactionsReport />} />,
  },
  {
    path: "/metro-total-traker",
    element: <ProtectedRoute element={<MetroTotalTracker />} />,
  },

  // amrabad total transaction reports
  {
    path: "/amarabad-total-transaction",
    element: <ProtectedRoute element={<MainAmarabadTotalTransaction />} />,
  },
  {
    path: "/amrabad-failed-other-reason",
    element: <ProtectedRoute element={<AmrabadFailedOtherReason />} />,
  },
  {
    path: "/amrabad-failed-gateway",
    element: <ProtectedRoute element={<AmrabadFailedGateway />} />,
  },
  {
    path: "/amrabad-failed-gateway-report",
    element: <ProtectedRoute element={<AmrabadFailedGatewayReport />} />,
  },
  {
    path: "/amrabad-not-generated",
    element: <ProtectedRoute element={<AmrabadNotGenerated />} />,
  },
  {
    path: "/amrabad-total-report",
    element: <ProtectedRoute element={<AmrabadTotalReport />} />,
  },
  {
    path: "/amrabad-failed-other-reasons-report",
    element: <ProtectedRoute element={<AmrabadFailedOtherReasonReport />} />,
  },

  {
    path: "/amrabad-not-generated-report",
    element: <ProtectedRoute element={<AmarabadNotGeneratedReport />} />,
  },

  {
    path: "/amrabad-view-track-order",
    element: <ProtectedRoute element={<AmarabadViewTrackOrder />} />,
  },

  {
    path: "/amrabad-not-generated-view-track-order",
    element: (
      <ProtectedRoute element={<AmarabadNotGeneratedViewTrackOrder />} />
    ),
  },

  {
    path: "/amrabad-gateway-view-track-order",
    element: <ProtectedRoute element={<AmarabadGatewayViewTrackOrder />} />,
  },

  {
    path: "/amrabad-successful-view-track-order",
    element: <ProtectedRoute element={<AmarabadSuccessViewTrackOrder />} />,
  },

  {
    path: "/amrabad-uncategorized-view-track-order",
    element: (
      <ProtectedRoute element={<AmarabadUncategorizedViewTrackOrder />} />
    ),
  },
  // create pos user
  {
    path: "/pos-admin",
    element: <ProtectedRoute element={<PosMain />} />,
  },

  // group details
  {
    path: "/group-details",
    element: <ProtectedRoute element={<MainGroupDetails />} />,
  },
  // Language masters
  {
    path: "/add-language",
    element: <ProtectedRoute element={<MainLanguage />} />,
  },
  // create banner
  {
    path: "/banner",
    element: <ProtectedRoute element={<MainBannerCreation />} />,
  },
  {
    path: "/institutional-discount",
    element: <ProtectedRoute element={<InstitutionalDiscount />} />,
  },
  {
    path: "/android-ios-entries",
    element: <ProtectedRoute element={<AndroidIosForm />} />,
  },
  //intercity
  {
    path: "/intercity-consolidated-report",
    element: <ProtectedRoute element={<IntercityConsolidatedReport />} />,
  },
  {
    path: "/intercity-individual-report",
    element: <ProtectedRoute element={<IntercityIndividualReport />} />,
  },
  {
    path: "/intercity-total-transaction",
    element: <ProtectedRoute element={<MainIntercityTotalTransaction />} />,
  },

  {
    path: "/intercity-failed-other-reason",
    element: <ProtectedRoute element={<IntercityFailedOtherReason />} />,
  },
  {
    path: "/intercity-failed-other-reasons-report",
    element: <ProtectedRoute element={<IntercityFailedOtherReasonReport />} />,
  },
  {
    path: "/intercity-failed-gateway",
    element: <ProtectedRoute element={<IntercityFailedGateway />} />,
  },

  {
    path: "/intercity-failed-gateway-report",
    element: <ProtectedRoute element={<IntercityFailedGatewayReport />} />,
  },
  {
    path: "/intercity-not-generated",
    element: <ProtectedRoute element={<IntercityNotGenerated />} />,
  },

  {
    path: "/intercity-not-generated-report",
    element: <ProtectedRoute element={<IntercityNotGeneratedReport />} />,
  },
  {
    path: "/intercity-total-report",
    element: <ProtectedRoute element={<IntercityTotalReport />} />,
  },
  {
    path: "/intercity-refund-report",
    element: (
      <ProtectedRoute element={<MainIntercityRefundTransactionReport />} />
    ),
  },
  {
    path: "/intercity-refund-inner-report",
    element: <ProtectedRoute element={<IntercityRefundTransactionsReport />} />,
  },
  {
    path: "/intercity-settlement-summary-report",
    element: <ProtectedRoute element={<MainIntercitySettlementReport />} />,
  },
  {
    path: "/intercity-settlement-summary-inner-report",
    element: <ProtectedRoute element={<IntercitySettlementReport />} />,
  },

  {
    path: "/intercity-user-report",
    element: <ProtectedRoute element={<IntercityUserReport />} />,
  },
  {
    path: "/intercity-user-detailed-report",
    element: <ProtectedRoute element={<IntercityUserDetailedReport />} />,
  },
  {
    path: "/intercity-user-transactions-order-tracker",
    element: <ProtectedRoute element={<IntercityUserTrackOrder />} />,
  },

  //intercity admin routes
  {
    path: "/intercity-ticket-view-details",
    element: <ProtectedRoute element={<IntercityTicketView />} />,
  },
  {
    path: "/intercity-payment-transactions",
    element: (
      <ProtectedRoute element={<IntercityPaymentTransactionsReport />} />
    ),
  },
  {
    path: "/intercity-total-transactions-order-tracker",
    element: (
      <ProtectedRoute element={<IntercityTotalTransactionTrackOrder />} />
    ),
  },

  {
    path: "/intercity-payment-transactions",
    element: (
      <ProtectedRoute element={<IntercityPaymentTransactionsReport />} />
    ),
  },

  // current bookings reports
  {
    path: "/current-consolidated-report",
    element: <ProtectedRoute element={<CurrentConsolidatedReport />} />,
  },
  {
    path: "/current-individual-report",
    element: <ProtectedRoute element={<CurrentIndividualReport />} />,
  },
  {
    path: "/current-payment-transactions",
    element: (
      <ProtectedRoute element={<CurrentPaymentTransactionsReport />} />
    ),
  },
  {
    path: "/current-refund-report",
    element: (
      <ProtectedRoute element={<CurrentRefundTransactionsReport />} />
    ),
  },
  // city bus reports
  {
    path: "/city-bus-consolidated-report",
    element: (
      <ProtectedRoute element={<CityBusConsolidatedReport />} />
    ),
  },
  {
    path: "/city-bus-individual-report",
    element: (
      <ProtectedRoute element={<CityBusIndividualReport />} />
    ),
  },
  {
    path: "/city-bus-payment-transactions",
    element: (
      <ProtectedRoute element={<CityBusPaymentTransactionsReport />} />
    ),
  },
  {
    path: "/city-bus-refund-report",
    element: (
      <ProtectedRoute element={<CityBusRefundTransactionsReport />} />
    ),
  },
  // NZP Reports
  {
    path: "/nzp-day-wise-booking-report",
    element: <ProtectedRoute element={<DayWiseBookingReport />} />,
  },
  {
    path: "/nzp-ticket-bookings-transaction-report",
    element: <ProtectedRoute element={<TicketBookingsTransactionReport />} />,
  },
  {
    path: "/nzp-desk-wise-booking-report",
    element: <ProtectedRoute element={<DeskWiseBookingReport />} />,
  },

  //intercity admin routes
  {
    path: "/intercity-ticket-view-details/:id",
    element: <ProtectedRoute element={<IntercityTicketView />} />,
  },
  {
    path: "/current-ticket-view-details/:id",
    element: <ProtectedRoute element={<IntercityTicketView />} />,
  },
  {
    path: "/city-bus-ticket-view-details/:id",
    element: <ProtectedRoute element={<IntercityTicketView />} />,
  },
  {
    path: "/walkers-pass-report",
    element: <ProtectedRoute element={<WalkersPassReport />} />,
  },
  {
    path: "/walkers-pass-summary-report",
    element: <ProtectedRoute element={<WalkersPassSummaryreport />} />,
  },
];
