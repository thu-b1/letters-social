export function normalizeVi(str = "") {
  return String(str)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[đĐ]/g, "d")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Tìm kiếm tiếng Việt thông minh:
 * - Không phân biệt chữ hoa / chữ thường
 * - Không phân biệt có dấu / không dấu (bao gồm đ/Đ -> d)
 * - Hỗ trợ tìm họ + tên không liền kề (VD: "nguyen anh" khớp "Nguyễn Minh Anh", "tran bao" khớp "Trần Quốc Bảo")
 */
export function matchViQuery(targetText, rawQuery) {
  const normQuery = normalizeVi(rawQuery);
  if (!normQuery) return true;

  const normTarget = normalizeVi(targetText);
  if (normTarget.includes(normQuery)) return true;

  const tokens = normQuery.split(" ").filter(Boolean);
  return tokens.every(token => normTarget.includes(token));
}
