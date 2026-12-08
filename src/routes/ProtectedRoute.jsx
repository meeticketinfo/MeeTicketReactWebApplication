import React, { useMemo } from "react";
import { Navigate, useLocation } from "react-router-dom";
import useAuthStore from "../store/authStore";
import {
  superAdminPermissions,
  parkAdminPermissions,
  nodalOfficerPermissions,
  MetroReports,
  NehruZooPark,
  SupportAdmin,
  CustomParkAdminPermissions,
  Toursim,
  RtcAdmin,
  Amrabad,
  Department,
  BotanicalGardenParkAdminPermissions,
  EsdTech,
  ForestDeptAdmin,
  ParksAdmin,
  nzpReportPermissions,
} from "../constants/permissions";
import { TEST_ZOO_PARK_ID } from "../constants/appConfig";

const ProtectedRoute = ({ element }) => {
  const { isAuthenticated, roleDetails, decodedTokenData } = useAuthStore();
  const location = useLocation();

  const role = roleDetails?.name;

  const email = decodedTokenData?.data?.email;

  const parkId = decodedTokenData?.data.ParkId;

  const rolePermissions = useMemo(() => {
    if (
      role === "ROLE_SUPERADMIN" &&
      (email === "supportuser1@meeticket.com" ||
        email === "supportuser2@meeticket.com" ||
        email === "supportuser3@meeticket.com")
    ) {
      return SupportAdmin;
    } else if (role === "ROLE_SUPERADMIN") {
      return superAdminPermissions;
    } else if (role === "ROLE_ESD_TECH") {
      return EsdTech;
    } else if (role === "ROLE_ADMIN") {
      const basePermissions =
        parkId === "100" ? CustomParkAdminPermissions : parkAdminPermissions;
      const withNzp = [TEST_ZOO_PARK_ID].includes(parkId)
        ? [...basePermissions, ...nzpReportPermissions]
        : basePermissions;
      // Test Zoo Park Location Admin: hide Walker's Pass reports
      return [TEST_ZOO_PARK_ID].includes(parkId)
        ? withNzp.filter(
            (permission) =>
              permission !== "walkers-pass-report" &&
              permission !== "walkers-pass-summary-report",
          )
        : withNzp;
    } else if (role === "ROLE_NODALOFFICER") {
      return nodalOfficerPermissions;
    } else if (role === "ROLE_METROADMIN") {
      return MetroReports;
    } else if (role === "ROLE_ZOOPARKADMIN") {
      return NehruZooPark;
    } else if (role === "Role_TourismAdmin") {
      return Toursim;
    } else if (role === "Role_RTCADMIN") {
      return RtcAdmin;
    } else if (role === "Role_AmrabadAdmin") {
      return Amrabad;
    } else if (role === "Role_DeptAdmin") {
      return Department;
    } else if (role === "ROLE_COUNTERLOGIN") {
      // Test Zoo Park Counter User: hide Walker's Pass reports
      return [TEST_ZOO_PARK_ID].includes(parkId)
        ? BotanicalGardenParkAdminPermissions.filter(
            (permission) =>
              permission !== "walkers-pass-report" &&
              permission !== "walkers-pass-summary-report",
          )
        : BotanicalGardenParkAdminPermissions;
    } else if (role === "Role_ForestDeptAdmin") {
      return ForestDeptAdmin;
    } else if (role === "Role_ParksAdmin") {
      return ParksAdmin;
    }
    return [];
  }, [role, email, parkId]);

  // If user is authenticated and trying to access the login page, redirect to dashboard
  if (isAuthenticated && location.pathname === "/") {
    return <Navigate to="/dashboard" replace />;
  }

  // If user is not authenticated, redirect to login page
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  // Get current route and check if it is allowed for the user's role
  const currentPath = location.pathname.replace(/\/$/, ""); // Normalize trailing slash
  const permissions = rolePermissions || [];
  const isAuthorized = permissions.some((route) =>
    currentPath.startsWith(`/${route}`)
  );

  // Redirect to a "Not Authorized" page if the route is not allowed
  // if (!isAuthorized) {
  //   return <Navigate to="/unauthorized" replace />;
  // }

  return element;
};

export default ProtectedRoute;
