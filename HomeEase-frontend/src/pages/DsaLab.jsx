import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { demoFetch as fetch } from "../services/demoApi";
import { backendEnabled } from "../services/auth";
import { getHomeEaseSession } from "../services/demoStore";
import "./DsaLab.css";

const sections = [
  ["searching", "Searching", "Find a service request with linear and binary search."],
  ["sorting", "Sorting", "Order request IDs with merge sort and quicksort."],
  ["hashing", "Hashing", "Group request IDs by category using a HashMap."],
  ["linkedList", "Linked list", "Store service history in a custom singly linked list."],
  ["stack", "Stack", "Track job status changes with last in, first out behavior."],
  ["queue", "Queue", "Process pending requests in first in, first out order."],
  ["tree", "Binary search tree", "Organize categories and traverse them in sorted order."],
  ["recursion", "Recursion", "Calculate tree height and search categories recursively."],
];

export default function DsaLab() {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const response = await fetch("http://localhost:8080/api/dsa/showcase");
      if (!response.ok) throw new Error("Unable to load the DSA examples. Sign in as admin and try again.");
      setData(await response.json());
    } catch (loadError) {
      setError(loadError.message || "Unable to load the DSA examples.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (backendEnabled && getHomeEaseSession()?.role !== "ADMIN") {
      navigate("/admin/login");
      return;
    }
    load();
  }, [load, navigate]);

  return <main className="dsa-lab-page"><div className="dsa-lab-shell">
    <button className="dsa-back" onClick={() => navigate("/admin/dashboard")}>← Admin dashboard</button>
    <header className="dsa-hero"><div><span className="dsa-kicker">HOME EASE · CAPSTONE LEARNING LAB</span><h1>Data structures<br />in the <em>real workflow.</em></h1><p>Explore searching, sorting, hashing, and the structures used to organize HomeEase requests.</p></div><button className="dsa-run" onClick={load} disabled={loading}>{loading ? "Running examples…" : "Run examples ↻"}</button></header>
    {data?.dataSource && <div className="dsa-source">{data.dataSource}</div>}
    {error && <div className="dsa-error" role="alert">{error}</div>}
    {loading && !data ? <div className="dsa-loading">Loading the DSA showcase…</div> : <div className="dsa-grid">{sections.map(([key,title,description])=><article className="dsa-card" key={key}><div className="dsa-card-head"><span>{title}</span><i>JAVA</i></div><p>{description}</p><pre>{JSON.stringify(data?.[key] || {},null,2)}</pre></article>)}</div>}
    <footer className="dsa-viva-note"><strong>Viva tip</strong><span>Explain why the data structure fits the job, its time and space cost, and what changes when the input grows.</span></footer>
  </div></main>;
}
