import { Phone, Mail, MapPin } from "lucide-react";

/** Thanh thông tin liên hệ mỏng trên cùng (học bố cục thanh đầu trang của trang doanh nghiệp B2B). */
export function TopBar() {
  return (
    <div className="hidden bg-navy text-[13px] text-blue-100 md:block">
      <div className="container mx-auto flex h-9 items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <a href="tel:0932685794" className="flex items-center gap-1.5 font-semibold transition-colors hover:text-white">
            <Phone className="h-3.5 w-3.5 text-secondary" aria-hidden="true" /> 0932 685 794
          </a>
          <a href="mailto:phatloctech.ltd@gmail.com" className="flex items-center gap-1.5 transition-colors hover:text-white">
            <Mail className="h-3.5 w-3.5 text-secondary" aria-hidden="true" /> phatloctech.ltd@gmail.com
          </a>
        </div>
        <p className="flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5 text-secondary" aria-hidden="true" />
          491/1 Trường Chinh, P. Tân Bình, TP. Hồ Chí Minh
        </p>
      </div>
    </div>
  );
}
