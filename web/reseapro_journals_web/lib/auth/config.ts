const environment = process.env.NEXT_PUBLIC_APP_ENV || process.env.NEXT_PUBLIC_ENV || "development";

const values = {
  development: {
    auth: process.env.NEXT_PUBLIC_DEV_AUTH_API,
    location: process.env.NEXT_PUBLIC_DEV_LOCATION_API,
    appUuid: process.env.NEXT_PUBLIC_DEV_APP_UUID,
    companyId: process.env.NEXT_PUBLIC_DEV_COMPANY_ID || "1",
    appId: process.env.NEXT_PUBLIC_DEV_APP_ID || "31",
    roleId: process.env.NEXT_PUBLIC_DEV_ROLE_ID || "2",
  },
  test: {
    auth: process.env.NEXT_PUBLIC_TEST_AUTH_API,
    location: process.env.NEXT_PUBLIC_TEST_LOCATION_API,
    appUuid: process.env.NEXT_PUBLIC_TEST_APP_UUID,
    companyId: process.env.NEXT_PUBLIC_TEST_COMPANY_ID || "1",
    appId: process.env.NEXT_PUBLIC_TEST_APP_ID || "22",
    roleId: process.env.NEXT_PUBLIC_TEST_ROLE_ID || "3",
  },
  production: {
    auth: process.env.NEXT_PUBLIC_PROD_AUTH_API,
    location: process.env.NEXT_PUBLIC_PROD_LOCATION_API,
    appUuid: process.env.NEXT_PUBLIC_PROD_APP_UUID,
    companyId: process.env.NEXT_PUBLIC_PROD_COMPANY_ID || "1",
    appId: process.env.NEXT_PUBLIC_PROD_APP_ID || "14",
    roleId: process.env.NEXT_PUBLIC_PROD_ROLE_ID || "3",
  },
} as const;

const selected = values[environment as keyof typeof values] ?? values.development;

export const AUTH_BASE = selected.auth?.replace(/\/$/, "") ?? "";
export const LOCATION_BASE = selected.location?.replace(/\/$/, "") ?? "";
export const APP_UUID = selected.appUuid ?? "";
export const COMPANY_ID = selected.companyId;
export const APP_ID = selected.appId;
export const ROLE_ID = selected.roleId;
