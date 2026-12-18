import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { demoFetch as fetch } from "../services/demoApi";
import { getDemoTechnician } from "../services/demoStore";
import "./TechnicianNotifications.css";

function TechnicianNotifications() {
  const navigate=useNavigate();
  const technician=getDemoTechnician();
  const userId=technician.technicianId || technician.id;
  const [notifications,setNotifications]=useState([]);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState("");
  const load=useCallback(async()=>{try{setError("");const response=await fetch(`http://localhost:8080/api/notifications?userId=${userId}&userType=TECHNICIAN`);if(!response.ok)throw new Error("Unable to load updates.");const data=await response.json();setNotifications(data.map((item)=>({id:item.notificationId,title:item.message?.toLowerCase().includes("new ")?"New service request":"Service update",message:item.message,time:new Date(item.createdAt).toLocaleString(),read:item.read})));}catch(loadError){setError(loadError.message||"Unable to load updates.");}finally{setLoading(false);}},[userId]);
  useEffect(()=>{load();},[load]);
  const markAsRead=async(id)=>{try{const response=await fetch(`http://localhost:8080/api/notifications/${id}/read`,{method:"PUT"});if(!response.ok)throw new Error("Unable to update this notification.");await load();}catch(updateError){setError(updateError.message);}};
  const unreadCount=notifications.filter((item)=>!item.read).length;

  return <div className="technician-notifications-page"><div className="technician-notifications-container"><button className="technician-notifications-back" onClick={()=>navigate("/technician/dashboard")}>← Dashboard</button><div className="technician-notifications-header"><div><span>HomeEase</span><h1>Notifications</h1><p>Stay updated with your service requests and activities.</p></div><div className="technician-unread-badge">🔔 {unreadCount} unread</div></div>{error&&<div role="alert" className="technician-notification-error">{error}</div>}<div className="technician-notifications-card">{loading?<div className="technician-empty-notifications"><p>Loading your updates…</p></div>:notifications.length===0?<div className="technician-empty-notifications"><div className="technician-empty-icon">🔔</div><h2>No notifications</h2><p>You're all caught up. New updates will appear here.</p></div>:notifications.map((notification)=><div key={notification.id} className={`technician-notification-item ${notification.read?"read":"unread"}`}><div className="technician-notification-icon">{notification.read?"✓":"!"}</div><div className="technician-notification-content"><div className="technician-notification-title"><h3>{notification.title}</h3>{!notification.read&&<span>NEW</span>}</div><p>{notification.message}</p><small>{notification.time}</small></div>{!notification.read&&<button className="technician-read-button" onClick={()=>markAsRead(notification.id)}>Mark as read</button>}</div>)}</div><footer className="technician-notifications-footer"><span>●</span> HomeEase Technician Portal</footer></div></div>;
}

export default TechnicianNotifications;
