export type SiteSettings = {
  name: string;
  tagline: string;
  description: string;
  zalo: string;
  zaloHref: string;
  email: string;
  emailHref: string;
  address: string;
  supportHours: string;
  booking: {
    holdHours: number;
    cancelCutoffDays: number;
    maxGuestsPerOrder: number;
    /** Số ngày tối thiểu phải đặt trước ngày khởi hành. */
    minDaysAhead: number;
  };
};

export type NavigationItem = {
  label: string;
  href: string;
};
