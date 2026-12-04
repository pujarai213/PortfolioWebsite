window.ARTICLES = [
  {
    slug: "multi-tenant-aspnet-core-razor-pages",
    title: "Multi-tenant websites in ASP.NET Core + Razor Pages",
    excerpt: "This article shows how to serve many branded sites from one codebase, using middleware to resolve the company on every request.",
    cover: "images/project-multitenant.png",
    date: "2026-03-12",
    readTime: "6 min read",
    tags: ["ASP.NET Core", "Razor Pages", "Multi-tenant"],
    content: [
      { type: "p", text: "One codebase, many branded websites. Each client gets its own name, logo, colors and data, but all of them run on the same Razor Pages project." },
      { type: "h2", text: "The idea" },
      { type: "p", text: "On every request we look at the host name, find the matching company, and store it in a scoped service. Pages and layouts read from that service instead of hard-coded values." },
      { type: "h2", text: "CompanyContext" },
      { type: "code", lang: "csharp", text: "public class CompanyContext\n{\n    public string Name { get; set; } = \"\";\n    public string Domain { get; set; } = \"\";\n    public string LogoUrl { get; set; } = \"\";\n}" },
      { type: "h2", text: "Resolution middleware" },
      { type: "code", lang: "csharp", text: "public class CompanyResolutionMiddleware\n{\n    private readonly RequestDelegate _next;\n    public CompanyResolutionMiddleware(RequestDelegate next) => _next = next;\n\n    public async Task InvokeAsync(HttpContext http, CompanyContext company)\n    {\n        var host = http.Request.Host.Host;\n        // look up the company by host and fill the context\n        company.Domain = host;\n        await _next(http);\n    }\n}" },
      { type: "h2", text: "What to remember" },
      { type: "list", items: ["Register CompanyContext as scoped.", "Add the middleware before routing to pages.", "Never read company values from static fields."] }
    ]
  },
  {
    slug: "ihttpclientfactory-json-data",
    title: "The simplest example of IHttpClientFactory + JSON data",
    excerpt: "This article presents a clean way to fetch remote JSON in Razor Pages using named clients and per-page PageModel loading.",
    cover: "images/project-httpclient.png",
    date: "2026-02-20",
    readTime: "5 min read",
    tags: ["C#", "IHttpClientFactory", "JSON"],
    content: [
      { type: "p", text: "Creating HttpClient by hand causes socket and DNS problems. IHttpClientFactory solves both, and named clients keep configuration in one place." },
      { type: "h2", text: "Register a named client" },
      { type: "code", lang: "csharp", text: "builder.Services.AddHttpClient(\"data\", c =>\n{\n    c.BaseAddress = new Uri(\"https://api.npoint.io/\");\n});" },
      { type: "h2", text: "Fetch in the PageModel" },
      { type: "code", lang: "csharp", text: "public class IndexModel : PageModel\n{\n    private readonly IHttpClientFactory _factory;\n    public List<Course> Courses { get; set; } = new();\n\n    public IndexModel(IHttpClientFactory factory) => _factory = factory;\n\n    public async Task OnGetAsync()\n    {\n        var client = _factory.CreateClient(\"data\");\n        Courses = await client.GetFromJsonAsync<List<Course>>(\"your-bin-id\") ?? new();\n    }\n}" },
      { type: "p", text: "Each page loads only the data it needs, so the home page never waits for data from other pages." }
    ]
  },
  {
    slug: "responsive-ui-scroll-effects-tailwind",
    title: "Responsive UI + scroll effects with Tailwind CSS",
    excerpt: "A practical guide to building responsive navbars, hero sections and scroll animations using Tailwind and vanilla JavaScript.",
    cover: "images/project-tailwind.png",
    date: "2026-01-15",
    readTime: "7 min read",
    tags: ["Tailwind CSS", "JavaScript", "Responsive"],
    content: [
      { type: "p", text: "Good responsive design starts with deciding one clear breakpoint for desktop and mobile. In my projects that breakpoint is lg:." },
      { type: "h2", text: "Navbar" },
      { type: "p", text: "Hide the desktop links below lg, show a menu button instead, and toggle a hidden class from JavaScript." },
      { type: "h2", text: "Scroll reveal" },
      { type: "code", lang: "js", text: "const io = new IntersectionObserver((entries) => {\n  entries.forEach((e) => {\n    if (e.isIntersecting) e.target.classList.add(\"is-visible\");\n  });\n});\ndocument.querySelectorAll(\"[data-reveal]\").forEach((el) => io.observe(el));" },
      { type: "list", items: ["Use IntersectionObserver instead of scroll listeners.", "Respect prefers-reduced-motion.", "Keep animations on transform and opacity only."] }
    ]
  },
  {
    slug: "vanilla-js-animations-razor-pages",
    title: "Vanilla JS animations in a Razor Pages project",
    excerpt: "This article explains how to add smooth scroll-driven hero animations without any framework, keeping the page fast and simple.",
    cover: "images/project-animations.png",
    date: "2025-12-05",
    readTime: "4 min read",
    tags: ["JavaScript", "Animation", "Razor Pages"],
    content: [
      { type: "p", text: "You do not need a framework for a good hero animation. A small script and a few CSS variables are enough." },
      { type: "h2", text: "Drive CSS with a variable" },
      { type: "code", lang: "js", text: "const hero = document.querySelector(\".hero\");\nwindow.addEventListener(\"scroll\", () => {\n  const p = Math.min(window.scrollY / 400, 1);\n  hero.style.setProperty(\"--progress\", p);\n}, { passive: true });" },
      { type: "code", lang: "css", text: ".hero-title { transform: translateY(calc(var(--progress) * -40px)); opacity: calc(1 - var(--progress)); }" },
      { type: "p", text: "The script only sets one number. All the visual work stays in CSS, which keeps it easy to change." }
    ]
  }
];