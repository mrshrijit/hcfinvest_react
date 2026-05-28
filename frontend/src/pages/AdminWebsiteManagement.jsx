import React, { useState, useEffect } from "react";
import AdminLayout from "../components/AdminLayout";
import { 
  FileText, 
  MessageSquare, 
  Mail, 
  Settings as SettingsIcon, 
  Plus, 
  PenTool,
  Clock,
  Trash2,
  CheckCircle,
  X
} from "lucide-react";
import { toast } from "react-toastify";

const AdminWebsiteManagement = () => {
  const [activeTab, setActiveTab] = useState("blogs");
  const [isBlogModalOpen, setIsBlogModalOpen] = useState(false);
  
  // Local state for mock data since backend is simple
  const [blogs, setBlogs] = useState([]);
  const [testimonials, setTestimonials] = useState([
    { id: 1, name: "Alex Mercer", role: "Elite Trader", rating: 5, content: "HCF Invest changed my perspective on Forex. The spreads are unmatched." },
    { id: 2, name: "Sarah Connor", role: "Portfolio Manager", rating: 5, content: "Reliable, transparent, and built with state-of-the-art execution. Highly recommended." }
  ]);
  const [leads, setLeads] = useState([
    { id: 1, name: "James Cole", email: "james@example.com", message: "Interested in the corporate partner network details. Please reach out.", date: "2026-05-26", status: "new" },
    { id: 2, name: "Maria Hill", email: "maria@shield.gov", message: "Do you offer API integrations for institutional liquidity matching?", date: "2026-05-25", status: "replied" }
  ]);
  const [settings, setSettings] = useState({
    siteName: "HCF Invest",
    metaTitle: "HCF Invest | Next-Gen Forex & CFD Trading Portal",
    supportEmail: "support@hcfinvest.com",
    phoneSupport: "+1 (800) 243-5590",
    maintenanceMode: false
  });

  // Blog Form State
  const [blogForm, setBlogForm] = useState({
    title: "",
    author: "Admin Team",
    category: "Market Analysis",
    content: ""
  });

  const handleCreateBlog = (e) => {
    e.preventDefault();
    if (!blogForm.title || !blogForm.content) {
      toast.warning("Please fill out all required fields ⚠️");
      return;
    }
    const newBlog = {
      id: Date.now(),
      ...blogForm,
      date: new Date().toISOString().slice(0, 10)
    };
    setBlogs([newBlog, ...blogs]);
    setIsBlogModalOpen(false);
    setBlogForm({ title: "", author: "Admin Team", category: "Market Analysis", content: "" });
    toast.success("Blog post created successfully! 📝");
  };

  const handleDeleteBlog = (id) => {
    if (window.confirm("Are you sure you want to delete this blog post?")) {
      setBlogs(blogs.filter(blog => blog.id !== id));
      toast.success("Blog post removed successfully 🗑️");
    }
  };

  const handleToggleLeadStatus = (id) => {
    setLeads(leads.map(lead => {
      if (lead.id === id) {
        const nextStatus = lead.status === "new" ? "replied" : "new";
        toast.info(`Lead status marked as ${nextStatus === "replied" ? "Replied" : "New"} 📬`);
        return { ...lead, status: nextStatus };
      }
      return lead;
    }));
  };

  const handleSaveSettings = (e) => {
    e.preventDefault();
    toast.success("Website configuration saved successfully! ⚙️");
  };

  return (
    <AdminLayout 
      title="Website Manager" 
      subtitle="Control your corporate website content and settings"
    >
      <div 
        style={{ 
          fontFamily: "'Manrope', sans-serif",
          color: "#1e293b",
          minHeight: "80vh",
          padding: "10px 0"
        }}
      >
        {/* Main Content Card Container */}
        <div 
          style={{
            background: "#ffffff",
            borderRadius: "1.5rem",
            border: "1px solid #e2e8f0",
            boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.02)",
            padding: "24px",
            position: "relative"
          }}
        >
          {/* Header Action Block */}
          <div 
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "30px",
              flexWrap: "wrap",
              gap: "16px"
            }}
          >
            <div>
              <h2 style={{ fontSize: "1.5rem", fontWeight: "700", color: "#0f172a", margin: 0 }}>Website Manager</h2>
              <p style={{ fontSize: "0.875rem", color: "#64748b", margin: "4px 0 0 0" }}>Control your corporate website content and settings</p>
            </div>

            {/* Context-aware Premium Header Button */}
            {activeTab === "blogs" && (
              <button 
                onClick={() => setIsBlogModalOpen(true)}
                style={{
                  backgroundColor: "#2563eb",
                  color: "#ffffff",
                  border: "none",
                  borderRadius: "12px",
                  padding: "12px 20px",
                  fontSize: "0.875rem",
                  fontWeight: "600",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  boxShadow: "0 4px 6px -1px rgba(37, 99, 235, 0.2)",
                  transition: "all 0.2s ease",
                  fontFamily: "'Manrope', sans-serif"
                }}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = "#1d4ed8"}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = "#2563eb"}
              >
                <Plus size={18} />
                <span>New Blog Post</span>
              </button>
            )}
          </div>

          {/* Premium Sub-Navigation Tabs */}
          <div 
            style={{
              display: "flex",
              borderBottom: "2px solid #f1f5f9",
              marginBottom: "24px",
              gap: "8px",
              overflowX: "auto",
              scrollbarWidth: "none"
            }}
          >
            {[
              { id: "blogs", label: "Blog Posts", icon: FileText },
              { id: "testimonials", label: "Testimonials", icon: MessageSquare },
              { id: "leads", label: "Contact Leads", icon: Mail },
              { id: "settings", label: "Settings", icon: SettingsIcon }
            ].map((tab) => {
              const TabIcon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "14px 24px",
                    backgroundColor: "transparent",
                    border: "none",
                    borderBottom: isActive ? "3px solid #2563eb" : "3px solid transparent",
                    color: isActive ? "#2563eb" : "#64748b",
                    fontSize: "0.95rem",
                    fontWeight: isActive ? "700" : "500",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    marginBottom: "-2px",
                    whiteSpace: "nowrap",
                    fontFamily: "'Manrope', sans-serif"
                  }}
                >
                  <TabIcon size={18} style={{ color: isActive ? "#2563eb" : "#94a3b8" }} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Panel Content */}
          <div style={{ minHeight: "400px" }}>
            
            {/* BLOGS TAB */}
            {activeTab === "blogs" && (
              <div>
                {blogs.length === 0 ? (
                  <div 
                    style={{
                      border: "2px dashed #cbd5e1",
                      borderRadius: "1rem",
                      padding: "80px 40px",
                      textAlign: "center",
                      color: "#64748b",
                      backgroundColor: "#f8fafc",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "12px"
                    }}
                  >
                    <PenTool size={48} style={{ color: "#94a3b8", marginBottom: "8px" }} />
                    <p style={{ fontSize: "1rem", fontWeight: "600", margin: 0 }}>No blogs found. Create your first post.</p>
                    <button 
                      onClick={() => setIsBlogModalOpen(true)}
                      style={{
                        backgroundColor: "#f1f5f9",
                        color: "#2563eb",
                        border: "1px solid #e2e8f0",
                        padding: "8px 16px",
                        borderRadius: "8px",
                        fontSize: "0.875rem",
                        fontWeight: "600",
                        cursor: "pointer",
                        marginTop: "8px",
                        fontFamily: "'Manrope', sans-serif"
                      }}
                      onMouseOver={(e) => e.currentTarget.style.backgroundColor = "#e2e8f0"}
                      onMouseOut={(e) => e.currentTarget.style.backgroundColor = "#f1f5f9"}
                    >
                      + Create Post
                    </button>
                  </div>
                ) : (
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "20px" }}>
                    {blogs.map((blog) => (
                      <div 
                        key={blog.id}
                        style={{
                          border: "1px solid #e2e8f0",
                          borderRadius: "1rem",
                          padding: "20px",
                          backgroundColor: "#ffffff",
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "between",
                          boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
                          transition: "box-shadow 0.2s ease"
                        }}
                      >
                        <div>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "12px" }}>
                            <span style={{ fontSize: "0.75rem", fontWeight: "700", color: "#2563eb", backgroundColor: "#eff6ff", padding: "4px 8px", borderRadius: "20px" }}>
                              {blog.category}
                            </span>
                            <span style={{ fontSize: "0.75rem", color: "#94a3b8" }}>{blog.date}</span>
                          </div>
                          <h3 style={{ fontSize: "1.1rem", fontWeight: "700", margin: "0 0 8px 0", color: "#0f172a" }}>{blog.title}</h3>
                          <p style={{ fontSize: "0.875rem", color: "#475569", margin: "0 0 16px 0", lineHeight: "1.5", display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                            {blog.content}
                          </p>
                        </div>
                        <div style={{ borderTop: "1px solid #f1f5f9", paddingTop: "12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <span style={{ fontSize: "0.75rem", color: "#64748b" }}>By: {blog.author}</span>
                          <button 
                            onClick={() => handleDeleteBlog(blog.id)}
                            style={{
                              backgroundColor: "transparent",
                              border: "none",
                              color: "#ef4444",
                              cursor: "pointer",
                              padding: "4px",
                              borderRadius: "6px"
                            }}
                            title="Delete"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TESTIMONIALS TAB */}
            {activeTab === "testimonials" && (
              <div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "20px" }}>
                  {testimonials.map((t) => (
                    <div 
                      key={t.id}
                      style={{
                        border: "1px solid #e2e8f0",
                        borderRadius: "1rem",
                        padding: "20px",
                        backgroundColor: "#ffffff",
                        boxShadow: "0 1px 3px rgba(0,0,0,0.05)"
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                        <div>
                          <h4 style={{ fontSize: "0.95rem", fontWeight: "700", color: "#0f172a", margin: 0 }}>{t.name}</h4>
                          <p style={{ fontSize: "0.75rem", color: "#64748b", margin: 0 }}>{t.role}</p>
                        </div>
                        <div style={{ color: "#eab308", display: "flex", gap: "2px" }}>
                          {"★".repeat(t.rating)}
                        </div>
                      </div>
                      <p style={{ fontSize: "0.875rem", color: "#475569", margin: 0, lineHeight: "1.5", italic: "true" }}>
                        "{t.content}"
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CONTACT LEADS TAB */}
            {activeTab === "leads" && (
              <div style={{ border: "1px solid #e2e8f0", borderRadius: "1rem", overflow: "hidden" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                  <thead>
                    <tr style={{ backgroundColor: "#f8fafc", borderBottom: "1px solid #e2e8f0" }}>
                      <th style={{ padding: "14px 20px", fontSize: "0.75rem", fontWeight: "700", color: "#475569", uppercase: "true", letterSpacing: "0.05em" }}>Contact Identity</th>
                      <th style={{ padding: "14px 20px", fontSize: "0.75rem", fontWeight: "700", color: "#475569", uppercase: "true", letterSpacing: "0.05em" }}>Query/Message</th>
                      <th style={{ padding: "14px 20px", fontSize: "0.75rem", fontWeight: "700", color: "#475569", uppercase: "true", letterSpacing: "0.05em" }}>Received Date</th>
                      <th style={{ padding: "14px 20px", fontSize: "0.75rem", fontWeight: "700", color: "#475569", uppercase: "true", letterSpacing: "0.05em" }}>Status</th>
                      <th style={{ padding: "14px 20px", fontSize: "0.75rem", fontWeight: "700", color: "#475569", uppercase: "true", letterSpacing: "0.05em", textAlign: "right" }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads.map((l) => (
                      <tr key={l.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                        <td style={{ padding: "16px 20px" }}>
                          <div style={{ fontWeight: "700", color: "#0f172a" }}>{l.name}</div>
                          <div style={{ fontSize: "0.75rem", color: "#64748b" }}>{l.email}</div>
                        </td>
                        <td style={{ padding: "16px 20px", fontSize: "0.875rem", color: "#475569", maxWidth: "300px", textOverflow: "ellipsis", overflow: "hidden", whiteSpace: "nowrap" }}>
                          {l.message}
                        </td>
                        <td style={{ padding: "16px 20px", fontSize: "0.875rem", color: "#64748b" }}>
                          {l.date}
                        </td>
                        <td style={{ padding: "16px 20px" }}>
                          <span style={{
                            fontSize: "0.75rem",
                            fontWeight: "700",
                            padding: "4px 8px",
                            borderRadius: "20px",
                            backgroundColor: l.status === "new" ? "#fef3c7" : "#dcfce7",
                            color: l.status === "new" ? "#d97706" : "#15803d",
                            border: `1px solid ${l.status === "new" ? "#fde68a" : "#bbf7d0"}`
                          }}>
                            {l.status === "new" ? "New Lead" : "Replied"}
                          </span>
                        </td>
                        <td style={{ padding: "16px 20px", textAlign: "right" }}>
                          <button
                            onClick={() => handleToggleLeadStatus(l.id)}
                            style={{
                              backgroundColor: l.status === "new" ? "#eff6ff" : "#f1f5f9",
                              color: l.status === "new" ? "#2563eb" : "#64748b",
                              border: "none",
                              padding: "6px 12px",
                              borderRadius: "6px",
                              fontSize: "0.75rem",
                              fontWeight: "600",
                              cursor: "pointer",
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "4px",
                              fontFamily: "'Manrope', sans-serif"
                            }}
                          >
                            <CheckCircle size={14} />
                            <span>{l.status === "new" ? "Mark Replied" : "Mark New"}</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* SETTINGS TAB */}
            {activeTab === "settings" && (
              <form onSubmit={handleSaveSettings} style={{ maxWidth: "600px" }}>
                <div style={{ marginBottom: "20px" }}>
                  <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "600", color: "#475569", marginBottom: "6px" }}>Site Name *</label>
                  <input
                    type="text"
                    value={settings.siteName}
                    onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "10px",
                      border: "1px solid #cbd5e1",
                      borderRadius: "8px",
                      fontSize: "0.875rem",
                      fontFamily: "'Manrope', sans-serif"
                    }}
                    required
                  />
                </div>

                <div style={{ marginBottom: "20px" }}>
                  <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "600", color: "#475569", marginBottom: "6px" }}>Meta SEO Title *</label>
                  <input
                    type="text"
                    value={settings.metaTitle}
                    onChange={(e) => setSettings({ ...settings, metaTitle: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "10px",
                      border: "1px solid #cbd5e1",
                      borderRadius: "8px",
                      fontSize: "0.875rem",
                      fontFamily: "'Manrope', sans-serif"
                    }}
                    required
                  />
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "20px" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "600", color: "#475569", marginBottom: "6px" }}>Support Email *</label>
                    <input
                      type="email"
                      value={settings.supportEmail}
                      onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
                      style={{
                        width: "100%",
                        padding: "10px",
                        border: "1px solid #cbd5e1",
                        borderRadius: "8px",
                        fontSize: "0.875rem",
                        fontFamily: "'Manrope', sans-serif"
                      }}
                      required
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "600", color: "#475569", marginBottom: "6px" }}>Phone Support *</label>
                    <input
                      type="text"
                      value={settings.phoneSupport}
                      onChange={(e) => setSettings({ ...settings, phoneSupport: e.target.value })}
                      style={{
                        width: "100%",
                        padding: "10px",
                        border: "1px solid #cbd5e1",
                        borderRadius: "8px",
                        fontSize: "0.875rem",
                        fontFamily: "'Manrope', sans-serif"
                      }}
                      required
                    />
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "30px", border: "1px solid #cbd5e1", padding: "16px", borderRadius: "10px" }}>
                  <input
                    type="checkbox"
                    id="maintenance"
                    checked={settings.maintenanceMode}
                    onChange={(e) => setSettings({ ...settings, maintenanceMode: e.target.checked })}
                    style={{ width: "16px", height: "16px", cursor: "pointer" }}
                  />
                  <div>
                    <label htmlFor="maintenance" style={{ display: "block", fontSize: "0.875rem", fontWeight: "600", color: "#0f172a", cursor: "pointer" }}>Enable Maintenance Mode</label>
                    <span style={{ fontSize: "0.75rem", color: "#64748b" }}>Take corporate website offline for maintenance. Admin panel remains accessible.</span>
                  </div>
                </div>

                <button
                  type="submit"
                  style={{
                    backgroundColor: "#2563eb",
                    color: "#ffffff",
                    border: "none",
                    padding: "12px 24px",
                    borderRadius: "10px",
                    fontSize: "0.875rem",
                    fontWeight: "600",
                    cursor: "pointer",
                    fontFamily: "'Manrope', sans-serif"
                  }}
                >
                  Save Configuration
                </button>
              </form>
            )}

          </div>
        </div>
      </div>

      {/* NEW BLOG POST PREMIUM MODAL DIALOG */}
      {isBlogModalOpen && (
        <div 
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(15, 23, 42, 0.4)",
            backdropFilter: "blur(4px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
            fontFamily: "'Manrope', sans-serif"
          }}
        >
          <div 
            style={{
              backgroundColor: "#ffffff",
              borderRadius: "1.5rem",
              width: "100%",
              maxWidth: "600px",
              padding: "24px",
              boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <h3 style={{ fontSize: "1.25rem", fontWeight: "700", color: "#0f172a", margin: 0 }}>Create New Blog Post</h3>
              <button 
                onClick={() => setIsBlogModalOpen(false)}
                style={{
                  backgroundColor: "#f1f5f9",
                  border: "none",
                  borderRadius: "50%",
                  width: "32px",
                  height: "32px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  color: "#64748b"
                }}
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateBlog}>
              <div style={{ marginBottom: "16px" }}>
                <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "600", color: "#475569", marginBottom: "6px" }}>Post Title *</label>
                <input
                  type="text"
                  placeholder="Enter a compelling title"
                  value={blogForm.title}
                  onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: "1px solid #cbd5e1",
                    borderRadius: "8px",
                    fontSize: "0.875rem",
                    fontFamily: "'Manrope', sans-serif"
                  }}
                  required
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "600", color: "#475569", marginBottom: "6px" }}>Author Name</label>
                  <input
                    type="text"
                    value={blogForm.author}
                    onChange={(e) => setBlogForm({ ...blogForm, author: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "10px",
                      border: "1px solid #cbd5e1",
                      borderRadius: "8px",
                      fontSize: "0.875rem",
                      fontFamily: "'Manrope', sans-serif"
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "600", color: "#475569", marginBottom: "6px" }}>Category</label>
                  <select
                    value={blogForm.category}
                    onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "10px",
                      border: "1px solid #cbd5e1",
                      borderRadius: "8px",
                      fontSize: "0.875rem",
                      fontFamily: "'Manrope', sans-serif",
                      backgroundColor: "#fff"
                    }}
                  >
                    <option value="Market Analysis">Market Analysis</option>
                    <option value="Crypto Outlook">Crypto Outlook</option>
                    <option value="Trading Tips">Trading Tips</option>
                    <option value="Platform Updates">Platform Updates</option>
                  </select>
                </div>
              </div>

              <div style={{ marginBottom: "20px" }}>
                <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "600", color: "#475569", marginBottom: "6px" }}>Post Content *</label>
                <textarea
                  rows={6}
                  placeholder="Write your article body here..."
                  value={blogForm.content}
                  onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: "1px solid #cbd5e1",
                    borderRadius: "8px",
                    fontSize: "0.875rem",
                    fontFamily: "'Manrope', sans-serif",
                    lineHeight: "1.5"
                  }}
                  required
                />
              </div>

              <div style={{ display: "flex", justifyContent: "end", gap: "10px" }}>
                <button
                  type="button"
                  onClick={() => setIsBlogModalOpen(false)}
                  style={{
                    backgroundColor: "#f1f5f9",
                    color: "#475569",
                    border: "none",
                    borderRadius: "10px",
                    padding: "10px 20px",
                    fontSize: "0.875rem",
                    fontWeight: "600",
                    cursor: "pointer",
                    fontFamily: "'Manrope', sans-serif"
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    backgroundColor: "#2563eb",
                    color: "#ffffff",
                    border: "none",
                    borderRadius: "10px",
                    padding: "10px 20px",
                    fontSize: "0.875rem",
                    fontWeight: "600",
                    cursor: "pointer",
                    fontFamily: "'Manrope', sans-serif"
                  }}
                >
                  Publish Article
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminWebsiteManagement;
