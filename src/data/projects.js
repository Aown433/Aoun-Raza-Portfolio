export const projects = [
  {
    id: 1,
    title: "Airline Ticket Pricing Analysis",
    category: "Excel",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1200&auto=format&fit=crop",
    problem:
      "300K+ row airline dataset with inconsistent formats and missing values — needed cleaning before any pricing pattern could be trusted.",
    tools: ["Excel", "Power Query", "PivotTables"],
    insights: [
      "2 airlines dominate with the highest average ticket prices — premium positioning confirmed across all routes",
      "Night-time booking rate is significantly lower, revealing an untapped demand window for targeted promotions",
      "Delhi–Mumbai corridor has the highest flight frequency, making it the most competitive and price-sensitive route",
    ],
    github: "https://github.com/Aown433",
    demo: "#",
  },
  {
    id: 2,
    title: "Airline Discount vs Cancellation Dashboard",
    category: "Power BI",
    image:
      "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?q=80&w=1200&auto=format&fit=crop",
    problem:
      "Airlines assumed high discounts were driving cancellations — this analysis tested that assumption directly using real booking data.",
    tools: ["Power BI (Dashboard)", "DAX", "Power Query"],
    insights: [
      "Discount rate has no meaningful impact on cancellations — 0% discount gives 10% cancellation, 40% discount gives only 12%",
      "Travel demand dropped in 2025–2026 because airlines reduced discounts, shrinking the budget traveller segment",
      "One airline maintains the best profit margin despite higher cancellations — revenue per booking offsets the loss",
    ],
    github: "https://github.com/Aown433",
    demo: "#",
  },
  {
    id: 3,
    title: "POS Analytics Pipeline",
    category: "SQL + Python",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1200&auto=format&fit=crop",
    problem:
      "Needed a full backend-to-dashboard pipeline simulating a real point-of-sale system for a retail business.",
    tools: ["MySQL", "Python (Data Pipeline)", "Flask (REST API)", "Power BI (Dashboard)"],
    insights: [
      "Designed a 15-table relational database with stored procedures to handle real transactional complexity",
      "Python automated data insertion; Flask built 6 custom API endpoints feeding live data into Power BI",
      "3-page Power BI dashboard exposed product-level, customer-level, and store-level performance in one view",
    ],
    github: "https://github.com/Aown433",
    demo: "#",
  },
  {
    id: 4,
    title: "Retail Sales Analysis",
    category: "SQL + Python",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
    problem:
      "200K+ row retail dataset with encoding issues and dirty order data — needed a clean pipeline before revenue numbers could be trusted.",
    tools: ["MySQL", "Python (Data Cleaning)", "Power BI (Dashboard)"],
    insights: [
      "142.41M total revenue across 371K sales — Home & Furniture leads with 35.56% profit share",
      "Instant Pot is the top-selling product at 18.2K units — Electronics lags at 10.9% of profit despite high order volume",
      "Revenue dips mid-year then recovers in Q4 — clear seasonal pattern that can drive smarter inventory planning",
    ],
    github: "https://github.com/Aown433",
    demo: "https://www.loom.com/share/545307ae481647028077347f6322848f",
  },
  {
    id: 5,
    title: "HR Attrition Dashboard",
    category: "Power BI",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop",
    problem:
      "Company was losing employees but didn't know where, who, or why — HR needed data to act, not just a headcount report.",
    tools: ["Power BI (Dashboard)", "DAX", "Power Query"],
    insights: [
      "Sales department has the highest attrition — root cause is low salary combined with limited growth into senior business roles",
      "Young employees under 30 are leaving at a disproportionately high rate — early-career retention is the biggest gap",
      "Departments with clearer promotion paths show significantly lower attrition — career opportunity matters more than salary alone",
    ],
    github: "https://github.com/Aown433",
    demo: "#",
  },
  {
    id: 6,
    title: "FIFA World Cup 2026 Dashboard",
    category: "Excel",
    image:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=1200&auto=format&fit=crop",
    problem:
      "Build a match-tracking dashboard covering all 104 tournament matches with business-relevant insights beyond just scores.",
    tools: ["Excel (Dashboard)", "PivotTables", "Slicers"],
    insights: [
      "USA hosts the most matches — hotels, travel platforms, and hospitality businesses should concentrate marketing spend there",
      "Interactive slicers for group-stage vs knockout filtering — useful for identifying high-demand fixture windows",
      "Win/draw/loss patterns across 104 matches reveal dominant teams early — actionable for merchandise and broadcast planning",
    ],
    github: "https://github.com/Aown433",
    demo: "#",
  },
];

export const projectCategories = ["All", "Excel", "Power BI", "SQL + Python"];