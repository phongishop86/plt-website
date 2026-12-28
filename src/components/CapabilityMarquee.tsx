const ITEMS = [
  "Camera an ninh",
  "Mạng LAN & WiFi",
  "Máy chủ & sao lưu",
  "IT Helpdesk",
  "Chữ ký số",
  "Hóa đơn điện tử",
  "Phần mềm bản quyền",
  "Máy tính & thiết bị văn phòng",
  "Trợ lý AI cho đội IT",
];

/** Dải chữ chạy ngang liệt kê năng lực thật của PLT (không dùng logo/đối tác chưa xác thực). */
export function CapabilityMarquee() {
  const row = (hidden: boolean) =>
    ITEMS.map((t) => (
      <span
        key={t + hidden}
        aria-hidden={hidden || undefined}
        className="whitespace-nowrap text-lg font-black italic text-primary/80 md:text-xl"
      >
        {t}
        <span className="mx-6 text-secondary" aria-hidden="true">•</span>
      </span>
    ));
  return (
    <div className="marquee overflow-hidden border-y border-slate-200 bg-white py-5" aria-label="Năng lực của Phát Lộc Tech">
      <div className="marquee-track flex w-max items-center">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
