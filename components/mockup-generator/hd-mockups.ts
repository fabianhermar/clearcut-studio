export interface HDMockupScreen {
  top: number; // percentage (0-100)
  left: number; // percentage (0-100)
  width: number; // percentage (0-100)
  height: number; // percentage (0-100)
  radius: number; // percentage of the screen width
}

export interface HDMockup {
  id: string;
  name: string;
  category: "phone" | "tablet" | "laptop" | "desktop";
  image: string;
  naturalWidth: number;
  naturalHeight: number;
  screen: HDMockupScreen;
}

/**
 * Pixel-calibrated HD mockup catalog.
 * Coordinates measured directly from each PNG's transparent alpha screen cutout.
 */
export const HD_MOCKUPS: HDMockup[] = [
  // ─── Phones ──────────────────────────────────────────────────────────────
  {
    id: "hd-iphone-17-pro",
    name: "iPhone 17 Pro",
    category: "phone",
    image: "/mockups/phone/iphone_17_pro.png",
    naturalWidth: 1280,
    naturalHeight: 2642,
    screen: { top: 0.76, left: 1.56, width: 96.88, height: 98.49, radius: 13 },
  },
  {
    id: "hd-iphone-17-pro-orange",
    name: "iPhone 17 Pro (Cosmic)",
    category: "phone",
    image: "/mockups/phone/iphone_17_pro_cosmic_orange.png",
    naturalWidth: 1280,
    naturalHeight: 2642,
    screen: { top: 0.76, left: 1.56, width: 96.88, height: 98.49, radius: 13 },
  },
  {
    id: "hd-iphone-16-pro",
    name: "iPhone 16 Pro",
    category: "phone",
    image: "/mockups/phone/iphone_16_pro.png",
    naturalWidth: 1280,
    naturalHeight: 2642,
    screen: { top: 0.76, left: 1.56, width: 96.88, height: 98.49, radius: 13 },
  },

  // ─── Tablets ─────────────────────────────────────────────────────────────
  {
    id: "hd-ipad-pro-13",
    name: "iPad Pro 13\"",
    category: "tablet",
    image: "/mockups/tablet/ipad_pro_13_spacegrey.png",
    naturalWidth: 2448,
    naturalHeight: 3132,
    screen: { top: 6.23, left: 7.97, width: 84.07, height: 87.55, radius: 3.5 },
  },
  {
    id: "hd-ipad-pro-11",
    name: "iPad Pro 11\"",
    category: "tablet",
    image: "/mockups/tablet/ipad_pro_11_spacegrey.png",
    naturalWidth: 2068,
    naturalHeight: 2788,
    screen: { top: 7.03, left: 9.48, width: 81.04, height: 85.94, radius: 3.5 },
  },

  // ─── Laptops ─────────────────────────────────────────────────────────────
  {
    id: "hd-macbook-pro-15-spacegrey",
    name: "MacBook Pro 15\" Space Grey",
    category: "laptop",
    image: "/mockups/laptop/macbook_pro_15_spacegrey.png",
    naturalWidth: 3880,
    naturalHeight: 2400,
    screen: { top: 12.17, left: 12.68, width: 74.64, height: 75.67, radius: 0.5 },
  },
  {
    id: "hd-macbook-pro-13-silver",
    name: "MacBook Pro 13\" Silver",
    category: "laptop",
    image: "/mockups/laptop/macbook_pro_13_silver.png",
    naturalWidth: 3460,
    naturalHeight: 2200,
    screen: { top: 13.32, left: 12.8, width: 74.39, height: 73.36, radius: 0.5 },
  },
  {
    id: "hd-macbook-air-13-spacegrey",
    name: "MacBook Air 13\" Space Grey",
    category: "laptop",
    image: "/mockups/laptop/macbook_air_13_spacegrey.png",
    naturalWidth: 3460,
    naturalHeight: 2060,
    screen: { top: 10.83, left: 12.8, width: 74.39, height: 78.35, radius: 0.5 },
  },
  {
    id: "hd-macbook-air-13-silver",
    name: "MacBook Air 13\" Silver",
    category: "laptop",
    image: "/mockups/laptop/macbook-air-13-silver.png",
    naturalWidth: 3460,
    naturalHeight: 2060,
    screen: { top: 10.83, left: 12.8, width: 74.39, height: 78.35, radius: 0.5 },
  },
  {
    id: "hd-dell-xps-15",
    name: "Dell XPS 15",
    category: "laptop",
    image: "/mockups/laptop/dell_xps_15.png",
    naturalWidth: 4096,
    naturalHeight: 2183,
    screen: { top: 4.35, left: 12.84, width: 74.34, height: 78.79, radius: 0.4 },
  },
  {
    id: "hd-dell-xps-13",
    name: "Dell XPS 13",
    category: "laptop",
    image: "/mockups/laptop/dell_xps_13.png",
    naturalWidth: 3834,
    naturalHeight: 2256,
    screen: { top: 3.46, left: 8.06, width: 83.88, height: 80.5, radius: 0.4 },
  },
  {
    id: "hd-surface-book",
    name: "Surface Book",
    category: "laptop",
    image: "/mockups/laptop/surface_book.png",
    naturalWidth: 4096,
    naturalHeight: 2428,
    screen: { top: 7.29, left: 13.65, width: 72.8, height: 82.08, radius: 0.4 },
  },

  // ─── Desktops ────────────────────────────────────────────────────────────
  {
    id: "hd-apple-pro-display",
    name: "Pro Display XDR",
    category: "desktop",
    image: "/mockups/desktop/apple_pro_display_xdr.png",
    naturalWidth: 4096,
    naturalHeight: 3090,
    screen: { top: 2.88, left: 2.17, width: 95.65, height: 71.55, radius: 0.3 },
  },
  {
    id: "hd-imac-pro",
    name: "iMac Pro",
    category: "desktop",
    image: "/mockups/desktop/imac_pro.png",
    naturalWidth: 4096,
    naturalHeight: 3411,
    screen: { top: 6.89, left: 5.49, width: 89.01, height: 60.57, radius: 0.3 },
  },
  {
    id: "hd-imac-retina",
    name: "iMac Retina",
    category: "desktop",
    image: "/mockups/desktop/imac-retina.png",
    naturalWidth: 4096,
    naturalHeight: 3444,
    screen: { top: 6.1, left: 3.88, width: 92.21, height: 61.88, radius: 0.3 },
  },
  {
    id: "hd-imac",
    name: "iMac",
    category: "desktop",
    image: "/mockups/desktop/imac.png",
    naturalWidth: 2788,
    naturalHeight: 2351,
    screen: { top: 6.34, left: 3.87, width: 92.25, height: 61.76, radius: 0.3 },
  },
  {
    id: "hd-thunderbolt",
    name: "Thunderbolt Display",
    category: "desktop",
    image: "/mockups/desktop/apple_thunderbolt_display.png",
    naturalWidth: 2784,
    naturalHeight: 2156,
    screen: { top: 5.75, left: 3.88, width: 92.39, height: 67.35, radius: 0.3 },
  },
  {
    id: "hd-dell-5k",
    name: "Dell UltraSharp 5K",
    category: "desktop",
    image: "/mockups/desktop/dell_ultrasharp_5k.png",
    naturalWidth: 4096,
    naturalHeight: 3298,
    screen: { top: 3.82, left: 2.86, width: 94.29, height: 66.07, radius: 0 },
  },
  {
    id: "hd-dell-27",
    name: "Dell UltraSharp 27\"",
    category: "desktop",
    image: "/mockups/desktop/dell_ultrasharp_27.png",
    naturalWidth: 2626,
    naturalHeight: 2099,
    screen: { top: 2.57, left: 1.07, width: 97.87, height: 69.08, radius: 0 },
  },
  {
    id: "hd-dell-24",
    name: "Dell UltraSharp 24\"",
    category: "desktop",
    image: "/mockups/desktop/dell_ultrasharp_24.png",
    naturalWidth: 1974,
    naturalHeight: 1751,
    screen: { top: 1.31, left: 1.17, width: 97.67, height: 68.99, radius: 0 },
  },
];
