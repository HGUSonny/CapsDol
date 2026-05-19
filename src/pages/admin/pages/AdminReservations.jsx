import { useState, useEffect } from "react";
import AdminCard from "../components/AdminCard";
import AdminButton from "../components/AdminButton";
import "../admin.css"; // 한 단계 위(src/pages/admin/admin.css) 경로 설정 완료

export default function AdminReservations() {
  const [schedules, setSchedules] = useState([]); // [기능 6, 7] 관리자 예약 신청 및 스케줄 묶음 목록
  const [blocks, setBlocks] = useState([]); // [기능 6, 7] 현재 차단된 블락 목록

  useEffect(() => {
    // TODO: 페이지 진입 시 [기능 6] 기본 범위 예약/블락 목록 받아오기 API 호출
    // 예: fetch('/api/reserv/admin/list')
  }, []);

  // [기능 8] 관리자 개인 일정으로 예약 막기 (Block)
  const handleBlockTime = () => {
    const field = prompt(
      "막을 상담 분야를 입력하세요 (insa, labor, accounting, law 또는 전체 차단은 빈칸):",
    );
    const selectedDate = prompt("막을 날짜를 입력하세요 (YYYY-MM-DD):");
    const selectedTime = prompt("막을 시간을 입력하세요 (HH:MM):");
    const reason = prompt("막는 사유를 입력하세요:");

    if (!selectedDate || !selectedTime)
      return alert("날짜와 시간은 필수 항목입니다.");

    const blockData = {
      field: field ? field.trim() : null,
      selectedDate: `${selectedDate}T00:00:00.000Z`,
      selectedTime: selectedTime.trim(),
      reason: reason || "관리자 사정으로 인한 블락",
    };

    console.log("관리자 일정 블락 요청 데이터 [기능 8]:", blockData);
    // TODO: POST /reserv/admin/block API 호출
    alert("일정이 성공적으로 차단되었습니다.");
  };

  // [기능 9] 막힌 예약 풀기 (Allow/Unblock)
  const handleUnblock = (blockId) => {
    if (window.confirm("선택하신 블락 일정을 해제하시겠습니까?")) {
      console.log("블락 해제 요청 id [기능 9]:", blockId);
      // TODO: 블락 해제 관련 API 또는 상태 업데이트 로직 처리
      alert("블락이 해제되었습니다.");
    }
  };

  // [기능 10 & 11] 관리자 상담 허락 및 불허 결정 처리
  const handleDecision = (reservationId, isApprove) => {
    const reason = isApprove
      ? null
      : prompt("불허 사유를 입력하세요 (미입력 시 기본사유):");

    // API 포맷 양식에 맞춘 데이터 구조화
    const decisionBody = [
      {
        id: reservationId,
        approved: isApprove,
        reason: reason,
      },
    ];

    console.log(`상담 결정 전송 [기능 ${isApprove ? 10 : 11}]:`, decisionBody);
    // TODO: POST /reserv/admin/allow 또는 /reserv/admin/disallow API 호출
    alert(
      isApprove ? "상담 신청을 승인했습니다." : "상담 신청을 불허했습니다.",
    );
  };

  return (
    <div className="adm-page">
      <div className="adm-page-head">
        <div>
          <p className="adm-eyebrow">Reservation Controls</p>
          <h2>종합 예약 행정 관리</h2>
          <span>
            사용자들의 실시간 상담 신청 현황을 승인/불허하거나 특정 타임라인을
            차단합니다.
          </span>
        </div>
        <AdminButton onClick={handleBlockTime}>
          + 특정 시간 예약 막기 (Block)
        </AdminButton>
      </div>

      <div
        className="grid2"
        style={{
          display: "grid",
          gridTemplateColumns: "1.2fr 0.8fr",
          gap: "24px",
        }}
      >
        {/* 왼쪽: 신청 들어온 유저 현황 리스트 [기능 10, 11] */}
        <AdminCard title="실시간 상담 승인 대기 명단 [기능 6, 10, 11]">
          <table
            className="adm-table"
            style={{ width: "100%", borderCollapse: "collapse" }}
          >
            <thead>
              <tr style={{ textAlign: "left", borderBottom: "2px solid #eee" }}>
                <th style={{ padding: "12px" }}>일시/분야</th>
                <th style={{ padding: "12px" }}>회사/신청자</th>
                <th style={{ padding: "12px" }}>상태 및 심사</th>
              </tr>
            </thead>
            <tbody>
              {/* 아래 구조는 백엔드 명세서 구조(schedules 배열 안의 reservations) 기반 예시입니다. */}
              <tr>
                <td style={{ padding: "12px" }}>
                  <strong>2026-11-09</strong> <br />
                  <small style={{ color: "#666" }}>10:00 (법률)</small>
                </td>
                <td style={{ padding: "12px" }}>
                  <strong>Test One Company</strong> <br />
                  <small style={{ color: "#666" }}>
                    test1 (hjkim041113@gmail.com)
                  </small>
                </td>
                <td style={{ padding: "12px" }}>
                  <AdminButton
                    variant="primary"
                    style={{ marginRight: "6px" }}
                    onClick={() => handleDecision(1, true)}
                  >
                    허락
                  </AdminButton>
                  <AdminButton
                    variant="danger"
                    onClick={() => handleDecision(1, false)}
                  >
                    불허
                  </AdminButton>
                </td>
              </tr>
            </tbody>
          </table>
        </AdminCard>

        {/* 오른쪽: 차단된 블락 스케줄 관리 목록 [기능 9] */}
        <AdminCard title="현재 시스템 차단(Block) 목록 [기능 9]">
          <div
            className="adm-block-list"
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            {blocks.length === 0 ? (
              // UI 편의를 위한 가상 데이터 렌더링 예시
              <div
                className="adm-block-item"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "12px",
                  background: "#f9f9f9",
                  borderRadius: "6px",
                }}
              >
                <div>
                  <strong style={{ color: "#d32f2f" }}>
                    [전체 분야 블락] 2026-11-11 13:00
                  </strong>{" "}
                  <br />
                  <small style={{ color: "#666" }}>
                    사유: admin test block
                  </small>
                </div>
                <AdminButton
                  variant="secondary"
                  onClick={() => handleUnblock(1)}
                >
                  해제
                </AdminButton>
              </div>
            ) : (
              blocks.map((block) => (
                <div
                  key={block.id}
                  className="adm-block-item"
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "12px",
                    background: "#f9f9f9",
                    borderRadius: "6px",
                  }}
                >
                  <div>
                    <strong style={{ color: "#d32f2f" }}>
                      [{block.field || "전체"}]{" "}
                      {block.blocked_date.slice(0, 10)} {block.blocked_time}
                    </strong>{" "}
                    <br />
                    <small style={{ color: "#666" }}>
                      사유: {block.reason}
                    </small>
                  </div>
                  <AdminButton
                    variant="secondary"
                    onClick={() => handleUnblock(block.id)}
                  >
                    해제
                  </AdminButton>
                </div>
              ))
            )}
          </div>
        </AdminCard>
      </div>
    </div>
  );
}
