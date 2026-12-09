import React, { useCallback, useEffect, useMemo, useState } from "react";
import AgGridTable from "../../../components/tables/AgGridTable";
import { Field, Form, Formik } from "formik";
import {
  formatToStandardDate,
  getCurrentDate,
} from "../../../utils/TypographyHelper";
import { useBookingsStore } from "../../../store/masters/bookingsStore";
import { NavLink } from "react-router-dom";
import { useEntityTypesStore } from "../../../store/masters/entityTypesStore";
import Select from "react-select";
import { useDepartmentTypesStore } from "../../../store/masters/departmentTypesStore";
import useAuthStore from "../../../store/authStore";
import { useParkStore } from "../../../store/masters/parksStore";
import ForestDeptDepartmentSync from "../../../components/common/ForestDeptDepartmentSync";
import { TEST_ZOO_PARK_ID } from "../../../constants/appConfig";
import { sortRowsByDateAsc } from "../../../utils/Helper";

// Leading apostrophe is consumed by the existing Excel export and is not shown.
const mobileValueForExport = (value) => {
  const text = String(value);
  return text.startsWith("'") ? text : `'${text}`;
};

const displayMobileNumber = (value) => String(value ?? "").replace(/^'/, "");

function CompletedBookingsReportList() {
  const { roleDetails, decodedTokenData } = useAuthStore();

  const role = roleDetails?.name;
  const parkId = decodedTokenData?.data?.ParkId;
  const isTestZooPark = parkId === TEST_ZOO_PARK_ID;
  const {
    fetchCompleteBookingsReport,
    allCompleteBookingsReports,
    setisCompleteBookings,
    isCompleteBookingsReportsLoading,
  } = useBookingsStore();
  const { allEntityTypes, fetchAllEntityTypes } = useEntityTypesStore();
  const { allDepartmentTypes, fetchAllDepartmentTypes } =
    useDepartmentTypesStore();
  const {
    allParkBankTransactions,
    fetchParkBankTransactions,
    isFetchAllParkBankTransactionsLoading,
    allParks,
    fetchAllParks,
  } = useParkStore();
  const [isBookingDate, setIsBookingDate] = useState(false);
  const savedFilters = JSON.parse(
    localStorage.getItem("completed-booking-report-filters")
  );
  const forestDepartment = allDepartmentTypes?.find(
    (dept) => dept.isActive && dept.departmentName === "Forest Department"
  );
  const forestDepartmentId =
    role === "Role_ForestDeptAdmin" ? forestDepartment?.departmentId : undefined;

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
    fetchCompleteBookingsReport({
      startDate: savedFilters?.fromDate
        ? savedFilters.fromDate
        : getCurrentDate(),
      endDate: savedFilters?.toDate ? savedFilters.toDate : getCurrentDate(),
      bookingSource: savedFilters?.typeOfBooking
        ? savedFilters.typeOfBooking
        : "",
      mobileNumber: savedFilters?.phoneNumber ? savedFilters.phoneNumber : null,
      departmentId:
        role === "Role_ForestDeptAdmin"
          ? forestDepartmentId
          : savedFilters?.departmentId
          ? savedFilters.departmentId
          : null,
      entityTypeId: savedFilters?.entityTypeId
        ? savedFilters.entityTypeId
        : null,
      parkId: savedFilters?.parkId ? savedFilters.parkId : null,
    });
    console.log("savedFilters", savedFilters);
  }, [fetchCompleteBookingsReport, forestDepartmentId]);

  useEffect(() => {
    fetchAllEntityTypes();
    fetchAllParks();
    if (role === "ROLE_SUPERADMIN") {
      fetchAllDepartmentTypes();
    } else if (role === "Role_ForestDeptAdmin") {
      fetchAllDepartmentTypes();
    }
  }, []);
  const initialValues = {
    fromDate: savedFilters?.fromDate ? savedFilters.fromDate : getCurrentDate(),
    toDate: savedFilters?.toDate ? savedFilters.toDate : getCurrentDate(),
    entityId: savedFilters?.entityId ? savedFilters.entityId : null,
    departmentId: savedFilters?.departmentId ? savedFilters.departmentId : null,
    typeOfBooking: savedFilters?.typeOfBooking
      ? savedFilters.typeOfBooking
      : "",
    phoneNumber: savedFilters?.phoneNumber ? savedFilters.phoneNumber : null,
    parkId: savedFilters?.parkId ? savedFilters.parkId : null,
  };

  const onSubmit = (values, { resetForm }) => {
    console.log("values", values);

    localStorage.setItem(
      "completed-booking-report-filters",
      JSON.stringify(values)
    );
    fetchCompleteBookingsReport({
      startDate: !isBookingDate ? values.fromDate : null,
      endDate: !isBookingDate ? values.toDate : null,
      bookingDateFrom: isBookingDate ? values.fromDate : null,
      bookingDateTo: isBookingDate ? values.toDate : null,
      departmentId: values.departmentId,
      entityTypeId: values.entityId,
      bookingSource: values.typeOfBooking,
      mobileNumber: values.phoneNumber ? values.phoneNumber : null,
      parkId: values.parkId ? values.parkId : null,
    });
    console.log("values", values);
  };

  const isTotalRow = (params) =>
    params?.node?.rowPinned === "bottom" || params?.data?.isTotal;

  const getPagePinnedBottomRowData = useCallback((displayedRows) => {
    const rows = displayedRows || [];
    return [
      {
        isTotal: true,
        paymentTransactionId: "Total",
        totalTicketsBooked: rows.reduce(
          (sum, row) => sum + (Number(row.totalTicketsBooked) || 0),
          0,
        ),
        totaL_AMOUNT: rows.reduce(
          (sum, row) => sum + (Number(row.totaL_AMOUNT) || 0),
          0,
        ),
      },
    ];
  }, []);

  // Test Zoo Park only: oldest → newest by Purchase Date & Time
  const tableRowData = useMemo(() => {
    const rows = allCompleteBookingsReports || [];
    return isTestZooPark ? sortRowsByDateAsc(rows, "purchaseDate") : rows;
  }, [allCompleteBookingsReports, isTestZooPark]);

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
      field: "paymentTransactionId",
      headerName: "Transaction ID",
      // flex: 1,
      headerClass: "text-blue-v2",
      valueFormatter: (params) => {
        if (isTotalRow(params)) return "Total";
        return params.value ? params.value : "N/A";
      },
      cellStyle: (params) =>
        isTotalRow(params) ? { fontWeight: "bold" } : null,
    },
    {
      field: "referencE_ID",
      headerName: "Reference ID",
      // flex: 1,
      headerClass: "text-blue-v2",
      valueFormatter: (params) => {
        if (isTotalRow(params)) return "";
        return params.value ? params.value : "N/A";
      },
    },
    // ------------------

    {
      field: "parkName",
      headerName: "Park Name",
      // flex: 1,
      headerClass: "text-blue-v2",
      valueFormatter: (params) => {
        if (isTotalRow(params)) return "";
        return params.value ? params.value : "N/A";
      },
    },
    {
      field: "departmentName",
      headerName: "Department",
      // flex: 1,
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
      field: "totalTicketsBooked",
      headerName: "Total No Of Tickets",
      maxWidth: 170,
      headerClass: "text-blue-v2",
      valueFormatter: (params) => {
        if (isTotalRow(params)) return Number(params.value) || 0;
        return params.value ? params.value : "N/A";
      },
      cellStyle: (params) =>
        isTotalRow(params) ? { fontWeight: "bold" } : null,
    },
    {
      field: "mid",
      headerName: "MID",
      // flex: 1,
      headerClass: "text-blue-v2",
      valueFormatter: (params) => {
        if (isTotalRow(params)) return "";
        return params.value ? params.value : "N/A";
      },
    },
    // -------------------

    {
      field: "mobileNumber",
      headerName: "Mobile Number",
      // flex: 1,
      headerClass: "text-blue-v2",
      valueGetter: (params) => {
        if (isTotalRow(params)) return "";
        const value = params.data?.mobileNumber;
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
      field: "purchaseDate",
      headerName: "Purchase Date",
      headerClass: "text-blue-v2",
      valueFormatter: (params) => {
        if (isTotalRow(params) || !params.value) return isTotalRow(params) ? "" : "N/A";
        const date = new Date(params.value);
        const day = String(date.getDate()).padStart(2, "0"); // Get day and pad with leading zero
        const month = String(date.getMonth() + 1).padStart(2, "0"); // Get month and pad with leading zero
        const year = date.getFullYear(); // Get year
        const formattedDate = `${day}-${month}-${year}`; // Combine as dd-mm-yyyy
        const formattedTime = date.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        });
        return `${formattedDate} ${formattedTime}`;
      },
    },

    {
      field: "bookinG_DATE",
      headerName: "Booking Date",
      // flex: 1,
      headerClass: "text-blue-v2",
      valueFormatter: (params) => {
        if (isTotalRow(params)) return "";
        return formatToStandardDate(params.value) || "N/A";
      },
    },
    {
      field: "bookingSource",
      headerName: "Booking Type",
      // flex: 1,
      headerClass: "text-blue-v2",
      valueFormatter: (params) => {
        if (isTotalRow(params)) return "";
        return params.value ? params.value : "N/A";
      },
    },
    {
      field: "createD_BY",
      headerName: "Booked By",
      // flex: 1,
      headerClass: "text-blue-v2",
      valueFormatter: (params) => {
        if (isTotalRow(params)) return "";
        return params.value ? params.value : "N/A";
      },
    },
    {
      field: "totaL_AMOUNT",
      headerName: "Total Amount",
      // flex: 1,
      headerClass: "text-blue-v2",
      valueFormatter: (params) => {
        if (isTotalRow(params)) return Number(params.value) || 0;
        return params.value || "0";
      },
      cellStyle: (params) =>
        isTotalRow(params) ? { fontWeight: "bold" } : null,
    },
    {
      field: "paymentType",
      headerName: "Payment Type",
      // flex: 1,
      headerClass: "text-blue-v2",
      valueFormatter: (params) => {
        if (isTotalRow(params)) return "";
        return params.value ? params.value : "N/A";
      },
    },
    {
      field: "status",
      headerName: "Payment Status",
      // flex: 1,
      headerClass: "text-blue-v2",
      valueFormatter: (params) => {
        if (isTotalRow(params)) return "";
        return params.value ? params.value : "N/A";
      },
      // valueFormatter: (params) =>
      //   formatToCurrency(params.value, "INR", "en-IN") || "00:00",
    },
    {
      field: "resultStatus",
      headerName: "Actual Paytm Status",
      // flex: 1,
      headerClass: "text-blue-v2",
      valueFormatter: (params) => {
        if (isTotalRow(params)) return "";
        return params.value || "N/A";
      },
    },
    {
      headerName: "Actions",
      field: "actions",
      cellRenderer: (params) => {
        if (isTotalRow(params)) return "";
        return (
        <div style={{ display: "flex align-center", gap: "0.5rem" }}>
          <NavLink
            end
            to={`/entity-bookings/view-details/${params.data.bookingID}`}
            onClick={() => {
              setisCompleteBookings(true);
            }}
            className="bg-gray-100 text-white px-4 py-2 rounded-md hover:bg-gray-200 hover:text-gray-100 transition"
          >
            <span className="text-blue-v2"> Booking Details</span>
          </NavLink>
        </div>
        );
      },
      flex: 1,
      headerClass: "text-blue-v2",
    },
  ]);
  return (
    <div>
      <Formik initialValues={initialValues} onSubmit={onSubmit}>
        {({ values, setFieldValue, resetForm }) => (
          <Form className="grid grid-cols-1 md:grid-cols-5 gap-3 py-3">
            <ForestDeptDepartmentSync
              role={role}
              forestDepartmentId={forestDepartmentId}
              setFieldValue={setFieldValue}
            />
            <div>
              <label className="block text-xs font-medium text-gray-700">
                Booking/Purchase Date
              </label>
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
                Type of Booking
              </label>
              <Select
                // as="select"
                name="typeOfBooking"
                options={[
                  { value: "", label: "ALL" },
                  { value: "Counter", label: "Counter" },
                  { value: "MeeTicketApp", label: "Mee TicketApp" },
                ]}
                onChange={(selectedOption) =>
                  setFieldValue("typeOfBooking", selectedOption?.value || "")
                }
                isClearable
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
                // isClearable
                placeholder="Type of Booking"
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
                    setFieldValue("departmentId", selectedOption?.value || null)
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
                    .find((option) => option.value === values.entityId) || null // Use values.entityId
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
                    .find((option) => option.value === values.parkId) || null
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
            {/* submit */}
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
                  localStorage.removeItem("completed-booking-report-filters");
                  resetForm({
                    values: {
                      fromDate: getCurrentDate(),
                      toDate: getCurrentDate(),
                      typeOfBooking: "",
                      phoneNumber: "",
                      entityId: null,
                      departmentId: null,
                    },
                  });
                  fetchCompleteBookingsReport({
                    fromDate: savedFilters?.fromDate
                      ? savedFilters.fromDate
                      : getCurrentDate(),
                    toDate: savedFilters?.toDate
                      ? savedFilters.toDate
                      : getCurrentDate(),
                    entityId: savedFilters?.entityId
                      ? savedFilters.entityId
                      : null,
                    departmentId: savedFilters?.departmentId
                      ? savedFilters.departmentId
                      : null,
                    typeOfBooking: savedFilters?.typeOfBooking
                      ? savedFilters.typeOfBooking
                      : "",
                    phoneNumber: savedFilters?.phoneNumber
                      ? savedFilters.phoneNumber
                      : null,
                    parkId: savedFilters?.parkId ? savedFilters.parkId : null,
                  });
                }}
              >
                Reset
              </button>
            </div>
          </Form>
        )}
      </Formik>
      <AgGridTable
        ExportName="Completed Bookings Details"
        isFetchLoading={isCompleteBookingsReportsLoading}
        rowData={tableRowData}
        columnDefs={columnDefs}
        getPagePinnedBottomRowData={getPagePinnedBottomRowData}
        showPdfExport={true}
        defaultPageSize500={isTestZooPark}
        // onPageChange={handlePageChange}
        // totalRecords={totalEntityBookingRecords}
        // enableAdvancedFilter={true}
      />
    </div>
  );
}

export default CompletedBookingsReportList;
