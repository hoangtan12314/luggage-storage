import { classesCopy } from "./classes";
import type { Locale, ToursCopy } from "./types";

// The availability card and form wording is mostly the same as for classes, so
// start from that and override what differs for a tour.
const classesEn = classesCopy.en;
const classesVi = classesCopy.vi;

const en: ToursCopy = {
  meta: {
    title: "Day Tours from Ho Chi Minh City: Cu Chi Tunnels & Mekong Delta | Ngõ Saigon",
    description:
      "Book a day tour from District 1 with Ngõ Saigon: the Cu Chi Tunnels half-day tour and the Mekong Delta. Send a request online and pay on arrival.",
  },
  hero: {
    eyebrow: "DAY TOURS",
    h1: "See what lies beyond the city",
    intro:
      "Head out of Saigon for the day: crawl through history at the Cu Chi Tunnels, or follow the rivers into the Mekong Delta.",
    cta: "See the tours",
    photoPlaceholder: "Photos coming soon",
  },
  list: {
    heading: "Our tours",
    blurb: "Choose a tour, then check availability for your date.",
    from: "From",
    perPerson: "per person",
    optionsOne: "1 option",
    optionsMany: "{n} options",
    viewDetails: "View details",
    comingSoon: "Details coming soon",
    pickupHeading: "Where we pick you up",
  },
  detail: {
    breadcrumb: "Tours",
    highlights: "Highlights",
    description: "Full description",
    goodToKnow: "Some facts",
    includes: "What's included",
    extras: "Also available",
    pickup: "Pickup",
    pickupNote: "We agree your pickup point with you on WhatsApp when we confirm your tour.",
    knowBeforeYouGo: "Know before you go",
    requestNote:
      "You send a request first. We check the places, confirm with you on WhatsApp, then email you.",
    payNote: "You pay on arrival — nothing is charged online.",
    changeNote: "To change or cancel, call or message us on {phone}.",
    albumPlaceholder: "Tour photos coming soon",
    album: {
      label: "Photos from this tour",
      previous: "Previous photo",
      next: "Next photo",
      open: "Open photo {n} of {total}",
    },
    departs: "Departs {times}",
    or: "or",
    upTo: "Up to {n} guests",
    overLimit: "This option takes up to {n} guests.",
    back: "back {time}",
    comingSoonTitle: "Booking opens soon",
    comingSoonBody:
      "We are still preparing the price and departure times. Contact us and we will tell you what we can arrange.",
    contactCta: "Call or message {phone}",
  },
  availability: {
    ...classesEn.availability,
    dateHelp: "Tours can be reserved from tomorrow. For a same-day tour, please call us.",
    startTime: "Departure",
  },
  reserve: {
    ...classesEn.reserve,
    contactHelp: "Pick your country code first. We’ll contact you on WhatsApp to confirm your tour.",
    notes: "Pickup address or special requests",
    notesHelp: "Optional. Where are you staying, and is there anything we should know?",
    summary: { ...classesEn.reserve.summary, duration: "Back around", time: "Departure", meetingPoint: "Pickup" },
    requestNotice: {
      title: "You’re placing a request",
      body: "This isn’t a confirmed booking yet. We’ll contact you on WhatsApp to confirm your tour and pickup point, then email you. You pay on arrival.",
    },
    invalid: {
      title: "That selection is no longer available",
      body: "Please choose your tour, date and departure again.",
      cta: "Back to the tours",
    },
  },
};

// TODO: draft translation, to be reviewed by the owner.
const vi: ToursCopy = {
  meta: {
    title: "Tour Trong Ngày từ TP.HCM: Địa Đạo Củ Chi & Miền Tây | Ngõ Saigon",
    description:
      "Đặt tour trong ngày từ Quận 1 cùng Ngõ Saigon: tour địa đạo Củ Chi nửa ngày và đồng bằng sông Cửu Long. Gửi yêu cầu trực tuyến, thanh toán khi đến.",
  },
  hero: {
    eyebrow: "TOUR TRONG NGÀY",
    h1: "Khám phá vùng đất ngoài thành phố",
    intro:
      "Rời Sài Gòn một ngày: tìm hiểu lịch sử tại địa đạo Củ Chi, hoặc xuôi theo sông nước miền Tây.",
    cta: "Xem các tour",
    photoPlaceholder: "Hình ảnh sẽ sớm có",
  },
  list: {
    heading: "Các tour",
    blurb: "Chọn một tour, rồi kiểm tra chỗ trống cho ngày của bạn.",
    from: "Từ",
    perPerson: "mỗi người",
    optionsOne: "1 lựa chọn",
    optionsMany: "{n} lựa chọn",
    viewDetails: "Xem chi tiết",
    comingSoon: "Thông tin sẽ sớm có",
    pickupHeading: "Điểm đón khách",
  },
  detail: {
    breadcrumb: "Tour",
    highlights: "Điểm nổi bật",
    description: "Mô tả chi tiết",
    goodToKnow: "Một vài thông tin",
    includes: "Bao gồm",
    extras: "Lựa chọn khác",
    pickup: "Điểm đón",
    pickupNote: "Chúng tôi sẽ thống nhất điểm đón với bạn qua WhatsApp khi xác nhận tour.",
    knowBeforeYouGo: "Lưu ý trước khi đi",
    requestNote:
      "Bạn gửi yêu cầu trước. Chúng tôi kiểm tra chỗ, xác nhận qua WhatsApp, rồi gửi email cho bạn.",
    payNote: "Thanh toán khi đến — không thu tiền trực tuyến.",
    changeNote: "Để đổi hoặc hủy, vui lòng gọi hoặc nhắn tin cho chúng tôi theo số {phone}.",
    albumPlaceholder: "Hình ảnh tour sẽ sớm có",
    album: {
      label: "Hình ảnh từ tour",
      previous: "Ảnh trước",
      next: "Ảnh tiếp theo",
      open: "Mở ảnh {n} trên {total}",
    },
    departs: "Khởi hành {times}",
    or: "hoặc",
    upTo: "Tối đa {n} khách",
    overLimit: "Lựa chọn này nhận tối đa {n} khách.",
    back: "về {time}",
    comingSoonTitle: "Sắp mở đặt chỗ",
    comingSoonBody:
      "Chúng tôi đang chuẩn bị giá và giờ khởi hành. Hãy liên hệ để được tư vấn.",
    contactCta: "Gọi hoặc nhắn {phone}",
  },
  availability: {
    ...classesVi.availability,
    dateHelp: "Có thể đặt tour từ ngày mai. Nếu muốn đi trong ngày, vui lòng gọi cho chúng tôi.",
    startTime: "Giờ khởi hành",
  },
  reserve: {
    ...classesVi.reserve,
    contactHelp: "Chọn mã quốc gia trước. Chúng tôi sẽ liên hệ qua WhatsApp để xác nhận tour.",
    notes: "Địa chỉ đón hoặc yêu cầu riêng",
    notesHelp: "Không bắt buộc. Bạn đang ở đâu, và chúng tôi cần lưu ý gì?",
    summary: { ...classesVi.reserve.summary, duration: "Về khoảng", time: "Khởi hành", meetingPoint: "Điểm đón" },
    requestNotice: {
      title: "Bạn đang gửi một yêu cầu đặt chỗ",
      body: "Đây chưa phải là đặt chỗ đã được xác nhận. Chúng tôi sẽ liên hệ qua WhatsApp để xác nhận tour và điểm đón, sau đó gửi email. Bạn thanh toán khi đến.",
    },
    invalid: {
      title: "Lựa chọn này không còn khả dụng",
      body: "Vui lòng chọn lại tour, ngày và giờ khởi hành.",
      cta: "Quay lại các tour",
    },
  },
};

export const toursCopy: Record<Locale, ToursCopy> = { en, vi };
