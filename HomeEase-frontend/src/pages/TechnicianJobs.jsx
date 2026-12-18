// src/pages/TechnicianJobs.jsx

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getDemoTechnician, getDemoTechnicianRequests, updateDemoRequest } from "../services/demoStore";
import { demoFetch as fetch } from "../services/demoApi";
import { backendEnabled } from "../services/auth";
import "./TechnicianJobs.css";

function TechnicianJobs() {
  const navigate = useNavigate();

  const [filter, setFilter] = useState("ALL");
  const [error, setError] = useState("");

  const [jobs, setJobs] = useState(() => getDemoTechnicianRequests().map((request) => ({
    id: request.requestId,
    category: request.serviceCategory,
    description: request.description,
    address: request.address,
    date: request.preferredDate,
    time: request.preferredTime,
    status: request.status,
    customer: "HomeEase customer",
  })));

  const loadBackendJobs = async () => {
    const technician=getDemoTechnician();
    const category=encodeURIComponent(technician.serviceCategory || technician.category);
    const [openResponse, assignedResponse] = await Promise.all([
      fetch(`http://localhost:8080/api/technicians/requests?serviceCategory=${category}`),
      fetch(`http://localhost:8080/api/technicians/${technician.technicianId || technician.id}/jobs`),
    ]);
    if (!openResponse.ok || !assignedResponse.ok) throw new Error("Unable to load your jobs. Please sign in again.");
    const rows=[...await openResponse.json(), ...await assignedResponse.json()];
    const unique=[...new Map(rows.map((row)=>[row.requestId,row])).values()];
    setJobs(unique.map((request)=>({id:request.requestId,category:request.serviceCategory,description:request.description,address:request.address,date:request.preferredDate,time:request.preferredTime,status:request.status,customer:"HomeEase customer"})));
  };

  useEffect(()=>{if(backendEnabled)loadBackendJobs().catch((loadError)=>setError(loadError.message));},[]);

  const updateJob = async (job, status) => {
    const technician=getDemoTechnician();
    if(backendEnabled){try{setError("");const query=new URLSearchParams({technicianId:String(technician.technicianId||technician.id),status});const response=await fetch(`http://localhost:8080/api/technicians/requests/${job.id}/status?${query}`,{method:"PUT"});if(!response.ok)throw new Error("Unable to update this job. Refresh and try again.");await loadBackendJobs();}catch(updateError){setError(updateError.message);}return;}
    updateDemoRequest(job.id, { status, technicianId: technician.id, technicianName: technician.name });
    setJobs(getDemoTechnicianRequests().map((request) => ({ id: request.requestId, category: request.serviceCategory, description: request.description, address: request.address, date: request.preferredDate, time: request.preferredTime, status: request.status, customer: "HomeEase customer" })));
  };

  const filteredJobs =
    filter === "ALL" ? jobs : jobs.filter((job) => job.status === filter);

  const getStatusClass = (status) => {
    switch (status) {
      case "COMPLETED":
        return "job-status completed";
      case "ACCEPTED":
        return "job-status accepted";
      case "IN_PROGRESS":
        return "job-status progress";
      case "PENDING":
        return "job-status pending";
      default:
        return "job-status";
    }
  };

  return (
    <div className="technician-jobs-page">
      <div className="technician-jobs-container">
        <button className="jobs-back-button" onClick={() => navigate(-1)}>
          ← Back
        </button>

        <div className="jobs-header">
          <div>
            <span>HomeEase</span>

            <h1>My Jobs</h1>

            <p>View and manage your assigned service requests.</p>
          </div>

          <div className="jobs-count">{filteredJobs.length} Jobs</div>
        </div>
        {error && <p role="alert" className="technician-login-error">{error}</p>}

        {/* Filters */}

        <div className="jobs-filters">
          {[
            ["ALL", "All Jobs"],
            ["PENDING", "Pending"],
            ["ACCEPTED", "Accepted"],
            ["IN_PROGRESS", "In Progress"],
            ["COMPLETED", "Completed"],
          ].map(([value, label]) => (
            <button
              key={value}
              className={filter === value ? "active" : ""}
              onClick={() => setFilter(value)}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Jobs */}

        <div className="jobs-list">
          {filteredJobs.length === 0 ? (
            <div className="jobs-empty">
              <div>🔧</div>
              <h2>No jobs found</h2>
              <p>There are no service requests under this status.</p>
            </div>
          ) : (
            filteredJobs.map((job) => (
              <div className="job-card" key={job.id}>
                <div className="job-card-header">
                  <div>
                    <span className="job-label">SERVICE REQUEST</span>

                    <h2>#{job.id}</h2>
                  </div>

                  <span className={getStatusClass(job.status)}>
                    {job.status.replace("_", " ")}
                  </span>
                </div>

                <div className="job-main">
                  <div>
                    <span>Category</span>
                    <strong>{job.category}</strong>
                  </div>

                  <div>
                    <span>Customer</span>
                    <strong>{job.customer}</strong>
                  </div>

                  <div>
                    <span>Location</span>
                    <strong>{job.address}</strong>
                  </div>

                  <div>
                    <span>Date</span>
                    <strong>{job.date}</strong>
                  </div>

                  <div>
                    <span>Time</span>
                    <strong>{job.time}</strong>
                  </div>
                </div>

                <div className="job-description">
                  <span>Description</span>
                  <p>{job.description}</p>
                </div>

                <div className="job-actions">
                  <button
                    className="job-details-button"
                    onClick={() => navigate(`/customer/status?requestId=${job.id}`)}
                  >
                    View Details
                  </button>

                  {job.status === "PENDING" && (
                    <>
                      <button
                        className="job-accept-button"
                        onClick={() => updateJob(job, "ACCEPTED")}
                      >
                        Accept
                      </button>

                      <button
                        className="job-reject-button"
                        onClick={() => updateJob(job, "REJECTED")}
                      >
                        Reject
                      </button>
                    </>
                  )}

                  {job.status === "ACCEPTED" && (
                    <button
                      className="job-start-button"
                      onClick={() => updateJob(job, "IN_PROGRESS")}
                    >
                      Start Service
                    </button>
                  )}

                  {job.status === "IN_PROGRESS" && (
                    <button
                      className="job-complete-button"
                      onClick={() => updateJob(job, "COMPLETED")}
                    >
                      Mark Completed
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        <footer className="technician-jobs-footer">
          <span>●</span>
          HomeEase Technician Portal
        </footer>
      </div>
    </div>
  );
}

export default TechnicianJobs;
