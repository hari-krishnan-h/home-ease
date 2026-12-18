import { demoFetch } from "./demoApi";
import { loginDemo, registerDemoCustomer, registerDemoTechnician, saveApiSession } from "./demoStore";

export const backendEnabled = Boolean(import.meta.env.VITE_API_BASE_URL);

async function readResponse(response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || data.error || "We couldn't complete that request. Please try again.");
  return data;
}

export async function signIn(role, email, password) {
  if (!backendEnabled) return loginDemo(role, email);
  const endpoint = role === "TECHNICIAN" ? "/api/technicians/login" : role === "ADMIN" ? "/api/admins/login" : "/api/customers/login";
  const user = await readResponse(await demoFetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) }));
  saveApiSession(role, user);
  return user;
}

export async function signUpCustomer(customer) {
  if (!backendEnabled) return registerDemoCustomer(customer);
  const user = await readResponse(await demoFetch("/api/customers", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(customer) }));
  saveApiSession("CUSTOMER", user);
  return user;
}

export async function signUpTechnician(technician) {
  if (!backendEnabled) return registerDemoTechnician(technician);
  const { name, email, phone, password, address, category } = technician;
  return readResponse(await demoFetch("/api/technicians", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, email, phone, password, address, serviceCategory: category }) }));
}
