import { addDemoReview, completeDemoPayment, getDemoCategories, getDemoCustomerRequests, getDemoData, getDemoNotifications, getDemoPayments, getDemoRequest, getDemoReviews, getHomeEaseSession, markDemoNotificationRead, saveDemoCategories, updateDemoData, updateDemoRequest } from "./demoStore";

const BACKEND_URL = import.meta.env.VITE_API_BASE_URL;

function response(payload, status = 200) {
  const text = payload == null ? "" : typeof payload === "string" ? payload : JSON.stringify(payload);
  return { ok: status >= 200 && status < 300, status, json: async () => payload, text: async () => text };
}

export async function demoFetch(input, options = {}) {
  if (BACKEND_URL) {
    const base = BACKEND_URL.replace(/\/$/, "");
    const raw = String(input);
    const url = raw.startsWith("/") ? `${base}${raw}` : raw.replace("http://localhost:8080", base);
    const headers = new Headers(options.headers || {});
    const token = getHomeEaseSession()?.token;
    if (token && !headers.has("Authorization")) headers.set("Authorization", `Bearer ${token}`);
    return window.fetch(url, { ...options, headers });
  }

  const url = new URL(String(input), window.location.origin);
  const path = url.pathname;
  const method = (options.method || "GET").toUpperCase();
  let body = {};
  try { body = options.body ? JSON.parse(options.body) : {}; } catch { body = {}; }

  if (path === "/api/service-requests" && method === "POST") {
    const current = getDemoData();
    const id = Math.max(0, ...current.requests.map((item) => Number(item.requestId) || 0)) + 1;
    const request = { ...body, requestId: id, status: "PENDING", technicianId: null, technicianName: "", customerId: body.customerId || 1, createdAt: new Date().toISOString() };
    updateDemoData((data) => { data.requests.unshift(request); data.notifications.unshift({ notificationId: Date.now(), userId: request.customerId, userType: "CUSTOMER", message: `Your ${request.serviceCategory} request has been received.`, read: false, createdAt: new Date().toISOString() }, { notificationId: Date.now()+1, userId: 1, userType: "TECHNICIAN", message: `New ${request.serviceCategory} request in ${request.address}.`, read: false, createdAt: new Date().toISOString() }); return data; });
    return response(request, 201);
  }
  if (path === "/api/service-requests" && method === "GET") return response(getDemoCustomerRequests(url.searchParams.get("customerId") || 1));
  if (path === "/api/service-requests/customer/1" && method === "GET") return response(getDemoCustomerRequests(1));
  if (path === "/api/dsa/showcase" && method === "GET") return response({
    dataSource: "Demo examples are shown. Connect the backend to use live HomeEase data.",
    searching: { requestIds: [18, 7, 24, 12, 31, 5], targetRequestId: 5, linearSearchIndex: 5, linearSearchComplexity: "O(n) time, O(1) extra space", sortedRequestIds: [5, 7, 12, 18, 24, 31], binarySearchIndex: 0, binarySearchComplexity: "O(log n) time; input must be sorted" },
    sorting: { input: [18, 7, 24, 12, 31, 5], mergeSort: [5, 7, 12, 18, 24, 31], mergeSortComplexity: "O(n log n) time, O(n) extra space", quickSort: [5, 7, 12, 18, 24, 31], quickSortComplexity: "O(n log n) average, O(n^2) worst" },
    hashing: { requestIdsByCategory: { Plumbing: [101, 104], Electrical: [102], Cleaning: [103] }, averageLookupComplexity: "O(1) average" },
    linkedList: { serviceHistoryRequestIds: [5, 7, 12, 18, 24, 31], containsSearchTarget: true, appendComplexity: "O(1) with a tail reference; search O(n)" },
    stack: { statusUpdatesPushed: ["PENDING", "ACCEPTED", "IN_PROGRESS"], topBeforePop: "IN_PROGRESS", poppedLastUpdate: "IN_PROGRESS", pushPopComplexity: "O(1)" },
    queue: { pendingRequestIdsBeforeProcessing: [201, 202, 203], nextRequestProcessedFIFO: 201, offerPollComplexity: "O(1) amortized" },
    tree: { serviceCategoriesInOrder: ["AC repair", "Carpentry", "Cleaning", "Electrical", "Painting", "Plumbing"], containsPlumbing: true, treeHeight: 4, insertSearchComplexity: "O(h); average O(log n), worst O(n)" },
    recursion: { recursiveTreeHeight: 4, recursiveTreeSearchFoundPlumbing: true, treeRecursionComplexity: "O(n) time, O(h) call stack" },
  });
  const requestMatch = path.match(/^\/api\/service-requests\/(\d+)$/);
  if (requestMatch && method === "GET") { const item = getDemoRequest(requestMatch[1]); return item ? response(item) : response({ message: "Service request not found" }, 404); }

  if (path === "/api/payments/demo-checkout" && method === "POST") {
    try { return response(completeDemoPayment(url.searchParams.get("requestId"))); }
    catch (error) { return response({ message: error.message }, 409); }
  }

  const paymentMatch = path.match(/^\/api\/payments\/customer\/(\d+)$/);
  if (paymentMatch && method === "GET") return response(getDemoPayments(paymentMatch[1]));

  if (path === "/api/notifications" && method === "GET") return response(getDemoNotifications(url.searchParams.get("userId") || 1, url.searchParams.get("userType") || "CUSTOMER"));
  const notificationMatch = path.match(/^\/api\/notifications\/(\d+)\/read$/);
  if (notificationMatch && (method === "PUT" || method === "PATCH")) { markDemoNotificationRead(notificationMatch[1]); return response({ success: true }); }

  if (path === "/api/reviews" && method === "POST") return response(addDemoReview(body), 201);
  const reviewMatch = path.match(/^\/api\/reviews\/(customer|technician)\/(\d+)$/);
  if (reviewMatch && method === "GET") return response(getDemoReviews(reviewMatch[1] === "customer" ? "customerId" : "technicianId", reviewMatch[2]));

  if (path === "/api/service-categories" && method === "GET") return response(getDemoCategories());
  if (path === "/api/service-categories" && method === "POST") {
    const data=getDemoData(); const saved={...body,categoryId:Math.max(0,...data.categories.map((item)=>Number(item.categoryId)||0))+1,active:true};
    updateDemoData((state)=>{state.categories.push(saved);return state;}); return response(saved,201);
  }
  const categoryMatch = path.match(/^\/api\/service-categories\/(\d+)(?:\/(status))?$/);
  if (categoryMatch) {
    const id=Number(categoryMatch[1]); const isStatus=Boolean(categoryMatch[2]);
    if(method==="DELETE"){updateDemoData((data)=>{data.categories=data.categories.filter((item)=>item.categoryId!==id);return data;});return response(null,204);}
    if(isStatus&&method==="PUT"){const active=url.searchParams.get("active")==="true";updateDemoData((data)=>{data.categories=data.categories.map((item)=>item.categoryId===id?{...item,active}:item);return data;});return response({success:true});}
    if(method==="PUT"){let saved;updateDemoData((data)=>{data.categories=data.categories.map((item)=>{if(item.categoryId===id){saved={...item,...body,categoryId:id};return saved;}return item;});return data;});return response(saved||{},saved?200:404);}
  }

  if(path==="/api/admins/technicians/pending"&&method==="GET") return response(getDemoData().technicians.filter((item)=>!item.verified));
  if(path==="/api/admin/dashboard/stats"&&method==="GET") {const data=getDemoData();return response({totalCustomers:data.customers.length,totalTechnicians:data.technicians.length,totalServiceRequests:data.requests.length,completedServices:data.requests.filter((item)=>item.status==="COMPLETED").length,pendingTechnicians:data.technicians.filter((item)=>!item.verified).length,activeServiceRequests:data.requests.filter((item)=>["PENDING","ACCEPTED","IN_PROGRESS"].includes(item.status)).length});}
  const verifyMatch=path.match(/^\/api\/admins\/technicians\/(\d+)\/verification$/);
  if(verifyMatch&&method==="PUT"){const id=Number(verifyMatch[1]);const verified=url.searchParams.get("verified")==="true";updateDemoData((data)=>{data.technicians=data.technicians.map((item)=>item.id===id?{...item,verified}:item);return data;});return response({success:true});}

  return response({ message: `Demo data is not configured for ${method} ${path}` }, 404);
}
