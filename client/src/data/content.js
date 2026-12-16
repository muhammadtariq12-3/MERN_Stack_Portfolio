import certDegree from "../certificate/certificate1.jpeg";
import certQalam from "../certificate/degree.jpeg";
import certCodev from "../certificate/certifcate2.jpeg";
// Yahan apni asli maloomat likhein
export const site = {
  initials: "TK",
  available: true,
  cv: "/Muhammad-Tariq-Resume.pdf",
  whatsappNumber: "923213986089",
  tech: ["MongoDB", "Express.js", "React.js", "Node.js", "JavaScript (ES6+)", "HTML5", "CSS3", "REST APIs", "JWT Auth", "Git & GitHub", "Responsive Design", "UI / UX"],
  services: [
    ["Frontend Development", "Fast, responsive React interfaces with clean, reusable components."],
    ["Backend & APIs", "RESTful APIs with Node.js and Express, including secure JWT authentication."],
    ["Database Design", "MongoDB schemas and CRUD workflows built for real applications."],
    ["UI Design", "Clear layouts and user-friendly interfaces designed around the user."],
  ],
  name: "Muhammad Tariq",
  title: "MERN Stack Developer",
  bio: "I am a passionate Full Stack Developer specializing in the MERN Stack (MongoDB, Express.js, React.js, and Node.js). I enjoy building modern, responsive, and user-friendly web applications that solve real-world problems. With a strong interest in web development and UI design, I focus on creating clean interfaces, efficient functionality, and seamless user experiences. I am always eager to learn new technologies, improve my skills, and turn creative ideas into impactful digital solutions.",
  email: "tariq114561@gmail.com",
  phone: "+92 321 3986089",
  location: "Lahore, Pakistan",
  social: { github: "https://github.com/muhammadtariq12-3", linkedin: "https://www.linkedin.com/in/muhammad-tariq-781196347", whatsapp: "https://wa.me/923213986089" },
  stats: [["10+", "Projects Built"], ["3", "Certificates"], ["6", "Months Experience"]],
  skills: [["MongoDB", 80], ["Express.js", 85], ["React.js", 90], ["Node.js", 85]],
  timeline: [
    ["Feb 2026 - Jul 2026 (6 months)", "MERN Stack Developer Intern, Qalam (Pakistan)"],
    ["Oct 2025 - Feb 2026 (6 months)", "Frontend Developer Intern,(Pakistan)"],
    ["15 Oct 2022 - 15 Dec 2022 (2 months)", "Frontend Developer Intern, Arfa Tower, Lahore"],
    ["2022 - 2025", "BS Software Engineering, Lahore Leads University"],
    ["2018 - 2020", "FSc Pre-Engineering, Hira School & College, Dargai, Malakand"],
  ],
  projects: [
    {
      slug: "zarkhaiz-pakistan",
      title: "Zarkhaiz Pakistan",
      kind: "Full MERN stack",
      desc: "An agriculture marketplace for Pakistan that connects farmers and suppliers. Buyers browse products, add to cart and place orders; sellers register their store and manage products, orders, earnings and analytics from a dashboard; admins manage orders and reviews.",
      tags: ["MongoDB", "Express 5", "React 19", "Node.js", "Socket.io", "JWT", "Tailwind CSS"],
      preview: "/previews/zarkhaiz.jpg",
      demo: "/demos/zarkhaiz/",
      app: "/demos/zarkhaiz/app/",
      built: "/demos/zarkhaiz/app/built.json",
      liveUrl: "", // deploy karne ke baad yahan apna live link likhein (jaise https://zarkhaiz.vercel.app)
      files: {
        html: "code/client-index.html.txt",
        css: "code/client-index.css.txt",
        js: [
          { label: "Frontend - main.jsx", file: "code/client-main.jsx.txt" },
          { label: "Frontend - App.jsx (routes)", file: "code/client-App.jsx.txt" },
          { label: "Frontend - api/axios.js", file: "code/client-axios.js.txt" },
          { label: "Frontend - authContext.jsx", file: "code/client-authContext.jsx.txt" },
          { label: "Frontend - Protected routes", file: "code/client-ProtectedRoutes.jsx.txt" },
          { label: "Frontend - Seller dashboard", file: "code/client-SellerDashboard.jsx.txt" },
          { label: "Backend - server.js", file: "code/server-server.js.txt" },
          { label: "Backend - app.js", file: "code/server-app.js.txt" },
          { label: "Backend - config/db.js", file: "code/server-db.js.txt" },
          { label: "Backend - auth.controller.js", file: "code/server-auth.controller.js.txt" },
          { label: "Backend - auth.service.js", file: "code/server-auth.service.js.txt" },
          { label: "Backend - authenticate middleware", file: "code/server-authenticate.js.txt" },
          { label: "Backend - order.controller.js", file: "code/server-order.controller.js.txt" },
          { label: "Backend - email.service.js", file: "code/server-email.service.js.txt" },
          { label: "Database - user.model.js", file: "code/server-user.model.js.txt" },
        ],
      },
      source: "/downloads/zarkhaiz-source.zip",
      facts: [["220", "Client files"], ["107", "Server files"], ["44K+", "Lines of code"], ["41", "App routes"], ["12", "Database models"]],
      features: [
        ["Authentication", "Sign up with email OTP, login, JWT sessions, forgot and reset password, protected routes."],
        ["Marketplace", "Products, categories, product pages, cart, wishlist and checkout."],
        ["Orders & reviews", "Order success page, order history and details, product reviews and ratings."],
        ["Seller onboarding", "Become-a-seller flow with multi-step registration and a pending-approval state."],
        ["Seller dashboard", "Add and manage products, orders, messages, customers, reviews, earnings, payouts and analytics."],
        ["Admin & real-time", "Admin order and review pages, Socket.io notifications and chat, Cloudinary image uploads."],
      ],
      architecture: [
        ["React 19 + Vite + Tailwind", "Axios", "Express 5 REST API + JWT", "Mongoose", "MongoDB"],
        ["Socket.io (live notifications)", "Cloudinary (images)", "Nodemailer (OTP emails)"],
      ],
      routes: [
        ["Public", ["/", "/products", "/products/product/:id", "/products/:id"]],
        ["Authentication", ["/login", "/signup", "/verify-otp", "/forgot-password", "/verify-reset-otp", "/reset-password"]],
        ["Signed-in buyer", ["/become-seller", "/seller-registration", "/seller/pending", "/profile", "/profile/my-reviews", "/cart", "/wishlist", "/checkout", "/order-success/:orderId", "/orders", "/orders/:orderId"]],
        ["Seller dashboard", ["/seller/dashboard", "/seller/products", "/seller/products/add", "/seller/orders", "/seller/messages", "/seller/customers", "/seller/wishlist", "/seller/reviews", "/seller/earnings", "/seller/payouts", "/seller/analytics"]],
        ["Admin", ["/admin/orders", "/admin/reviews"]],
      ],
    },
    {
      slug: "herobiz-landing-page",
      title: "HeroBiz Landing Page",
      desc: "A responsive business landing page with hero, services, pricing, portfolio, blog and contact sections, designed and built with HTML and CSS.",
      tags: ["HTML", "CSS", "Responsive", "UX Design"],
      preview: "/previews/assignment9.jpg",
      demo: "/demos/assignment9/",
      files: { html: "index.html", css: "index.css" },
      source: "/downloads/herobiz-source.zip",
    },
    {
      slug: "success-mission-landing-page",
      title: "Success Mission Landing Page",
      desc: "A clean landing page design with a newsletter signup, statistics and image sections, built with HTML and CSS.",
      tags: ["HTML", "CSS", "Landing Page", "UX Design"],
      preview: "/previews/assignment10.jpg",
      demo: "/demos/assignment10/",
      files: { html: "index.html", css: "style.css" },
      source: "/downloads/success-mission-source.zip",
    },
    {
      slug: "product-manager",
      title: "Product Manager",
      desc: "A responsive product management app with search, price filters, sorting, bulk selection, delete, and add-product form validation. Product data is managed in the browser.",
      tags: ["HTML", "CSS", "JavaScript", "CRUD", "Search & Filters"],
      preview: "/previews/product-manager.svg",
      demo: "/demos/product-manager/",
      files: { html: "index.html", css: "style.css", js: "script.js" },
      source: "/downloads/product-manager-source.zip",
    },
  ],
  certificates: [
    {
      title: "BS Software Engineering Degree",
      desc: "Bachelor of Studies in Software Engineering from Lahore Leads University (Spring 2022 - Fall 2025), CGPA 3.35.",
      image: certDegree,
    },
    {
      title: "Web Development Training Program",
      desc: "Certificate of completion for six months of web development training at Qalam, issued on 9 August 2026.",
      image: certQalam,
    },
    {
      title: "Frontend Development Internship",
      desc: "Certificate of completion for the six-month Frontend Development internship program at TheCodeV, issued on 13 February 2026.",
      image: certCodev,
    },
  ],
};

export const emailComposeUrl = ({ subject = "", body = "" } = {}) => {
  const params = new URLSearchParams({ view: "cm", fs: "1", to: site.email });
  if (subject) params.set("su", subject);
  if (body) params.set("body", body);
  return `https://mail.google.com/mail/?${params.toString()}`;
};

// Live demo ka link: deployed link > build kiya hua app > static demo ka index.html
export const liveLink = (p) => p.liveUrl || p.app || p.demo + p.files.html;
