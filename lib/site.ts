export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/initiatives", label: "Initiatives" },
  { href: "/gallery", label: "Gallery" },
  { href: "/yaga-rave", label: "Yaga Rave" },
  { href: "/contact", label: "Contact" },
];

export const contact = {
  email: "info@corpnationfoundation.org",
  phone: "+233 20 000 0000",
  address: "Accra, Greater Accra Region, Ghana",
};

export const donateUrl = "https://wa.me/233204900427";
export const whatsappChatUrl = `https://wa.me/233204900427?text=${encodeURIComponent(
  "Hi CorpNation Foundation! I visited your website and I'd like to support the 4R+ Climate Project. Could you share how I can volunteer, partner or donate?",
)}`;

export function donateMessageUrl(message: string) {
  return `${donateUrl}?text=${encodeURIComponent(message)}`;
}

export const socials = {
  facebook: "https://web.facebook.com/CorpNationFoundation",
  instagram: "https://www.instagram.com/corpnationfoundation",
  x: "https://x.com/corpnationfoundation",
  youtube: "https://www.youtube.com/@CorpNationFoundation",
  yagaInstagram: "https://www.instagram.com/yagarave_official",
};

export const documentary = {
  id: "-64pLc0iTQc",
  start: 281,
  title: "CorpNation Foundation 4R+ Climate Project Documentary",
  url: "https://www.youtube.com/watch?v=-64pLc0iTQc&t=281s",
};

export const impact = [
  { value: "34 tons", label: "Plastic waste kept out of the environment in 2024" },
  { value: "94 tons", label: "CO\u2082 emissions prevented in 2024" },
  { value: "GH\u20B570,000", label: "Paid to community members who sort and collect plastic" },
];

export type GalleryCategory = "Cleanups" | "Recycling" | "Education" | "Tree Planting" | "Events";

export type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
};

export const gallery: GalleryItem[] = [
  {
    src: "/images/hero-cleanup.png",
    alt: "Volunteers in navy shirts collecting plastic bottles into sacks on a beach",
    caption: "Beach cleanup with volunteers along the Accra coastline",
    category: "Cleanups",
  },
  {
    src: "/images/plastic-sorting.png",
    alt: "Community members sorting and weighing plastic waste at a collection point",
    caption: "Sorting and weighing plastic at a community collection point",
    category: "Recycling",
  },
  {
    src: "/images/tree-planting.png",
    alt: "School children planting tree seedlings with a volunteer",
    caption: "Students planting seedlings as part of our tree-growing project",
    category: "Tree Planting",
  },
  {
    src: "/images/enviro-club.png",
    alt: "A facilitator teaching a school environmental club about recycling",
    caption: "A school environmental club session on the 4Rs",
    category: "Education",
  },
  {
    src: "/images/enviro-quiz.png",
    alt: "Students competing on stage at a schools environmental quiz",
    caption: "Schools compete in the Enviro Quiz",
    category: "Education",
  },
  {
    src: "/images/recycling.png",
    alt: "Workers feeding plastic into a shredder at a recycling facility",
    caption: "Recovered plastic is processed by our recycling partner, Eco Employ Africa",
    category: "Recycling",
  },
  {
    src: "/images/community-cleanup.png",
    alt: "Residents clearing a drain with brooms and rakes during a community cleanup",
    caption: "Inland community cleanup clearing choked drains",
    category: "Cleanups",
  },
  {
    src: "/images/ambassador.png",
    alt: "A young climate ambassador speaking into a microphone at a community gathering",
    caption: "Our 4R+ Climate Project Ambassador speaking to a host community",
    category: "Events",
  },
  {
    src: "/images/awards.png",
    alt: "Students receiving a certificate and trophy for environmental achievement",
    caption: "Recognising schools through our environmental award scheme",
    category: "Education",
  },
  {
    src: "/images/volunteers.png",
    alt: "A team of volunteers posing with filled bags of collected plastic",
    caption: "Our volunteer team after a successful collection day",
    category: "Cleanups",
  },
  {
    src: "/images/coastal.png",
    alt: "Volunteers gathering plastic debris on a beach lined with fishing canoes",
    caption: "Coastal cleanup in a fishing community near Takoradi",
    category: "Cleanups",
  },
  {
    src: "/images/yaga-rave.png",
    alt: "A crowd with hands raised at a night concert lit in blue",
    caption: "Yaga Rave, our event arm, bringing people together",
    category: "Events",
  },
];
