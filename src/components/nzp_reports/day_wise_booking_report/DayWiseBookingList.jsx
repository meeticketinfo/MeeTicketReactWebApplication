import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Formik, Form, Field } from "formik";
import AgGridTable from "../../tables/AgGridTable";
import { getCurrentDate } from "../../../utils/TypographyHelper";
import { displayValue, sortRowsByDateAsc } from "../../../utils/Helper";
import { getTotalRowData } from "../../../utils/getTotalRowData";
import { useNzpReportsStore } from "../../../store/nzp/NzpReportsStore";
import useAuthStore from "../../../store/authStore";
import { TEST_ZOO_PARK_ID } from "../../../constants/appConfig";

const FILTERS_STORAGE_KEY = "nzp-day-wise-booking-filters";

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
  fromDate: getCurrentDate(),
  toDate: getCurrentDate(),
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

const formatBookingDate = (value) => {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return displayValue(value);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
};

const numericCol = (field, headerName, minWidth = 110) => ({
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

const enrichDayWiseRows = (rows = []) =>
  (rows || []).map((row) => {
    if (!row || row.isTotal) return row;
    const enriched = { ...row };
    const safariACAdultAmount = toNum(row.safariACAdultAmount);
    const safariACChildAmount = toNum(row.safariACChildAmount);
    enriched.safariACAmountRs =
      safariACAdultAmount + safariACChildAmount ||
      toNum(row.safariACAmount);
    enriched.stillCameraUnit = toNum(row.stillCameraUnit);
    enriched.stillVideoCameraUnit = toNum(
      row.stillVideoCameraUnit ?? row.videoCameraUnit
    );
    enriched.movieCameraShootingChild = toNum(
      row.movieCameraShootingChild ?? row.movieCameraUnit
    );
    enriched.cameraServicesAmountRs =
      toNum(row.stillCameraAmount) +
      toNum(row.stillVideoCameraAmount ?? row.videoCameraAmount) +
      toNum(row.movieCameraShootingAmount ?? row.movieCameraAmount);
    return enriched;
  });

const DayWiseBookingList = () => {
  const savedFilters = JSON.parse(localStorage.getItem(FILTERS_STORAGE_KEY));
  const { decodedTokenData, roleDetails } = useAuthStore();
  const role = roleDetails?.name;
  const isCounterLogin = role === COUNTER_LOGIN_ROLE;
  const visitorTypeOptions = getVisitorTypeOptions(isCounterLogin);
  const createdByOptions = getCreatedByOptions(isCounterLogin);
  const parkId = decodedTokenData?.data?.ParkId;
  const isTestZooPark = parkId === TEST_ZOO_PARK_ID;
  const {
    fetchDayWiseBookingData,
    clearDayWiseBookingData,
    dayWiseBookingData,
    isFetchDayWiseBookingData,
  } = useNzpReportsStore();

  const initialValues = {
    ...defaultFilterValues(isCounterLogin),
    fromDate:
      savedFilters?.fromDate ||
      savedFilters?.bookingFromDate ||
      getCurrentDate(),
    toDate:
      savedFilters?.toDate || savedFilters?.bookingToDate || getCurrentDate(),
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
    if (new Date(values.fromDate) > new Date(values.toDate)) {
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
    fetchDayWiseBookingData({
      fromDate: values.fromDate,
      toDate: values.toDate,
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
    clearDayWiseBookingData();
    setGridData([]);
    setGridColumnDefs([]);
  };

  const columnDefs = useMemo(
    () => [
      {
        field: "sNo",
        headerName: "S.No",
        minWidth: 70,
        maxWidth: 80,
        headerClass: "text-blue-v2",
        valueGetter: (params) => {
          if (params.data?.isTotal) return "Total";
          if (params.data?.sNo !== null && params.data?.sNo !== undefined) {
            return params.data.sNo;
          }
          return params.node.rowIndex + 1;
        },
      },
      {
        field: "bookingDate",
        headerName: "Booking Date",
        minWidth: 130,
        headerClass: "text-blue-v2",
        valueFormatter: (params) => formatBookingDate(params.value),
      },
      textCol("visitorType", "Visitor Type", 140),
      textCol("createdBy", "Created By", 130),
      {
        headerName: "Payment Details",
        headerClass: "text-blue-v2 text-center",
        marryChildren: true,
        children: [
          numericCol("totalOnlineAmount", "Online Amount", 130),
          numericCol("totalCashAmount", "Cash Amount", 120),
          numericCol("totalAmount", "Total Amount", 120),
        ],
      },
      {
        headerName: "Entry Details",
        headerClass: "text-blue-v2 text-center",
        marryChildren: true,
        children: [
          numericCol("entryAdult", "Entry Adult", 110),
          numericCol("entryChild", "Entry Child", 110),
          numericCol("mainEntranceAmount", "Main Entrance Amount", 160),
        ],
      },
      {
        headerName: "Camera Services",
        headerClass: "text-blue-v2 text-center",
        marryChildren: true,
        children: [
          numericCol("stillCameraUnit", "Still Camera", 130),
          numericCol("stillVideoCameraUnit", "Video Camera", 130),
          numericCol("movieCameraShootingChild", "Commercial Camera", 150),
          numericCol("cameraServicesAmountRs", "Amount", 110),
        ],
      },
      {
        headerName: "Battery Operated Vehicle – Non Exclusive",
        headerClass: "text-blue-v2 text-center",
        marryChildren: true,
        children: [
          numericCol("bovNonExclusiveAdult", "Adult", 90),
          numericCol("bovNonExclusiveChild", "Child", 90),
          numericCol("bovNonExclusiveAmount", "Amount", 110),
        ],
      },
      {
        headerName: "Battery Operated Vehicle – Exclusive",
        headerClass: "text-blue-v2 text-center",
        marryChildren: true,
        children: [
          numericCol("bovExclusive11Seater", "11 Seater", 110),
          numericCol("bovExclusive14Seater", "14 Seater", 110),
          numericCol("bovExclusiveAmount", "Amount", 110),
        ],
      },
      {
        headerName: "Safari – Non AC",
        headerClass: "text-blue-v2 text-center",
        marryChildren: true,
        children: [
          numericCol("safariNonACAdult", "Adult", 90),
          numericCol("safariNonACChild", "Child", 90),
          numericCol("safariNonACAmount", "Amount", 110),
        ],
      },
      {
        headerName: "Safari – AC",
        headerClass: "text-blue-v2 text-center",
        marryChildren: true,
        children: [
          numericCol("safariACAdult", "Adult", 90),
          numericCol("safariACChild", "Child", 90),
          numericCol("safariACAmountRs", "Amount", 110),
        ],
      },
      {
        headerName: "Toy Train",
        headerClass: "text-blue-v2 text-center",
        marryChildren: true,
        children: [
          numericCol("toyTrainAdult", "Adult", 90),
          numericCol("toyTrainChild", "Child", 90),
          numericCol("toyTrainAmount", "Amount", 110),
        ],
      },
      {
        headerName: "Aquarium",
        headerClass: "text-blue-v2 text-center",
        marryChildren: true,
        children: [
          numericCol("aquariumAdult", "Adult", 90),
          numericCol("aquariumChild", "Child", 90),
          numericCol("aquariumAmount", "Amount", 110),
        ],
      },
      {
        headerName: "Nocturnal",
        headerClass: "text-blue-v2 text-center",
        marryChildren: true,
        children: [
          numericCol("nocturnalAdult", "Adult", 90),
          numericCol("nocturnalChild", "Child", 90),
          numericCol("nocturnalAmount", "Amount", 110),
        ],
      },
      {
        headerName: "Reptile",
        headerClass: "text-blue-v2 text-center",
        marryChildren: true,
        children: [
          numericCol("reptileAdult", "Adult", 90),
          numericCol("reptileChild", "Child", 90),
          numericCol("reptileAmount", "Amount", 110),
        ],
      },
    ],
    []
  );

  useEffect(() => {
    if (!hasSearched) return;
    const enrichedRows = enrichDayWiseRows(dayWiseBookingData || []);
    const filteredRows = filterReportRows(enrichedRows, activeFilters);
    // Test Zoo Park only: oldest → newest by Booking Date
    const sortedRows = isTestZooPark
      ? sortRowsByDateAsc(filteredRows, "bookingDate")
      : filteredRows;
    const { columnDefs: nextColumnDefs } = getTotalRowData(
      sortedRows,
      columnDefs
    );
    setGridData(sortedRows);
    setGridColumnDefs(nextColumnDefs);
  }, [
    dayWiseBookingData,
    columnDefs,
    hasSearched,
    isTestZooPark,
    activeFilters,
  ]);

  const getPagePinnedBottomRowData = useCallback(
    (displayedRows = []) => {
      const pageRows = enrichDayWiseRows(
        (displayedRows || []).filter((row) => !row?.isTotal)
      );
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
                htmlFor="fromDate"
                className="block text-xs font-medium text-gray-700 uppercase"
              >
                From Date
              </label>
              <Field
                type="date"
                name="fromDate"
                className="mt-1 block w-full px-2 py-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white text-sm"
                onChange={(e) => {
                  const fromDateValue = e.target.value;
                  setFieldValue("fromDate", fromDateValue);
                  if (new Date(fromDateValue) > new Date(values.toDate)) {
                    setFieldValue("toDate", fromDateValue);
                  }
                }}
              />
            </div>
            <div>
              <label
                htmlFor="toDate"
                className="block text-xs font-medium text-gray-700 uppercase"
              >
                To Date
              </label>
              <Field
                type="date"
                name="toDate"
                min={values.fromDate || getCurrentDate()}
                className="mt-1 block w-full px-2 py-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white text-sm"
                onChange={(e) => {
                  setFieldValue("toDate", e.target.value);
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
          ExportName="Day Wise Booking Report"
          rowData={gridData}
          columnDefs={gridColumnDefs.length ? gridColumnDefs : columnDefs}
          getPagePinnedBottomRowData={getPagePinnedBottomRowData}
          isFetchLoading={isFetchDayWiseBookingData}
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

export default DayWiseBookingList;
