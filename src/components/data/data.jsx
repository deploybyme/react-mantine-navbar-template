import {
  IconAdjustments,
  IconTruckLoading,
  IconScan,
  IconHome2Filled,
  IconPackageImport,
} from "@tabler/icons-react";

export const HOME_HREF = "/app/home";

export const MOBILE_NAV = [
  { label: "Home",     href: HOME_HREF,           icon: IconHome2Filled,   color: "#2575ff" },
  { label: "Allocate", href: "/app/allocate",     icon: IconAdjustments,   color: "#40c057" },
  { label: "Issue",    href: "/app/item/issue",   icon: IconTruckLoading,  color: "#fd7e14" },
  { label: "Receive",  href: "/app/item/receive", icon: IconPackageImport, color: "#be4bdb" },
  { label: "Shelf",    href: "/app/item/scan",    icon: IconScan,          color: "#fa5252" },
];
