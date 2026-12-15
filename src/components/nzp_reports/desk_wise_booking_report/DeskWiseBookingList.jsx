import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Formik, Form, Field } from "formik";
import AgGridTable from "../../tables/AgGridTable";
import { getCurrentDate } from "../../../utils/TypographyHelper";
import { displayValue } from "../../../utils/Helper";
import { getTotalRowData } from "../../../utils/getTotalRowData";
import { useNzpReportsStore } from "../../../store/nzp/NzpReportsStore";
import useAuthStore from "../../../store/authStore";
import { TEST_ZOO_PARK_ID } from "../../../constants/appConfig";

const FILTERS_STORAGE_KEY = "nzp-desk-wise-booking-filters";

const VISITOR_TYPE_OPTIONS = [
  { value: "All", label: "All" },
  { value: "MeeTicketApp", label: "MeeTicketApp" },
  { value: "Citizen", label: "Citizen" },
  { value: "Foreigner", label: "Foreigner" },
  { value: "Institutional", label: "Institutional" },
];

const CREATED_BY_OPTIONS = [
  { value: "All", label: "All" },
  { value: "MeeTicketApp", label: "MeeTicketApp" },
  { value: "Counter", label: "Counter" },
];

const COUNTER_LOGIN_ROLE = "ROLE_COUNTERLOGIN";

const getVisitorTypeOptions = (isCounterLogin) =>
  isCounterLogin
    ? VISITOR_TYPE_OPTIONS.filter((option) => option.value !== "MeeTicketApp")
    : VISITOR_TYPE_OPTIONS;

const getCreatedByOptions = (isCounterLogin) =>
  isCounterLogin
    ? CREATED_BY_OPTIONS.filter((option) => option.value === "Counter")
    : CREATED_BY_OPTIONS;

const resolveVisitorType = (value, isCounterLogin) => {
  const visitorType = value || "All";
  if (isCounterLogin && visitorType === "MeeTicketApp") return "All";
  return visitorType;
};

const resolveCreatedBy = (value, isCounterLogin) =>
  isCounterLogin ? "Counter" : value || "All";

const defaultFilterValues = (isCounterLogin = false) => ({
  bookingFromDate: getCurrentDate(),
  bookingToDate: getCurrentDate(),
  visitorType: "All",
  createdBy: isCounterLogin ? "Counter" : "All",
});

const matchesVisitorType = (row, filter) => {
  if (!filter || filter === "All") return true;
  return (
    String(row?.visitorType ?? "").trim().toLowerCase() ===
    String(filter).trim().toLowerCase()
  );
};

const matchesCreatedBy = (row, filter) => {
  if (!filter || filter === "All") return true;
  const value = String(row?.createdBy ?? "").trim();
  const lower = value.toLowerCase();
  if (filter === "MeeTicketApp") {
    return lower === "meeticketapp" || /^\d+$/.test(value);
  }
  if (filter === "Counter") {
    return Boolean(value) && lower !== "meeticketapp" && !/^\d+$/.test(value);
  }
  return true;
};

const filterReportRows = (rows = [], filters = {}) =>
  (rows || []).filter(
    (row) =>
      matchesVisitorType(row, filters.visitorType) &&
      matchesCreatedBy(row, filters.createdBy)
  );

const numericCol = (field, headerName, minWidth = 130) => ({
  field,
  headerName,
  minWidth,
  headerClass: "text-blue-v2",
  isTotal: true,
  valueFormatter: (params) =>
    params.value === null || params.value === undefined || params.value === ""
      ? 0
      : params.value,
});

const textCol = (field, headerName, minWidth = 130) => ({
  field,
  headerName,
  minWidth,
  headerClass: "text-blue-v2",
  valueFormatter: (params) =>
    params.value === null || params.value === undefined || params.value === ""
      ? "-"
      : displayValue(params.value),
});

const toNum = (value) => {
  if (value === null || value === undefined || value === "") return 0;
  const numericValue = Number(value);
  return Number.isFinite(numericValue) ? numericValue : 0;
};

/** Map API paytm fields into Paytm vs POS using createdBy (numeric = MeeTicket App / Paytm). */
const enrichDeskWiseSuccessRows = (rows = []) =>
  (rows || []).map((row) => {
    if (!row || row.isTotal) return row;

    const createdBy = String(row.createdBy ?? "").trim();
    const isPaytmBooking = /^\d+$/.test(createdBy);

    // Keep original API paytm values so totals stay correct if enrichment runs again
    const apiPaytmTxn =
      row._apiPaytmNoOfTransactions !== undefined
        ? toNum(row._apiPaytmNoOfTransactions)
        : toNum(row.paytmNoOfTransactions);
    const apiPaytmAmt =
      row._apiPaytmAmountRs !== undefined
        ? toNum(row._apiPaytmAmountRs)
        : toNum(row.paytmAmountRs);

    const paytmNoOfTransactions = isPaytmBooking ? apiPaytmTxn : 0;
    const paytmAmountRs = isPaytmBooking ? apiPaytmAmt : 0;
    const posNoOfTransactions = isPaytmBooking ? 0 : apiPaytmTxn;
    const posAmountRs = isPaytmBooking ? 0 : apiPaytmAmt;

    return {
      ...row,
      _apiPaytmNoOfTransactions: apiPaytmTxn,
      _apiPaytmAmountRs: apiPaytmAmt,
      paytmNoOfTransactions,
      paytmAmountRs,
      posNoOfTransactions,
      posAmountRs,
      totalNoOfTransactions: paytmNoOfTransactions + posNoOfTransactions,
      totalAmountRs: paytmAmountRs + posAmountRs,
    };
  });

const DeskWiseBookingList = () => {
  const savedFilters = JSON.parse(localStorage.getItem(FILTERS_STORAGE_KEY));
  const { decodedTokenData, roleDetails } = useAuthStore();
  const role = roleDetails?.name;
  const isCounterLogin = role === COUNTER_LOGIN_ROLE;
  const visitorTypeOptions = getVisitorTypeOptions(isCounterLogin);
  const createdByOptions = getCreatedByOptions(isCounterLogin);
  const parkId = decodedTokenData?.data?.ParkId;
  const isTestZooPark = parkId === TEST_ZOO_PARK_ID;
  const {
    fetchDeskWiseBookingData,
    clearDeskWiseBookingData,
    deskWiseBookingData,
    isFetchDeskWiseBookingData,
  } = useNzpReportsStore();

  const initialValues = {
    ...defaultFilterValues(isCounterLogin),
    bookingFromDate:
      savedFilters?.bookingFromDate ||
      savedFilters?.fromDate ||
      getCurrentDate(),
    bookingToDate:
      savedFilters?.bookingToDate || savedFilters?.toDate || getCurrentDate(),
    visitorType: resolveVisitorType(savedFilters?.visitorType, isCounterLogin),
    createdBy: resolveCreatedBy(savedFilters?.createdBy, isCounterLogin),
  };

  const [gridData, setGridData] = useState([]);
  const [gridColumnDefs, setGridColumnDefs] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [activeFilters, setActiveFilters] = useState({
    visitorType: initialValues.visitorType,
    createdBy: initialValues.createdBy,
  });

  const handleSearch = (values) => {
    if (new Date(values.bookingFromDate) > new Date(values.bookingToDate)) {
      return;
    }
    const visitorType = resolveVisitorType(values.visitorType, isCounterLogin);
    const createdBy = resolveCreatedBy(values.createdBy, isCounterLogin);
    const filtersToStore = {
      ...values,
      visitorType,
      createdBy,
    };
    setHasSearched(true);
    setActiveFilters({
      visitorType,
      createdBy,
    });
    localStorage.setItem(FILTERS_STORAGE_KEY, JSON.stringify(filtersToStore));
    fetchDeskWiseBookingData({
      bookingFromDate: values.bookingFromDate,
      bookingToDate: values.bookingToDate,
      visitorType,
      createdBy,
    });
  };

  const handleReset = (setValues) => {
    const resetValues = defaultFilterValues(isCounterLogin);
    localStorage.removeItem(FILTERS_STORAGE_KEY);
    setValues(resetValues);
    setActiveFilters({
      visitorType: resetValues.visitorType,
      createdBy: resetValues.createdBy,
    });
    setHasSearched(false);
    clearDeskWiseBookingData();
    setGridData([]);
    setGridColumnDefs([]);
  };

  const columnDefs = useMemo(
    () => [
      {
        field: "SNo",
        headerName: "S.No",
        minWidth: 70,
        maxWidth: 80,
        headerClass: "text-blue-v2",
        valueGetter: (params) => {
          if (params.data?.isTotal) return "Total";
          return params.node.rowIndex + 1;
        },
      },
      {
        headerName: "Desk Information",
        headerClass: "text-blue-v2 text-center",
        marryChildren: true,
        children: [
          textCol("createdBy", "Created By", 150),
          textCol("visitorType", "Visitor Type", 140),
        ],
      },
      {
        headerName: "Total Transactions",
        headerClass: "text-blue-v2 text-center",
        marryChildren: true,
        children: [
          numericCol("totalNoOfTransactions", "Total No. of Transactions", 180),
          numericCol("totalAmountRs", "Total Amount (₹)", 150),
        ],
      },
      {
        headerName: "Paytm",
        headerClass: "text-blue-v2 text-center",
        marryChildren: true,
        children: [
          numericCol("paytmNoOfTransactions", "Paytm No. of Transactions", 180),
          numericCol("paytmAmountRs", "Paytm Amount (₹)", 150),
        ],
      },
      {
        headerName: "POS",
        headerClass: "text-blue-v2 text-center",
        marryChildren: true,
        children: [
          numericCol("posNoOfTransactions", "No. of Transactions", 160),
          numericCol("posAmountRs", "Amount (₹)", 130),
        ],
      },
    ],
    []
  );

  useEffect(() => {
    if (!hasSearched) return;
    const enrichedRows = enrichDeskWiseSuccessRows(deskWiseBookingData || []);
    const filteredRows = filterReportRows(enrichedRows, activeFilters);
    const { columnDefs: nextColumnDefs } = getTotalRowData(
      filteredRows,
      columnDefs
    );
    setGridData(filteredRows);
    setGridColumnDefs(nextColumnDefs);
  }, [deskWiseBookingData, columnDefs, hasSearched, activeFilters]);

  const getPagePinnedBottomRowData = useCallback(
    (displayedRows = []) => {
      // Sum each displayed numeric column as-is (rows are already enriched)
      const pageRows = (displayedRows || []).filter((row) => !row?.isTotal);
      if (pageRows.length === 0) return [];

      const { rowData } = getTotalRowData(pageRows, columnDefs);
      return rowData.filter((row) => row?.isTotal);
    },
    [columnDefs]
  );

  return (
    <div>
      <Formik
        initialValues={initialValues}
        onSubmit={handleSearch}
        enableReinitialize
      >
        {({ values, setFieldValue, setValues }) => (
          <Form className="grid grid-cols-1 md:grid-cols-6 gap-3 py-3">
            <div>
              <label
                htmlFor="bookingFromDate"
                className="block text-xs font-medium text-gray-700 uppercase"
              >
                Booking From Date
              </label>
              <Field
                type="date"
                name="bookingFromDate"
                className="mt-1 block w-full px-2 py-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white text-sm"
                onChange={(e) => {
                  const fromDateValue = e.target.value;
                  setFieldValue("bookingFromDate", fromDateValue);
                  if (
                    new Date(fromDateValue) > new Date(values.bookingToDate)
                  ) {
                    setFieldValue("bookingToDate", fromDateValue);
                  }
                }}
              />
            </div>
            <div>
              <label
                htmlFor="bookingToDate"
                className="block text-xs font-medium text-gray-700 uppercase"
              >
                Booking To Date
              </label>
              <Field
                type="date"
                name="bookingToDate"
                min={values.bookingFromDate || getCurrentDate()}
                className="mt-1 block w-full px-2 py-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white text-sm"
                onChange={(e) => {
                  setFieldValue("bookingToDate", e.target.value);
                }}
              />
            </div>
            {/* <div>
              <label
                htmlFor="visitorType"
                className="block text-xs font-medium text-gray-700 uppercase"
              >
                Visitor Type
              </label>
              <Field
                as="select"
                name="visitorType"
                className="mt-1 block w-full px-2 py-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white text-sm"
              >
                {visitorTypeOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </Field>
            </div>
            <div>
              <label
                htmlFor="createdBy"
                className="block text-xs font-medium text-gray-700 uppercase"
              >
                Created By
              </label>
              <Field
                as="select"
                name="createdBy"
                disabled={isCounterLogin}
                className="mt-1 block w-full px-2 py-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white text-sm disabled:bg-gray-100 disabled:cursor-not-allowed"
              >
                {createdByOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </Field>
            </div> */}
            <div className="flex items-end gap-2">
              <button
                type="submit"
                className="bg-green-700 text-xs uppercase text-white rounded-lg px-3 py-1.5 hover:bg-gray-100 hover:text-green-700 border border-green-700 hover:border-green-700"
              >
                Search
              </button>
              <button
                type="button"
                className="bg-green-700 text-xs uppercase text-white rounded-lg px-3 py-1.5 hover:bg-gray-100 hover:text-green-700 border border-green-700 hover:border-green-700"
                onClick={() => handleReset(setValues)}
              >
                Reset
              </button>
            </div>
          </Form>
        )}
      </Formik>

      {hasSearched && (
        <AgGridTable
          ExportName="Desk Wise Booking Report"
          rowData={gridData}
          columnDefs={gridColumnDefs.length ? gridColumnDefs : columnDefs}
          getPagePinnedBottomRowData={getPagePinnedBottomRowData}
          isFetchLoading={isFetchDeskWiseBookingData}
          showTotalCount={true}
          totalCount={gridData?.length || 0}
          showSearch={true}
          isPagination={true}
          tableHeight={550}
          defaultPageSize500={isTestZooPark}
        />
      )}
    </div>
  );
};

export default DeskWiseBookingList;
