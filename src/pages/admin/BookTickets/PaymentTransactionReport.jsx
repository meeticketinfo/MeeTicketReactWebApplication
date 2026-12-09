import React, { useCallback, useEffect, useMemo, useState } from "react";
import AdminLayout from "../../../layouts/AdminLayout";
import AgGridTable from "../../../components/tables/AgGridTable";
import { Formik, Form, Field, ErrorMessage } from "formik";
import {
  formatToStandardDate,
  getCurrentDate,
} from "../../../utils/TypographyHelper";
import { useBookingsStore } from "../../../store/masters/bookingsStore";
import { useEntityTypesStore } from "../../../store/masters/entityTypesStore";
import { useDepartmentTypesStore } from "../../../store/masters/departmentTypesStore";
import Select from "react-select";
import { HiArrowPathRoundedSquare } from "react-icons/hi2";
import { ImTicket } from "react-icons/im";
import { GrTicket } from "react-icons/gr";
import PopupModal from "../../../components/utils/popup_modal/PopupModal";
import Swal from "sweetalert2";
import Tippy from "@tippyjs/react";
import { Link } from "react-router-dom";
import useAuthStore from "../../../store/authStore";
import { useParkStore } from "../../../store/masters/parksStore";
import ForestDeptDepartmentSync from "../../../components/common/ForestDeptDepartmentSync";
import { ROLE_PARKS_ADMIN } from "../../../constants/permissions";
import { TEST_ZOO_PARK_ID } from "../../../constants/appConfig";
import { sortRowsByDateAsc } from "../../../utils/Helper";

// Leading apostrophe is consumed by the existing Excel export and is not shown.
const mobileValueForExport = (value) => {
  const text = String(value);
  return text.startsWith("'") ? text : `'${text}`;
};

const displayMobileNumber = (value) => String(value ?? "").replace(/^'/, "");

function PaymentTransactionReport() {
  const userObject = JSON.parse(localStorage.getItem("PaymentTransactions"));

  const [openModal, setOpenModal] = useState(false);
  const [reGenerateData, setreGenerateData] = useState(null);
  const [isUpi, setisUpi] = useState(null);
  // console.log("reGenerateData", reGenerateData);
  const [verifyData, setVerifyData] = useState("");
  const [ReGenerateOrderId, setReGenerateOrderId] = useState("");
  const [openVerifyModal, setOpenVerifyModal] = useState(false);
  const [isBookingDate, setIsBookingDate] = useState(false);
  const {
    isTransactionPaymentReportsLoading,
    allTransactionPaymentReports,
    fetchPaymentTransactions,
    FetchReGenerateTicket,
    isReGenerateTicketLoading,
    FetchVerifyTicket,
    isVerifyTicketLoading,
    setPaymentTransactionNAvigate,
    PaymentTransactionNAvigate,
  } = useBookingsStore();

  const {
    allParks,
    fetchAllParks,
  } = useParkStore();
  const { roleDetails, decodedTokenData } = useAuthStore();

  const role = roleDetails?.name;
  const parkId = decodedTokenData?.data?.ParkId;
  const isTestZooPark = parkId === TEST_ZOO_PARK_ID;

  const { allEntityTypes, fetchAllEntityTypes } = useEntityTypesStore();
  const { allDepartmentTypes, fetchAllDepartmentTypes } =
    useDepartmentTypesStore();
  const forestDepartment = allDepartmentTypes?.find(
    (dept) => dept.isActive && dept.departmentName === "Forest Department"
  );
  const forestDepartmentId =
    role === "Role_ForestDeptAdmin" ? forestDepartment?.departmentId : undefined;

  const initialValues = {
    fromDate: userObject?.startDate || getCurrentDate(),
    toDate: userObject?.endDate || getCurrentDate(),
    typeOfBooking: userObject?.currentTransactionStatus || "",
    phoneNumber: userObject?.phoneNumber || "",
    entityId: userObject?.entityTypeId || null,
    departmentId: userObject?.departmentId || null,
    parkId: userObject?.parkId || null,
  };

  useEffect(() => {
    fetchAllEntityTypes();
    fetchAllParks();
    if (role === "ROLE_SUPERADMIN") {
      fetchAllDepartmentTypes();
    } else if (role === "Role_ForestDeptAdmin") {
      fetchAllDepartmentTypes();
    }
  }, []);

  useEffect(() => {
    if (role === "Role_ForestDeptAdmin") {
      if (
        forestDepartmentId === null ||
        forestDepartmentId === undefined ||
        forestDepartmentId === ""
      ) {
        return;
      }
    }
    fetchPaymentTransactions({
      startDate: userObject?.startDate || getCurrentDate(),
      endDate: userObject?.endDate || getCurrentDate(),
      currentTransactionStatus: userObject?.currentTransactionStatus || null,
      phoneNumber: userObject?.phoneNumber || null,
      departmentId:
        role === "Role_ForestDeptAdmin"
          ? forestDepartmentId
          : userObject?.entityTypeId || null,
      entityTypeId: userObject?.departmentId || null,
      parkId: userObject?.parkId || null,
    });
  }, [fetchPaymentTransactions, forestDepartmentId]);

  const onSubmit = (values, { resetForm }) => {
    fetchPaymentTransactions({
      startDate: !isBookingDate ? values.fromDate : null,
      endDate: !isBookingDate ? values.toDate : null,
      bookingDateFrom: isBookingDate ? values.fromDate : null,
      bookingDateTo: isBookingDate ? values.toDate : null,
      departmentId: values.departmentId,
      entityTypeId: values.entityId,
      currentTransactionStatus: values.typeOfBooking
        ? values.typeOfBooking
        : null,
      phoneNumber: values.phoneNumber ? values.phoneNumber : null,
      parkId: values.parkId || null,
    });
    localStorage.setItem(
      "PaymentTransactions",
      JSON.stringify({
        startDate: values.fromDate,
        endDate: values.toDate,
        departmentId: values.departmentId,
        entityTypeId: values.entityId,
        currentTransactionStatus: values.typeOfBooking
          ? values.typeOfBooking
          : null,
        phoneNumber: values.phoneNumber ? values.phoneNumber : null,
        parkId: values.parkId || null,
      })
    );
  };

  const isTotalRow = (params) =>
    params?.node?.rowPinned === "bottom" || params?.data?.isTotal;

  const getPagePinnedBottomRowData = useCallback((displayedRows) => {
    const rows = displayedRows || [];
    return [
      {
        isTotal: true,
        transactionId: "Total",
        confirmedTxnAmount: rows.reduce(
          (sum, row) => sum + (Number(row.confirmedTxnAmount) || 0),
          0,
        ),
      },
    ];
  }, []);

  // Test Zoo Park only: oldest → newest by Created / Payment Date & Time
  const tableRowData = useMemo(() => {
    const rows = allTransactionPaymentReports || [];
    return isTestZooPark ? sortRowsByDateAsc(rows, "createdDate") : rows;
  }, [allTransactionPaymentReports, isTestZooPark]);

  const [columnDefs] = useState([
    {
      headerName: "S.No",
      valueGetter: (params) => {
        if (isTotalRow(params)) return "";
        return params.node.rowIndex + 1;
      },
      minWidth: 80,
      maxWidth: 80,
      headerClass: "text-blue-v2",
    },
    {
      field: "transactionId",
      headerName: "Transaction ID",
      headerClass: "text-blue-v2",
      valueFormatter: (params) => {
        if (isTotalRow(params)) return "Total";
        return params.value || "N/A";
      },
      cellStyle: (params) =>
        isTotalRow(params) ? { fontWeight: "bold" } : null,
    },
    {
      field: "departmentName",
      headerName: "Department",
      flex: 1,
      minWidth: 100,
      headerClass: "text-blue-v2",
      valueFormatter: (params) => {
        if (isTotalRow(params)) return "";
        return params.value ? params.value : "N/A";
      },
    },
    {
      field: "entityTypeName",
      headerName: "Location category",
      // flex: 1,
      headerClass: "text-blue-v2",
      valueFormatter: (params) => {
        if (isTotalRow(params)) return "";
        return params.value ? params.value : "N/A";
      },
    },
      {
      field: "parkName",
      headerName: "Location",
      // flex: 1,
      headerClass: "text-blue-v2",
      valueFormatter: (params) => {
        if (isTotalRow(params)) return "";
        return params.value ? params.value : "N/A";
      },
    },
    {
      field: "orderId",
      headerName: "Order ID",
      headerClass: "text-blue-v2",
      valueFormatter: (params) => {
        if (isTotalRow(params)) return "";
        return params.value || "N/A";
      },
    },
    {
      field: "phonE_NUMBER",
      headerName: "Mobile No.",
      maxWidth: "110",
      headerClass: "text-blue-v2",
      valueGetter: (params) => {
        if (isTotalRow(params)) return "";
        const value = params.data?.phonE_NUMBER;
        if (value === null || value === undefined || String(value).trim() === "") {
          return "";
        }
        return mobileValueForExport(value);
      },
      valueFormatter: (params) => {
        if (isTotalRow(params)) return "";
        const value = displayMobileNumber(params.value);
        return !value || value.trim() === "" ? "N/A" : value;
      },
    },
    {
      field: "confirmedTxnAmount",
      headerName: "Amount Initiated",
      maxWidth: "140",
      headerClass: "text-blue-v2",
      valueFormatter: (params) => {
        if (isTotalRow(params)) return Number(params.value) || 0;
        return params.value || "N/A";
      },
      cellStyle: (params) =>
        isTotalRow(params) ? { fontWeight: "bold" } : null,
    },
    {
      field: "createdDate",
      headerName: "Payment Date",
      maxWidth: "130",
      headerClass: "text-blue-v2",
      valueFormatter: (params) => {
        if (isTotalRow(params)) return "";
        return formatToStandardDate(params.value) || "N/A";
      },
    },
    {
      field: "currentTransactionStatus",
      headerName: "Payment Status",
      maxWidth: "140",
      headerClass: "text-blue-v2",
      valueFormatter: (params) => {
        if (isTotalRow(params)) return "";
        return params.value || "N/A";
      },
    },
    {
      field: "refundStatus",
      headerName: "Refund Status",
      maxWidth: "130",
      headerClass: "text-blue-v2",
      valueFormatter: (params) => {
        if (isTotalRow(params)) return "";
        return params.value || "N/A";
      },
    },
    {
      field: "resultStatus",
      headerName: "Confirmed Status",
      maxWidth: "150",
      headerClass: "text-blue-v2",
      valueFormatter: (params) => {
        if (isTotalRow(params)) return "";
        return params.value || "N/A";
      },
    },
    
    {
      field: "refundResponseDateTime",
      headerName: "Refund Date",
      maxWidth: "180",
      headerClass: "text-blue-v2",
      valueFormatter: (params) => {
        if (isTotalRow(params) || !params.value) return isTotalRow(params) ? "" : "N/A";
        const date = new Date(params.value);
        return date.toLocaleString("en-US", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        });
      },
    },
    {
      field: "isPaymentTransaction",
      headerName: " Status",
      maxWidth: "100",
      headerClass: "text-blue-v2",
      cellRenderer: (params) => {
        if (isTotalRow(params)) return "";
        return (
        <div style={{ display: "flex align-center", gap: "0.5rem" }}>
          <span className="text-blue-v2">
            {params.data.isPaymentTransaction ? "UPI" : "POS"}
          </span>
        </div>
        );
      },
    },
    {
      field: "Re-generateTicket",
      headerName: "Verify Ticket",
      maxWidth: 140,
      headerClass: "text-blue-v2",
      hide:[ROLE_PARKS_ADMIN].includes(role),
      cellRenderer: (params) => {
        if (isTotalRow(params)) return "";
        const isDisabled =
          params.data.resultStatus === "TXN_SUCCESS" ||
          params.data.isTicketGenerated;
        return (
          <div className="flex justify-center mt-1">
            <button
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-all duration-200 ${
                isDisabled
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-blue-v2 text-white hover:bg-blue-v1"
              }`}
              onClick={() => {
                if (!isDisabled) {
                  setVerifyData(params.data.orderId);
                  setOpenVerifyModal(true);
                  setisUpi(params.data.isPaymentTransaction);
                }
              }}
              disabled={isDisabled}
            >
              Verify Status
            </button>
          </div>
        );
      },
    },
    {
      field: "Re-generateTicket",
      headerName: "Generate Ticket",
      maxWidth: 160,
      hide:[ROLE_PARKS_ADMIN].includes(role),
      headerClass: "text-blue-v2",
      cellRenderer: (params) => {
        if (isTotalRow(params)) return "";
        const isDisabled = (params.data.isTicketGenerated)||(params.data.isTimeExpired);

        return (
          <div className="flex justify-center">
            <button
              className={`px-6 py-1.5 mt-1 text-sm font-semibold rounded-md transition-all duration-200 ${
                isDisabled
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-blue-v2 text-white hover:bg-blue-v1"
              }`}
              onClick={() => {
                if (!isDisabled) {
                  setOpenModal(true);
                  setreGenerateData(params.data.requestDto);
                  setReGenerateOrderId(params.data.orderId);
                  setisUpi(params.data.isPaymentTransaction);
                }
              }}
              disabled={isDisabled}
            >
              Generate Ticket
            </button>
          </div>
        );
      },
    },
    {
      field: "actions",
      headerName: "Actions",
      headerClass: "text-blue-v2",
      flex: 1,
      cellRenderer: (params) => {
        if (isTotalRow(params)) return "";
        const isDisabled = params.data.isTicketGenerated !== true;

        return (
          <div className="flex justify-center">
            <Link
              to={`/entity-bookings/view-details/${params.data?.bookingId}`}
              className={`px-4 py-2 text-sm font-semibold rounded-md transition-all duration-200 ${
                isDisabled
                  ? "bg-gray-200 text-gray-500 cursor-not-allowed pointer-events-none"
                  : "bg-blue-v2 text-white hover:bg-blue-700"
              }`}
              onClick={() => {
                setPaymentTransactionNAvigate(true);
              }}
            >
              View Booking
            </Link>
          </div>
        );
      },
    },
  ]);

  const handleReGenerateTicket = async () => {
    const requestData = JSON.parse(reGenerateData);

    const WithTransactionId = {
      ...requestData,
      TransactionId: requestData?.TransactionId || ReGenerateOrderId, // Only set if it doesn't exist
    };

    const WithPosId = {
      ...requestData,
      posOrderId: requestData?.posOrderId || ReGenerateOrderId, // Only set if it doesn't exist
    };

    const Finaldata = isUpi ? WithTransactionId : WithPosId;

    // console.log(requestData);

    try {
      const res = await FetchReGenerateTicket(Finaldata);

      // console.log(res);
      if (res.response.data.status == 200) {
        setOpenModal(false);
        Swal.fire({
          html: `Ticket Re-generated Succesusfully`,
          confirmButtonText: "OK",
          width: "360px",
          icon: "success",
          customClass: {
            confirmButton: "swal-custom-btn",
            popup: "elegant-swal-popup",
            icon: "small-swal-icon",
          },
          timer: 2000,
          showConfirmButton: false,
        });
      } else {
        setOpenModal(false);
        Swal.fire({
          html: `<div style="font-size: 15px; color: #4B5563; padding-top: 5px;">
           ${res.response.data.message}
         </div>`,
          icon: "info",
          confirmButtonText: "OK",
          width: "360px",
          customClass: {
            popup: "elegant-swal-popup",
            icon: "elegant-swal-icon",
          },
        });
      }
    } catch (err) {
      // console.log("err",err)
      setOpenModal(false);
      Swal.fire({
        title: "Failed!",
        text: `Regeneration failed. Please try again.`,
        icon: "error",
        confirmButtonText: "OK",
      });
    } finally {
      // Delay API call to ensure SweetAlert has closed
      setTimeout(() => {
        fetchPaymentTransactions({
          currentTransactionStatus:
            userObject?.currentTransactionStatus || null,
          departmentId: userObject?.departmentId || null,
          endDate: !isBookingDate ? userObject?.endDate : null,
          entityTypeId: userObject?.entityTypeId || null,
          phoneNumber: userObject?.phoneNumber || null,
          startDate: !isBookingDate ? userObject?.startDate : null,
          bookingDateFrom: isBookingDate ? userObject?.fromDate : null,
          bookingDateTo: isBookingDate ? userObject?.toDate : null,
          parkId: userObject?.parkId || null,
        });
      }, 2100); // Wait a bit for the modal to close before calling the API
    }
  };

  const handleVerifyTicket = async () => {
    console.log("isUpi", isUpi);
    try {
      const res = await FetchVerifyTicket(verifyData, isUpi);
      // console.log("API Response:", res);

      if (res.response?.data?.status === 200) {
        setOpenVerifyModal(false);
        const resultMsg = isUpi
          ? res.response?.data?.data?.resultMsg
          : res.response?.data?.message;

        Swal.fire({
          title: "Success!",

          html: `<div style="font-size: 15px; color: #4B5563; padding-top: 5px;">
           ${resultMsg}
         </div>`,

          confirmButtonText: "OK",
          icon: "success",
          customClass: {
            confirmButton: "swal-custom-btn",
            popup: "elegant-swal-popup",
            icon: "small-swal-icon",
          },
          timer: 2000,
          width: "360px",
          showConfirmButton: false,
        });
      } else {
        setOpenVerifyModal(false);
        Swal.fire({
          // title: "Oops!",
          html: `<div style="font-size: 15px; color: #4B5563; padding-top: 5px;">
           ${res.response?.data?.data?.resultMsg || res.response?.data?.message}
         </div>`,
          icon: "info",
          width: "360px",

          customClass: {
            popup: "custom-swal-popup",
            confirmButton: "swal-custom-btn",
            icon: "small-swal-icon",
          },
          confirmButtonText: "OK",
          background: "#ffffff",
        });
      }
    } catch (err) {
      console.error("Error during verify:", err);
      setOpenVerifyModal(false);
      Swal.fire({
        title: "Failed!",
        text: `Verify failed. Please try again.`,
        icon: "error",
        confirmButtonText: "OK",
      });
    } finally {
      // Delay API call to ensure SweetAlert has closed
      setTimeout(() => {
        fetchPaymentTransactions({
          currentTransactionStatus:
            userObject?.currentTransactionStatus || null,
          departmentId: userObject?.departmentId || null,
          endDate: !isBookingDate ? userObject?.endDate : null,
          entityTypeId: userObject?.entityTypeId || null,
          phoneNumber: userObject?.phoneNumber || null,
          startDate: !isBookingDate ? userObject?.startDate : null,
          bookingDateFrom: isBookingDate ? userObject?.fromDate : null,
          bookingDateTo: isBookingDate ? userObject?.toDate : null,
          parkId: userObject?.parkId || null,
        });
      }, 2100); // Wait a bit for the modal to close before calling the API
    }
  };

  return (
    <AdminLayout>
      <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-9xl mx-auto">
        <div className="sm:flex sm:justify-between sm:items-center mb-2">
          <div className="mb-4 sm:mb-0">
            <h1 className="text-2xl md:text-10xl text-gray-600 dark:text-gray-100 font-bold">
              Payment Transactions
            </h1>
          </div>

          <div className="grid grid-flow-col sm:auto-cols-max justify-start sm:justify-end gap-2"></div>
        </div>
        <div className="mb-8">
          <Formik initialValues={initialValues} onSubmit={onSubmit}>
            {({ values, setFieldValue, setValues }) => (
              <Form className="grid grid-cols-1 md:grid-cols-5 gap-3 py-3">
                <ForestDeptDepartmentSync
                  role={role}
                  forestDepartmentId={forestDepartmentId}
                  setFieldValue={setFieldValue}
                />   
                <div>
                  <label className="block text-xs font-medium text-gray-700">Booking/Purchase Date</label>
                  <select 
                    onChange={(e) => {
                      setIsBookingDate(e.target.value === "true");
                    }}
                    name="bookingDate"
                    className="mt-1 block w-full px-2 py-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white text-sm"
                  >
                    <option value="false">Purchase Date</option>
                    <option value="true">Booking Date</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="fromDate"
                    className="block text-xs font-medium text-gray-700"
                  >
                    From Date
                  </label>
                  <Field
                    type="date"
                    name="fromDate"
                    className={`mt-1 block w-full px-2 py-1 border
                  border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white text-sm`}
                    // min={getCurrentDate()}
                    onChange={(e) => {
                      const fromDateValue = e.target.value;
                      setFieldValue("fromDate", fromDateValue);
                      if (new Date(fromDateValue) > new Date(values.toDate)) {
                        // Automatically update toDate if it's earlier than fromDate
                        setFieldValue("toDate", fromDateValue);
                      }
                    }}
                  />
                </div>
                <div>
                  <label
                    htmlFor="toDate"
                    className="block text-xs font-medium text-gray-700"
                  >
                    To Date
                  </label>
                  <Field
                    type="date"
                    name="toDate"
                    className={`mt-1 block w-full px-2 py-1 border
                     border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white text-sm`}
                    min={values.fromDate || getCurrentDate()}
                    onChange={(e) => {
                      const toDateValue = e.target.value;
                      setFieldValue("toDate", toDateValue);
                    }}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700">
                    Payment Status
                  </label>
                  <Select
                    name="typeOfBooking"
                    className="mt-[4px] text-sm"
                    options={[
                      { value: "", label: "Select Payment Status" },
                      { value: "INITIATE", label: "Initiate" },
                      { value: "INPROCESS", label: "In Process" },
                      { value: "CONFIRMED", label: "Confirmed" },
                      { value: "FAILED", label: "Failed" },
                    ]}
                    onChange={(selectedOption) =>
                      setFieldValue("typeOfBooking", selectedOption?.value || "")
                    }
                    placeholder="Payment Status"
                    classNamePrefix="react-select"
                    styles={{
                      control: (base) => ({
                        ...base,
                        outline: "none",
                        boxShadow: "none",
                        borderColor: "#ced4da",
                        borderRadius: "6px",
                        height: "30px",
                        minHeight: "33px",
                      }),

                      menu: (base) => ({
                        ...base,
                        // padding: "4px 0",
                      }),
                      option: (base, { isFocused }) => ({
                        ...base,
                        fontSize: "0.775rem",
                        backgroundColor: isFocused ? "#F8F8F8" : "white",
                        color: isFocused ? "#0C3771" : "#000",
                        cursor: "pointer",
                      }),
                    }}
                  />
                </div>
                <div>
                  <label
                    htmlFor="phoneNumber"
                    className="block text-xs font-medium text-gray-700"
                  >
                    Phone Number
                  </label>
                  <Field
                    type="text"
                    maxLength="10"
                    name="phoneNumber"
                    className={`mt-1 block w-full px-2 py-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-sm`}
                    placeholder="Enter phone number"
                    onKeyPress={(e) => {
                      if (!/^\d$/.test(e.key)) {
                        e.preventDefault(); // Prevent non-numeric characters
                      }
                    }}
                  />
                </div>
                {/* department */}
                {(role === "ROLE_SUPERADMIN" ||
                  role === "Role_ForestDeptAdmin") && (
                  <div>
                    <label className="block text-xs font-medium text-gray-700">
                      Department
                    </label>

                    <Select
                      name="departmentId"
                      value={
                        allDepartmentTypes
                          ?.filter((dept) => dept.isActive)
                          .map((dept) => ({
                            value: dept.departmentId,
                            label: dept.departmentName,
                          }))
                          .find(
                            (option) =>
                              option.value ===
                              (role === "Role_ForestDeptAdmin"
                                ? forestDepartmentId
                                : values.departmentId)
                          ) || null
                      }
                      options={allDepartmentTypes
                        ?.filter((dept) => dept.isActive)
                        .map((dept) => ({
                          value: dept.departmentId,
                          label: dept.departmentName,
                        }))}
                      onChange={(selectedOption) =>
                        setFieldValue(
                          "departmentId",
                          selectedOption?.value || null
                        )
                      }
                      isDisabled={role === "Role_ForestDeptAdmin"}
                      isClearable={role !== "Role_ForestDeptAdmin"}
                      placeholder="Department"
                      className="mt-[4px] text-sm"
                      classNamePrefix="react-select"
                      styles={{
                        control: (base) => ({
                          ...base,
                          outline: "none",
                          boxShadow: "none",
                          borderColor: "#ced4da",
                          borderRadius: "6px",
                          height: "30px",
                          minHeight: "33px",
                        }),

                        menu: (base) => ({
                          ...base,
                          // padding: "4px 0",
                        }),
                        option: (base, { isFocused }) => ({
                          ...base,
                          fontSize: "0.775rem",
                          backgroundColor: isFocused ? "#F8F8F8" : "white",
                          color: isFocused ? "#0C3771" : "#000",
                          cursor: "pointer",
                        }),
                      }}
                    />
                  </div>
                )}
                {/* location category */}
                <div>
                  <label className="block text-xs font-medium text-gray-700">
                    Location Category
                  </label>

                  <Select
                    name="entityId"
                    value={
                      allEntityTypes
                        ?.filter((dept) => dept.isActive)
                        .map((dept) => ({
                          value: dept.entityTypeId,
                          label: dept.entityTypeName,
                        }))
                        .find((option) => option.value === values.entityId) ||
                      null // Use values.entityId
                    }
                    options={allEntityTypes
                      ?.filter((entity) => entity.isActive)
                      .map((entity) => ({
                        value: entity.entityTypeId,
                        label: entity.entityTypeName,
                      }))}
                    onChange={(selectedOption) =>
                      setFieldValue("entityId", selectedOption?.value || null)
                    }
                    isClearable
                    placeholder="Location Category"
                    className="mt-[4px] text-sm"
                    classNamePrefix="react-select"
                    styles={{
                      control: (base) => ({
                        ...base,
                        outline: "none",
                        boxShadow: "none",
                        borderColor: "#ced4da",
                        borderRadius: "6px",
                        height: "30px",
                        minHeight: "33px",
                      }),

                      menu: (base) => ({
                        ...base,
                        // padding: "4px 0",
                      }),
                      option: (base, { isFocused }) => ({
                        ...base,
                        fontSize: "0.775rem",
                        backgroundColor: isFocused ? "#F8F8F8" : "white",
                        color: isFocused ? "#0C3771" : "#6D7072",
                        cursor: "pointer",
                      }),
                    }}
                  />
                </div>
                {/* location */}
                <div>
                  <label className="block text-xs font-medium text-gray-700">
                    Location
                  </label>

                  <Select
                    name="parkId"
                    value={
                      allParks
                        ?.filter((park) => park.isActive)
                        .map((park) => ({
                          value: park.id,
                          label: park.name,
                        }))
                        .find((option) => option.value === values.parkId) ||
                      null
                    }
                    options={allParks
                      ?.filter((park) => park.isActive)
                      .map((park) => ({
                        value: park.id,
                        label: park.name,
                      }))}
                    onChange={(selectedOption) =>
                      setFieldValue("parkId", selectedOption?.value || "")
                    }
                    isClearable
                    placeholder="Location"
                    className="mt-[4px] text-sm"
                    classNamePrefix="react-select"
                    styles={{
                      control: (base) => ({
                        ...base,
                        outline: "none",
                        boxShadow: "none",
                        borderColor: "#ced4da",
                        borderRadius: "6px",
                        height: "30px",
                        minHeight: "33px",
                      }),

                      menu: (base) => ({
                        ...base,
                        // padding: "4px 0",
                      }),
                      option: (base, { isFocused }) => ({
                        ...base,
                        fontSize: "0.775rem",
                        backgroundColor: isFocused ? "#F8F8F8" : "white",
                        color: isFocused ? "#0C3771" : "#6D7072",
                        cursor: "pointer",
                      }),
                    }}
                  />
                </div>
                <div className="flex items-end gap-2">
                  <button
                    type="submit"
                    className="bg-green-700 text-xs text-white rounded-lg  px-3 py-1.5 hover:bg-gray-100 hover:text-green-700 border border-green-700 hover:border-green-700 "
                    // disabled={isFetchAllMetroSummaryReportsLoading}
                  >
                    Search
                  </button>
                  <button
                    type="button"
                    className="bg-green-700 text-xs text-white rounded-lg  px-3 py-1.5 hover:bg-gray-100 hover:text-green-700 border border-green-700 hover:border-green-700 "
                    // disabled={isFetchAllMetroSummaryReportsLoading}
                    onClick={() => {
                      localStorage.removeItem("PaymentTransactions");
                      setValues({
                        fromDate: getCurrentDate(),
                        toDate: getCurrentDate(),
                        typeOfBooking: "",
                        phoneNumber: "",
                        entityId: null,
                        departmentId: null,
                      });
                      fetchPaymentTransactions({
                        startDate: getCurrentDate(),
                        endDate: getCurrentDate(),
                      });
                      setIsBookingDate(false);
                    }}
                  >
                    Reset
                  </button>
                </div>
              </Form>
            )}
          </Formik>
          <AgGridTable
            ExportName="Payment Transactions"
            isFetchLoading={isTransactionPaymentReportsLoading}
            rowData={tableRowData}
            columnDefs={columnDefs}
            getPagePinnedBottomRowData={getPagePinnedBottomRowData}
            // onPageChange={handlePageChange}
            // totalRecords={totalEntityBookingRecords}
            enableAdvancedFilter={true}
            defaultPageSize500={isTestZooPark}
          />
        </div>
        <PopupModal
          popupModalId="first-modal"
          isOpen={openModal}
          onClose={() => setOpenModal(false)}
          size="small"
          overlayClassName="bg-gray-800 bg-opacity-60"
          contentClassName="bg-white"
          defaultBodyPadding={true}
        >
          <div className="px-10 py-14">
            <h1 className="text-blue-v1 font-semibold">
              Are you sure you want to regenerate the ticket for this booking?
            </h1>

            <div className="flex justify-center gap-8 mt-4 z-30">
              <button
                onClick={async () => {
                  await handleReGenerateTicket();
                }}
                className="bg-blue-v1 hover:bg-blue-v2 text-white px-3 py-1 shadow-md rounded-md"
              >
                {isReGenerateTicketLoading ? (
                  <span className="px-8">
                    <l-tailspin
                      size="15"
                      stroke="5"
                      speed="0.9"
                      color="white"
                    ></l-tailspin>
                  </span>
                ) : (
                  "Proceed"
                )}
              </button>

              <button
                onClick={() => setOpenModal(false)}
                className="bg-blue-v1 hover:bg-blue-v2 text-white px-5 py-1 shadow-md rounded-md"
              >
                Deny
              </button>
            </div>
          </div>
        </PopupModal>
        {/* verify */}
        <PopupModal
          popupModalId="first-modal"
          isOpen={openVerifyModal}
          onClose={() => setOpenVerifyModal(false)}
          size="small"
          overlayClassName="bg-gray-800 bg-opacity-60"
          contentClassName="bg-white"
          defaultBodyPadding={true}
        >
          <div className="px-10 py-14">
            <h1 className="text-blue-v1 font-semibold">
              Are you sure you want to Verify the ticket status for this
              booking?
            </h1>

            <div className="flex justify-center gap-8 mt-4 z-30">
              <button
                onClick={async () => {
                  await handleVerifyTicket();
                }}
                className="bg-blue-v1 hover:bg-blue-v2 text-white px-3 py-1 shadow-md rounded-md"
              >
                {isVerifyTicketLoading ? (
                  <span className="px-8">
                    <l-tailspin
                      size="15"
                      stroke="5"
                      speed="0.9"
                      color="white"
                    ></l-tailspin>
                  </span>
                ) : (
                  "Proceed"
                )}
              </button>

              <button
                onClick={() => setOpenVerifyModal(false)}
                className="bg-blue-v1 hover:bg-blue-v2 text-white px-5 py-1 shadow-md rounded-md"
              >
                Deny
              </button>
            </div>
          </div>
        </PopupModal>
      </div>
    </AdminLayout>
  );
}

export default PaymentTransactionReport;
