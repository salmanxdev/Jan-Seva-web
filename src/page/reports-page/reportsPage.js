import React, { useState, useEffect } from "react";
import "./reportPage.css";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "../../firebase";
import { getAuth, onAuthStateChanged } from "firebase/auth";

const ReportsPage = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [role, setRole] = useState("");

  // Filters
  const [category, setCategory] = useState("Category");
  const [timestamp, setTimestamp] = useState("Timestamp");
  const [area, setArea] = useState("");
  const [queryText, setQueryText] = useState("");

  const [openDropdown, setOpenDropdown] = useState(null);
  const toggleDropdown = (name) =>
    setOpenDropdown(openDropdown === name ? null : name);
  const closeDropdown = () => setOpenDropdown(null);

  // Fetch reports once user is logged in
  useEffect(() => {
    const auth = getAuth();

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setError("User not logged in");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const userDoc = await getDocs(collection(db, "users"));
        const currentUser = userDoc.docs.find((d) => d.id === user.uid);
        if (currentUser) setRole(currentUser.data().role || "");

        const q = query(collection(db, "reports"), orderBy("createdAt", "desc"));
        const snap = await getDocs(q);
        const data = snap.docs.map((doc) => ({
          id: doc.id,
          _selectedStatus: "Update Status",
          _selectedDepartment: "Assign Department",
          ...doc.data(),
        }));
        setReports(data);
      } catch (err) {
        console.error("Error fetching reports:", err);
        setError(err.message || "Unknown error occurred while fetching reports");
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  // Filtering logic
  const filteredReports = reports.filter((report) => {
    const q = queryText.toLowerCase();

    const matchCategory =
      category === "Category" || report.category === category;

    const matchTimestamp =
      timestamp === "Timestamp" ||
      (() => {
        if (!report.createdAt) return false;
        const daysAgo = Math.floor(
          (Date.now() - report.createdAt.seconds * 1000) / (1000 * 60 * 60 * 24)
        );
        if (timestamp === "Latest") return daysAgo === 0;
        if (timestamp === "1 day ago") return daysAgo === 1;
        if (timestamp === "2 days ago") return daysAgo === 2;
        if (timestamp === "3 days ago") return daysAgo === 3;
        return false;
      })();

    const matchArea = !area || report.areaPincode?.toString().includes(area);

    const matchSearch =
      !queryText ||
      report.id?.toLowerCase().includes(q) ||
      report.category?.toLowerCase().includes(q) ||
      report.description?.toLowerCase().includes(q);

    return matchCategory && matchTimestamp && matchArea && matchSearch;
  });

  // Update selected status or department
  const updateReportField = (reportId, field, value) => {
    setReports((prev) =>
      prev.map((r) =>
        r.id === reportId ? { ...r, [field]: value } : r
      )
    );
    closeDropdown();
  };

  return (
    <div className="ReportsPage">
      {/* Filter buttons + search */}
      <div className="btn-search">
        <div className="button-row">
          {/* Category filter */}
          <div className="dropdown">
            <button
              className={category !== "Category" ? "active-filter" : ""}
              onClick={() => toggleDropdown("category")}
            >
              {category} ⌄
            </button>
            {openDropdown === "category" && (
              <div className="dropdown-content">
                {["Road Issue", "Sanitation Issue", "Light Issue"].map(
                  (option) => (
                    <div
                      key={option}
                      className={category === option ? "selected" : ""}
                      onClick={() => {
                        setCategory(option);
                        closeDropdown();
                      }}
                    >
                      {option}
                    </div>
                  )
                )}
              </div>
            )}
          </div>

          {/* Timestamp filter */}
          <div className="dropdown">
            <button
              className={timestamp !== "Timestamp" ? "active-filter" : ""}
              onClick={() => toggleDropdown("timestamp")}
            >
              {timestamp} ⌄
            </button>
            {openDropdown === "timestamp" && (
              <div className="dropdown-content">
                {["Latest", "1 day ago", "2 days ago", "3 days ago"].map(
                  (option) => (
                    <div
                      key={option}
                      className={timestamp === option ? "selected" : ""}
                      onClick={() => {
                        setTimestamp(option);
                        closeDropdown();
                      }}
                    >
                      {option === "Latest" ? "Latest (0 days)" : option}
                    </div>
                  )
                )}
              </div>
            )}
          </div>

          {/* Pincode input filter */}
          <input
            type="text"
            placeholder="Enter Pincode"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            maxLength={6}
            className={`area-input ${area ? "active-filter" : ""}`}
          />
        </div>

        {/* Search box (no image) */}
        <div className="sch">
          <input
            className="search"
            type="text"
            value={queryText}
            onChange={(e) => setQueryText(e.target.value)}
            placeholder="Search reports..."
          />
        </div>
      </div>

      {/* Report Cards */}
      <div className="results">
        {loading ? (
          <p>Loading reports...</p>
        ) : error ? (
          <p style={{ color: "red" }}>Error: {error}</p>
        ) : filteredReports.length === 0 ? (
          <p>No reports found.</p>
        ) : (
          filteredReports.map((report) => (
            <div key={report.id} className="report-card">
              <img
                src={report.photoUrl || report.videoUrl}
                alt="report"
                className="report-img"
              />
              <div className="report-content">
                <h3>{report.category}</h3>
                <p>{report.description || "No description"}</p>
                <p>
                  <b>Area:</b> {report.areaPincode}
                </p>
                <p>
                  <b>Date:</b>{" "}
                  {new Date(report.createdAt?.seconds * 1000).toLocaleDateString()}
                </p>
              </div>

              {/* Report Actions */}
              <div className="report-actions">
                {/* Update Status Dropdown */}
                <div className="dropdown">
                  <button
                    className="active-filter btn-update"
                    onClick={() => toggleDropdown(`status-${report.id}`)}
                  >
                    {report._selectedStatus}
                  </button>
                  {openDropdown === `status-${report.id}` && (
                    <div className="dropdown-content">
                      {[
                        "Verification & Assignment",
                        "Action Scheduled",
                        "Work in Progress",
                        "Resolved & Closed",
                      ].map((option) => (
                        <div
                          key={option}
                          onClick={() =>
                            updateReportField(report.id, "_selectedStatus", option)
                          }
                        >
                          {option}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Assign Department Dropdown */}
                <div className="dropdown">
                  <button
                    className="active-filter btn-assign"
                    onClick={() => toggleDropdown(`department-${report.id}`)}
                  >
                    {report._selectedDepartment}
                  </button>
                  {openDropdown === `department-${report.id}` && (
                    <div className="dropdown-content">
                      {["Electricity Department", "PWD", "Municipal Corporation"].map(
                        (option) => (
                          <div
                            key={option}
                            onClick={() =>
                              updateReportField(report.id, "_selectedDepartment", option)
                            }
                          >
                            {option}
                          </div>
                        )
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ReportsPage;