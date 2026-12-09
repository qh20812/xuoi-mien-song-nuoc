import type { NavigationItem } from "@/lib/contracts/site";
import { routes } from "@/lib/routes";

export const primaryNavigation: NavigationItem[] = [
  { label: "Tour", href: routes.tours },
  { label: "Điểm đến", href: routes.destinations },
  { label: "Ẩm thực", href: routes.cuisines },
  { label: "Kinh nghiệm", href: routes.posts },
  { label: "Tra cứu đơn", href: routes.orderLookup },
];
