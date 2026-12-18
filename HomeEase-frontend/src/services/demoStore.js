const STORAGE_KEY = "homeease.demo.v1";

function dateOffset(days) {
  const value = new Date();
  value.setDate(value.getDate() + days);
  return value.toISOString().slice(0, 10);
}

const initialData = () => ({
  customers: [{ id: 1, name: "Hari Customer", email: "hari.customer@gmail.com", phone: "9876543210", address: "Chennai" }],
  technicians: [
    { id: 1, technicianId: 1, name: "Arun Kumar", email: "arun@homeease.demo", phone: "9876501234", category: "Plumbing", serviceCategory: "Plumbing", address: "Adyar, Chennai", rating: 4.8, verified: true },
    { id: 2, technicianId: 2, name: "Meera Nair", email: "meera@homeease.demo", phone: "9876509876", category: "Electrical", serviceCategory: "Electrical", address: "Velachery, Chennai", rating: 4.9, verified: false },
  ],
  requests: [
    { requestId: 1, customerId: 1, technicianId: 1, technicianName: "Arun Kumar", serviceCategory: "Plumbing", description: "Kitchen sink pipe is leaking and needs repair.", address: "Adyar, Chennai", status: "IN_PROGRESS", preferredDate: dateOffset(1), preferredTime: "10:30", createdAt: new Date().toISOString() },
    { requestId: 2, customerId: 1, technicianId: 1, technicianName: "Arun Kumar", serviceCategory: "Electrical", description: "Installed two ceiling lights safely.", address: "Adyar, Chennai", status: "COMPLETED", preferredDate: dateOffset(-6), preferredTime: "11:00", createdAt: new Date(Date.now() - 6 * 86400000).toISOString() },
    { requestId: 3, customerId: 1, technicianId: null, technicianName: "", serviceCategory: "Plumbing", description: "Bathroom tap is dripping and needs a quick repair.", address: "Adyar, Chennai", status: "PENDING", preferredDate: dateOffset(2), preferredTime: "14:00", createdAt: new Date().toISOString() },
    { requestId: 4, customerId: 1, technicianId: null, technicianName: "", serviceCategory: "Cleaning", description: "Two-bedroom home cleaning.", address: "Adyar, Chennai", status: "PENDING", preferredDate: dateOffset(3), preferredTime: "14:00", createdAt: new Date().toISOString() },
  ],
  categories: [
    { categoryId: 1, name: "Plumbing", description: "Leaks, taps and pipe repairs", active: true },
    { categoryId: 2, name: "Electrical", description: "Lighting, wiring and safe repairs", active: true },
    { categoryId: 3, name: "AC repair", description: "Air conditioner service and repair", active: true },
    { categoryId: 4, name: "Cleaning", description: "Home cleaning services", active: true },
    { categoryId: 5, name: "Carpentry", description: "Furniture and woodwork", active: true },
  ],
  notifications: [
    { notificationId: 1, userId: 1, userType: "CUSTOMER", message: "Arun Kumar is on the way for your plumbing service.", read: false, createdAt: new Date().toISOString() },
    { notificationId: 2, userId: 1, userType: "CUSTOMER", message: "Your electrical service has been completed. Leave a review when you’re ready.", read: true, createdAt: new Date(Date.now() - 2 * 86400000).toISOString() },
  ],
  reviews: [{ reviewId: 1, customerId: 1, customerName: "Hari Customer", technicianId: 1, technicianName: "Arun Kumar", serviceRequestId: 2, rating: 5, comment: "Arrived on time and did a neat job.", createdAt: new Date(Date.now() - 5 * 86400000).toISOString() }],
  payments: [{ paymentId: 1, requestId: 2, amount: 599, paymentStatus: "PAID", paymentDate: new Date(Date.now() - 5 * 86400000).toISOString() }],
});

function readStore() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch { /* recover with fresh demo data when local storage is unavailable */ }
  return initialData();
}

function writeStore(data) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch { /* app remains usable for this session */ }
  return data;
}

export function getDemoData() { return readStore(); }
export function updateDemoData(updater) { const data=readStore(); const updated=updater(data)||data; return writeStore(updated); }
export function getDemoCustomer() {
  const data=readStore();
  try { const session=JSON.parse(localStorage.getItem("homeease.session")||"null"); if(session?.role==="CUSTOMER"&&session.user)return {...session.user,id:session.userId,customerId:session.userId}; return data.customers.find((item)=>String(item.id)===String(session?.userId))||data.customers[0]; } catch { return data.customers[0]; }
}
export function getDemoTechnician() {
  const data=readStore();
  try { const session=JSON.parse(localStorage.getItem("homeease.session")||"null"); if(session?.role==="TECHNICIAN"&&session.user)return {...session.user,id:session.userId,technicianId:session.userId,category:session.user.serviceCategory}; return data.technicians.find((item)=>String(item.id)===String(session?.userId))||data.technicians[0]; } catch { return data.technicians[0]; }
}
export function getHomeEaseSession() { try { return JSON.parse(localStorage.getItem("homeease.session")||"null"); } catch { return null; } }
export function saveApiSession(role, user) { const userId=user.customerId??user.technicianId??user.adminId; localStorage.setItem("homeease.session",JSON.stringify({role,userId,token:user.token,user})); return user; }
export function clearHomeEaseSession() { localStorage.removeItem("homeease.session"); }
export function updateDemoCustomerProfile(profile) { let saved; updateDemoData((data)=>{data.customers[0]={...data.customers[0],...profile,id:1};saved=data.customers[0];return data;});return saved; }
export function updateDemoTechnicianProfile(profile) { let saved; const current=getDemoTechnician(); updateDemoData((data)=>{data.technicians=data.technicians.map((item)=>{if(Number(item.id)===Number(current.id)){saved={...item,...profile};return saved;}return item;});return data;});return saved; }

export function registerDemoCustomer(customer) {
  const data = readStore();
  const email = customer.email.trim().toLowerCase();
  if (data.customers.some((item) => item.email.toLowerCase() === email && Number(item.id) !== 1)) throw new Error("An account with this email already exists.");
  const saved = { name: customer.name, email, phone: customer.phone, address: customer.address, id: 1 };
  data.customers = [saved, ...data.customers.filter((item) => Number(item.id) !== 1)];
  writeStore(data);
  localStorage.setItem("homeease.session", JSON.stringify({ role: "CUSTOMER", userId: saved.id }));
  return saved;
}

export function loginDemo(role, email) {
  const data = readStore();
  const key = role === "TECHNICIAN" ? "technicians" : "customers";
  let user = data[key].find((item) => item.email.toLowerCase() === email.trim().toLowerCase());
  if (!user && role === "CUSTOMER") {
    const displayName=email.split("@")[0].replace(/[._-]+/g," ").replace(/\b\w/g,(letter)=>letter.toUpperCase())||"HomeEase Customer";
    user={...data.customers[0],name:displayName,email:email.trim().toLowerCase(),id:1};
    data.customers=[user,...data.customers.filter((item)=>Number(item.id)!==1)];writeStore(data);
  }
  if (role === "TECHNICIAN" && !user) throw new Error("We couldn't find that professional account. Try the demo account shown below or register first.");
  user ||= data[key][0];
  if (role === "TECHNICIAN" && !user.verified) throw new Error("Your profile is waiting for admin verification. Open the admin dashboard to review the demo request.");
  localStorage.setItem("homeease.session", JSON.stringify({ role, userId: user.id }));
  return user;
}

export function registerDemoTechnician(technician) {
  const data=readStore(); const email=technician.email.trim().toLowerCase();
  if(data.technicians.some((item)=>item.email.toLowerCase()===email)) throw new Error("A professional account with this email already exists.");
  const id=Math.max(0,...data.technicians.map((item)=>Number(item.id)||0))+1;
  const { password, ...profile } = technician;
  const saved={...profile,id,technicianId:id,verified:false,rating:0};
  data.technicians.push(saved);writeStore(data);return saved;
}

export function createDemoRequest(request) {
  const data = readStore();
  const saved = { ...request, requestId: Math.max(0, ...data.requests.map((item) => Number(item.requestId) || 0)) + 1, customerId: request.customerId || getDemoCustomer().id, status: "PENDING", technicianId: null, technicianName: "", createdAt: new Date().toISOString() };
  data.requests.unshift(saved);
  data.notifications.unshift({ notificationId: Date.now(), userId: saved.customerId, userType: "CUSTOMER", message: `Your ${saved.serviceCategory} request has been received. We’re finding a professional for you.`, read: false, createdAt: new Date().toISOString() });
  writeStore(data);
  return saved;
}

export function getDemoRequest(id) { return readStore().requests.find((item) => String(item.requestId) === String(id)); }
export function getDemoCustomerRequests(customerId = 1) { return readStore().requests.filter((item) => String(item.customerId) === String(customerId)).sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt)); }
export function getDemoTechnicianRequests(technicianId = getDemoTechnician().id) { const technician=readStore().technicians.find((item)=>String(item.id)===String(technicianId)); return readStore().requests.filter((item) => String(item.technicianId) === String(technicianId) || (!item.technicianId && item.serviceCategory === technician?.category)); }

export function updateDemoRequest(id, changes) {
  const data = readStore();
  const index = data.requests.findIndex((item) => String(item.requestId) === String(id));
  if (index < 0) throw new Error("Service request could not be found.");
  const oldStatus = data.requests[index].status;
  data.requests[index] = { ...data.requests[index], ...changes };
  if (changes.status && changes.status !== oldStatus) {
    data.notifications.unshift({ notificationId: Date.now(), userId: data.requests[index].customerId, userType: "CUSTOMER", message: `Your ${data.requests[index].serviceCategory} service is now ${changes.status.replaceAll("_", " ").toLowerCase()}.`, read: false, createdAt: new Date().toISOString() });
    if(data.requests[index].technicianId) data.notifications.unshift({ notificationId: Date.now()+1, userId: data.requests[index].technicianId, userType: "TECHNICIAN", message: `Request #${id} moved to ${changes.status.replaceAll("_", " ").toLowerCase()}.`, read: false, createdAt: new Date().toISOString() });
  }
  writeStore(data);
  return data.requests[index];
}

export function getDemoReviews(key, id = 1) { return readStore().reviews.filter((item) => String(item[key]) === String(id)); }
export function addDemoReview(review) {
  const data = readStore();
  const saved = { ...review, reviewId: Date.now(), customerName: getDemoCustomer().name, technicianName: getDemoTechnician().name, createdAt: new Date().toISOString() };
  data.reviews.unshift(saved); writeStore(data); return saved;
}
export function getDemoNotifications(userId = 1, userType = "CUSTOMER") { return readStore().notifications.filter((item) => String(item.userId) === String(userId) && item.userType === userType); }
export function markDemoNotificationRead(id) { const data=readStore(); data.notifications=data.notifications.map((item)=>String(item.notificationId)===String(id)?{...item,read:true}:item); writeStore(data); }
export function getDemoPayments(customerId = 1) { const data=readStore(); const ids=new Set(getDemoCustomerRequests(customerId).map((item)=>item.requestId)); return data.payments.filter((item)=>ids.has(item.requestId)); }
export function completeDemoPayment(requestId) {
  let result;
  const prices={Plumbing:299,Electrical:349,"AC repair":499,Cleaning:399,Painting:999,Carpentry:349};
  updateDemoData((data)=>{
    const request=data.requests.find((item)=>String(item.requestId)===String(requestId));
    if(!request) throw new Error("Service request not found.");
    if(!["COMPLETED","PAID"].includes(request.status)) throw new Error("Payment is available after the service is completed.");
    let payment=data.payments.find((item)=>String(item.requestId)===String(requestId));
    if(!payment){payment={paymentId:Math.max(0,...data.payments.map((item)=>Number(item.paymentId)||0))+1,requestId:Number(request.requestId),amount:prices[request.serviceCategory]||499};data.payments.unshift(payment);}
    payment.paymentStatus="PAID";payment.paymentDate=new Date().toISOString();request.status="PAID";result={...payment};return data;
  });
  return result;
}
export function getDemoCategories() { return readStore().categories; }
export function saveDemoCategories(categories) { const data=readStore(); data.categories=categories; writeStore(data); }

