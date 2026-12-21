import { NextResponse } from "next/server";
import { forwardAuthCookies, publicAuthResponse, setAuthTokenCookies } from "@/lib/auth/cookies.mjs";
import { getJournalsSignupIds, getPdpauthBase, requestPdpauth } from "@/lib/auth/pdpauth-server.mjs";

function jsonResponse(body, status) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ message: "Send a valid JSON request." }, 400);
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return jsonResponse({ message: "Send a valid JSON request." }, 400);
  }

  const salutation = typeof body.salutation === "string" ? body.salutation.trim() : "";
  const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (
    !["Mr", "Ms", "Dr", "Prof"].includes(salutation) ||
    fullName.length < 2 ||
    fullName.length > 150 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 254 ||
    !/^[+0-9() .-]{6,30}$/.test(phone) ||
    password.length < 8 ||
    password.length > 128
  ) {
    return jsonResponse({ message: "Check the required fields and try again." }, 400);
  }

  const signupIds = getJournalsSignupIds();
  if (!signupIds.companyId || !signupIds.appId || !signupIds.authorRoleId) {
    console.error("[auth] Journals PDPAUTH signup identifiers are not configured.");
    return jsonResponse(
      { message: "Account creation is not configured for this application yet." },
      503
    );
  }

  const authBase = getPdpauthBase();
  if (!authBase) {
    console.error("[auth] PDPAUTH base URL is not configured for this environment.");
    return jsonResponse({ message: "Account creation is temporarily unavailable." }, 503);
  }

  const nameParts = fullName.split(/\s+/);
  const payload = {
    company_id: signupIds.companyId,
    app_id: signupIds.appId,
    role_id: signupIds.authorRoleId,
    email,
    password,
    salutation,
    full_name: fullName,
    first_name: nameParts[0],
    middle_name: "",
    last_name: nameParts.slice(1).join(" "),
    date_of_birth: "",
    gender: "",
    country: "",
    country_code: "",
    affiliation: "",
    institution: "",
    department: "",
    job_description: "",
    specialization: "",
    mobile_number_primary: phone,
    mobile_number_secondary: "",
    email_address_personal: email,
    email_address_official: email,
    documents: [],
    about: "",
    socials: [],
    address_comm_at: "",
    address_comm_1: "",
    address_comm_2: "",
    address_comm_post: "",
    address_comm_ps: "",
    address_comm_landmark: "",
    address_comm_city: "",
    address_comm_district: "",
    address_comm_pin: "",
    address_comm_country: "",
    address_ship_at: "",
    address_ship_1: "",
    address_ship_2: "",
    address_ship_post: "",
    address_ship_ps: "",
    address_ship_landmark: "",
    address_ship_city: "",
    address_ship_district: "",
    address_ship_pin: "",
    address_ship_country: "",
    created_by: "self",
  };

  let upstream;
  try {
    upstream = await requestPdpauth(new URL("auth/register", `${authBase}/`), payload);
  } catch (error) {
    console.error("[auth] PDPAUTH registration request failed.", {
      name: error?.name,
      code: error?.code,
    });
    return jsonResponse({ message: "Account creation is temporarily unavailable." }, 502);
  }

  let data = {};
  if (upstream.body) {
    try {
      data = JSON.parse(upstream.body);
    } catch {
      return jsonResponse({ message: "The authentication service returned an invalid response." }, 502);
    }
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return jsonResponse({ message: "The authentication service returned an invalid response." }, 502);
  }

  const status = upstream.status === 204
    ? 200
    : upstream.status >= 200 && upstream.status < 300
      ? upstream.status
      : upstream.status >= 400 && upstream.status <= 599
        ? upstream.status
        : 502;
  const response = jsonResponse(publicAuthResponse(data, status), status);

  if (status >= 200 && status < 300) {
    setAuthTokenCookies(request, data, upstream.headers, response);
    forwardAuthCookies(request, upstream.headers, response);
  }

  return response;
}
