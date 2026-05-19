import { useState } from "react";
import AdminButton from "../components/AdminButton";
import AdminTable from "../components/AdminTable";
import { mockPdfs } from "../mockData";

const columns = [
  { key: "fileName", label: "파일명" },
  { key: "uploadedAt", label: "업로드 날짜" },
  { key: "size", label: "파일 크기" },
  { key: "status", label: "상태" },
];

// 기존 AdminCard.jsx를 삭제했기 때문에,
// 이 페이지 안에서만 사용할 간단한 카드 컴포넌트를 직접 정의합니다.
function AdminCard({ title, action, children }) {
  return (
    <section className="adm-card">
      <div className="adm-card-head">
        <h2>{title}</h2>
        {action}
      </div>

      {children}
    </section>
  );
}

export default function PdfListPage() {
  const [pdfs, setPdfs] = useState(mockPdfs);

  const handleDelete = (target) => {
    if (window.confirm(`${target.fileName} 자료를 삭제할까요?`)) {
      setPdfs((prev) => prev.filter((pdf) => pdf.id !== target.id));
    }
  };

  return (
    <div className="adm-page">
      <div className="adm-page-head">
        <div>
          <p className="adm-eyebrow">PDF Library</p>
          <h2>PDF 자료 목록</h2>
          <span>현재 챗봇에 등록된 자료를 확인합니다.</span>
        </div>
      </div>

      <AdminCard title={`등록된 PDF ${pdfs.length}개`}>
        <AdminTable
          columns={columns}
          rows={pdfs}
          renderActions={(row) => (
            <AdminButton variant="danger" onClick={() => handleDelete(row)}>
              삭제
            </AdminButton>
          )}
        />
      </AdminCard>
    </div>
  );
}
