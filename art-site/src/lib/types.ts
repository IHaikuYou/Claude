// ===== Database Types =====

export type UserRole = "admin" | "editor" | "viewer";

export interface User {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  created_at: string;
  updated_at: string;
}

export type SubscriberStatus = "active" | "unsubscribed" | "bounced";

export interface Subscriber {
  id: string;
  email: string;
  name: string | null;
  subscribed_at: string;
  unsubscribed_at: string | null;
  status: SubscriberStatus;
  tags: string[] | null;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  category: string;
  tags: string[];
  featured_image_url: string | null;
  seo_title: string;
  seo_description: string;
  seo_keywords: string;
  published: boolean;
  published_at: string | null;
  scheduled_for: string | null;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export type AssetFileType = "image" | "video" | "document" | "email" | "social_post";
export type AssetSeries = "flower" | "soul" | "landscape" | "photography" | "tech";

export interface Asset {
  id: string;
  title: string;
  description: string | null;
  file_url: string;
  file_type: AssetFileType;
  series: AssetSeries;
  tags: string[];
  year: number;
  medium: string | null;
  dimensions: string | null;
  uploaded_by: string;
  uploaded_at: string;
}

export interface Print {
  id: string;
  title: string;
  description: string;
  image_url: string;
  series: string;
  year: number;
  price: number;
  quantity_limited: number | null;
  quantity_sold: number;
  available: boolean;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export type OrderStatus = "pending" | "completed" | "shipped" | "refunded";

export interface OrderItem {
  print_id: string;
  quantity: number;
  price: number;
}

export interface ShippingAddress {
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
}

export interface Order {
  id: string;
  customer_email: string;
  customer_name: string;
  items: OrderItem[];
  total_price: number;
  stripe_payment_id: string;
  status: OrderStatus;
  shipping_address: ShippingAddress;
  created_at: string;
  updated_at: string;
}

export type ClassFormat = "recorded" | "live" | "hybrid";

export interface ArtClass {
  id: string;
  title: string;
  description: string;
  format: ClassFormat;
  video_url: string;
  duration_minutes: number | null;
  price: number;
  monthly_subscription_price: number | null;
  max_students: number | null;
  materials: string | null;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export type EnrollmentType = "one_time" | "subscription";
export type EnrollmentStatus = "active" | "expired" | "cancelled";

export interface ClassEnrollment {
  id: string;
  class_id: string;
  student_email: string;
  student_name: string;
  stripe_subscription_id: string | null;
  enrollment_type: EnrollmentType;
  enrolled_at: string;
  expires_at: string | null;
  status: EnrollmentStatus;
}

export type CampaignStatus = "draft" | "scheduled" | "sent";

export interface EmailCampaign {
  id: string;
  subject: string;
  from_name: string;
  body_html: string;
  body_text: string;
  created_by: string;
  scheduled_for: string | null;
  sent_at: string | null;
  status: CampaignStatus;
  segment_tags: string[] | null;
  open_count: number;
  click_count: number;
  created_at: string;
}

export type ContentType = "blog" | "email" | "social_caption" | "image_prompt" | "video_script";
export type ContentStatus = "draft" | "published" | "scheduled";

export interface GeneratedContent {
  id: string;
  content_type: ContentType;
  theme: string;
  generated_content: string;
  options: Record<string, unknown>[];
  selected_option: string;
  status: ContentStatus;
  published_at: string | null;
  created_by: string;
  created_at: string;
}

// ===== UI Types =====

export interface Branch {
  id: string;
  name: string;
  tagline: string;
  description: string;
  works: number;
  icon: React.ReactNode;
  subbranches?: { name: string; desc: string }[];
}

export interface CartItem {
  print: Print;
  quantity: number;
}

export const BLOG_CATEGORIES = [
  "Practice",
  "Women Artists",
  "Tech+Art",
  "Social Justice",
  "Process",
  "Theory",
  "Witness",
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export const CONTENT_PILLARS = [
  { day: "Monday", theme: "Practice", description: "Technique & studio workflow" },
  { day: "Tuesday", theme: "Inspiration", description: "Work & philosophy origins" },
  { day: "Wednesday", theme: "Tech Ethics", description: "AI & responsible creativity" },
  { day: "Thursday", theme: "Art History", description: "Movement context & theory" },
  { day: "Friday", theme: "Process", description: "From concept to canvas" },
  { day: "Saturday", theme: "Theory", description: "Conceptual frameworks" },
  { day: "Sunday", theme: "Witness", description: "Trauma & transformation" },
] as const;
