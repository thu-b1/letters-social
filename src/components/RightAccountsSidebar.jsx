import { useState } from "react";

function getInitials(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length <= 1) return (parts[0] || "SV").slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function RightAccountsSidebar({
  accounts,
  posts,
  activeAccount,
  currentView,
  viewedAccountName,
  onOpenAccountHome,
  onCreateAccount
}) {
  const [addingAccount, setAddingAccount] = useState(false);
  const [newAccName, setNewAccName] = useState("");
  const [newAccDistrict, setNewAccDistrict] = useState("Quận 1, TP.HCM");

  function handleAddSubmit(e) {
    e.preventDefault();
    if (!newAccName.trim()) return;
    onCreateAccount({
      name: newAccName.trim(),
      district: newAccDistrict.trim() || "TP.HCM"
    });
    setNewAccName("");
    setAddingAccount(false);
  }

  return (
    <aside className="right-accounts-sidebar" aria-label="Danh sách tài khoản bên phải">
      <div className="nav-card">
        <div className="nav-card-header between">
          <span className="nav-section-label">
            👥 HOME TỪNG TÀI KHOẢN ({accounts.length})
          </span>
          <button
            type="button"
            className="nav-mini-add"
            onClick={() => setAddingAccount(v => !v)}
            title="Thêm tài khoản mới"
          >
            {addingAccount ? "✕" : "+ Thêm"}
          </button>
        </div>

        {addingAccount && (
          <form className="nav-add-account-form" onSubmit={handleAddSubmit}>
            <input
              type="text"
              value={newAccName}
              onChange={e => setNewAccName(e.target.value)}
              placeholder="Tên tài khoản mới..."
              required
            />
            <input
              type="text"
              value={newAccDistrict}
              onChange={e => setNewAccDistrict(e.target.value)}
              placeholder="Khu vực (VD: Quận 5, TP.HCM)"
            />
            <button type="submit" className="fb-primary-btn">
              Tạo Home tài khoản
            </button>
          </form>
        )}

        <p className="nav-hint-text">
          Chọn một tài khoản để mở trang Home riêng:
        </p>

        <ul className="nav-account-list">
          {accounts.map(acc => {
            const count = posts.filter(p => p.author === acc.name).length;
            const isViewing =
              currentView === "account-home" && viewedAccountName === acc.name;
            const isCurrentLogin = activeAccount.name === acc.name;

            return (
              <li key={acc.id}>
                <button
                  type="button"
                  className={`nav-account-btn ${isViewing ? "active" : ""}`}
                  onClick={() => onOpenAccountHome(acc.name)}
                >
                  <div
                    className="nav-acc-avatar"
                    style={{ background: acc.avatarColor || "#4f46e5" }}
                  >
                    {acc.avatarUrl ? (
                      <img
                        src={acc.avatarUrl}
                        alt={acc.name}
                        className="avatar-img-fill"
                      />
                    ) : (
                      getInitials(acc.name)
                    )}
                  </div>

                  <div className="nav-acc-meta">
                    <div className="nav-acc-name-row">
                      <strong>{acc.name}</strong>
                      {isCurrentLogin && (
                        <span className="me-dot" title="Tài khoản đang sử dụng">
                          Bạn
                        </span>
                      )}
                    </div>
                    <span>
                      {acc.district || acc.role} · {count} bài
                    </span>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}

export default RightAccountsSidebar;
