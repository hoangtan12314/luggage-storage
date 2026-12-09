import type { Tour } from "../config";
import type { Locale } from "./types";

export type TourText = Pick<
  Tour,
  "title" | "highlights" | "description" | "facts" | "includes" | "extras"
> & { optionNames: Record<string, string> };

// TODO: draft translation, to be reviewed by the owner.
const VI: Record<Tour["slug"], TourText> = {
  "cu-chi-tunnels": {
    title: "Tour Địa Đạo Củ Chi Nửa Ngày",
    optionNames: { "cu-chi-group": "Tour ghép đoàn", "cu-chi-small-group": "Tour nhóm nhỏ" },
    highlights: [
      "Ngắm đồng lúa, sông, đàn vịt và trâu trên đường rời thành phố",
      "Đi qua các đoạn địa đạo dưới lòng đất",
      "Khám phá những góc khuất của hệ thống địa đạo",
      "Hình dung cuộc sống hằng ngày của các chiến sĩ du kích",
      "Tùy chọn: bắn thử súng AK-47, loại súng được dùng trong chiến tranh",
    ],
    description:
      "Chuyến đi nửa ngày từ TP.HCM đến địa đạo Củ Chi, khởi hành buổi sáng hoặc buổi chiều. Ngắm cảnh đồng quê trên đường đi, rồi khám phá một phần mạng lưới địa đạo cùng hướng dẫn viên.",
    facts: [
      {
        title: "Quy mô huyền thoại",
        text: "Hơn 220 km đường hầm với cửa sập, khu sinh hoạt, bếp, kho chứa và xưởng vũ khí.",
      },
      {
        title: "Kỹ thuật sinh tồn",
        text: "Tìm hiểu về các loại bẫy, lỗ thông hơi ngụy trang khéo léo và cuộc sống dưới lòng đất.",
      },
    ],
    includes: [
      "Xe buýt hoặc xe nhỏ có máy lạnh",
      "Hướng dẫn viên nói tiếng Anh",
      "Vé tham quan",
      "Khoai mì",
      "Nước suối",
    ],
    extras: ["Có thể đi địa đạo Củ Chi bằng tàu cao tốc — hãy ghi trong yêu cầu của bạn."],
  },
  "mekong-delta": {
    title: "Tour Đồng Bằng Sông Cửu Long",
    optionNames: {},
    highlights: [],
    description:
      "Chuyến đi từ TP.HCM về miền Tây. Chúng tôi đang chuẩn bị lịch trình, giờ khởi hành và giá — hãy gọi hoặc nhắn tin nếu bạn muốn đi.",
    facts: [],
    includes: [],
    extras: [],
  },
};

/** A tour's text in the requested language (plain data, safe to pass to the client). */
export function localizeTour(tour: Tour, locale: Locale): TourText {
  if (locale === "vi") return VI[tour.slug];
  return {
    title: tour.title,
    optionNames: Object.fromEntries(tour.options.map((o) => [o.id, o.name])),
    highlights: tour.highlights,
    description: tour.description,
    facts: tour.facts,
    includes: tour.includes,
    extras: tour.extras,
  };
}
