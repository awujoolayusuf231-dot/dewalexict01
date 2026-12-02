document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");

  const closeMenu = () => {
    if (!menuButton || !nav) return;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    nav.classList.add("hidden");
    nav.classList.remove("flex");
    document.body.classList.remove("overflow-hidden");
  };

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      nav.classList.toggle("hidden", isOpen);
      nav.classList.toggle("flex", !isOpen);
      document.body.classList.toggle("overflow-hidden", !isOpen);
    });

    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMenu();
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth >= 1024) closeMenu();
    });
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  const packageFilters = document.querySelectorAll(".package-filter");
  const packageCategories = document.querySelectorAll(".package-category");
  if (packageFilters.length) {
    packageFilters.forEach(filter => {
      filter.addEventListener("click", () => {
        const selected = filter.dataset.filter;
        packageFilters.forEach(button => {
          const active = button === filter;
          button.setAttribute("aria-pressed", String(active));
          button.classList.toggle("bg-navy", active);
          button.classList.toggle("text-white", active);
          button.classList.toggle("border", !active);
          button.classList.toggle("border-borderbrand", !active);
        });
        packageCategories.forEach(category => {
          category.classList.toggle("hidden", selected !== "all" && category.dataset.category !== selected);
        });
      });
    });
  }

  // Add the same global footer and WhatsApp control to every page.
  const pathParts = window.location.pathname.split("/").filter(Boolean);
  const isSectionIndex = /\/(services|insights)\/?$/.test(window.location.pathname);
  const prefix = pathParts.length >= 2 || isSectionIndex ? "../" : "";
  const existingFooter = document.querySelector("footer");

  if (!existingFooter) {
    const footer = document.createElement("footer");
    footer.className = "site-footer border-t border-white/10 bg-[#0B1428] text-white";
    footer.innerHTML = `
      <div class="container-site grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_.7fr_.9fr_.9fr]">
        <div>
          <a class="inline-flex rounded-md bg-cloud px-2 py-1" href="${prefix}index.html" aria-label="Aderova Digital home">
            <img class="h-[44px] w-auto max-w-[230px] object-contain" src="${prefix}assets/logos/aderova-digital-logo-cropped.png" alt="Aderova Digital">
          </a>
          <p class="mt-5 max-w-xs text-sm leading-6 text-white/55">Digital solutions, business growth and technology for Nigerian and international businesses.</p>
          <p class="mt-3 text-xs text-white/65">Ibadan, Oyo State, Nigeria</p>
        </div>
        <div class="grid gap-3 text-sm"><b>Explore</b><a class="text-white/55 hover:text-white" href="${prefix}about.html">About</a><a class="text-white/55 hover:text-white" href="${prefix}services/">Services</a><a class="text-white/55 hover:text-white" href="${prefix}portfolio.html">Portfolio</a></div>
        <div class="grid gap-3 text-sm"><b>More</b><a class="text-white/55 hover:text-white" href="${prefix}packages.html">Packages</a><a class="text-white/55 hover:text-white" href="${prefix}insights/">Insights</a><a class="text-white/55 hover:text-white" href="${prefix}faq.html">FAQ</a><a class="text-white/55 hover:text-white" href="${prefix}privacy-policy.html">Privacy</a></div>
        <div class="rounded-md border border-white/10 p-5"><p class="mb-7 text-xs font-bold uppercase tracking-[0.14em] text-white/50">Ready for your next move?</p><a class="text-sm font-bold text-orangebrand" href="${prefix}contact.html">Start a conversation ↗</a></div>
      </div>
      <div class="container-site flex min-h-[64px] flex-col justify-center gap-1 border-t border-white/10 text-xs text-white/45 md:flex-row md:items-center md:justify-between">
        <span>© <span class="footer-year">${new Date().getFullYear()}</span> Aderova Digital. All rights reserved.</span>
        <a class="text-white/70" href="#top">Back to top ↑</a>
      </div>`;
    document.body.appendChild(footer);
  }

  if (!document.querySelector(".whatsapp-float")) {
    const whatsapp = document.createElement("a");
    whatsapp.className = "whatsapp-float fixed bottom-5 right-5 z-40 grid h-[58px] w-[58px] place-items-center rounded-full bg-[#25D366] text-white shadow-[0_12px_35px_rgba(16,27,53,.25)]";
    whatsapp.href = "https://wa.me/2347073634507";
    whatsapp.target = "_blank";
    whatsapp.rel = "noopener noreferrer";
    whatsapp.setAttribute("aria-label", "Contact Aderova Digital on WhatsApp");
    whatsapp.innerHTML = `<img class="h-8 w-8" src="${prefix}assets/icons/whatsapp.svg" alt="">`;
    document.body.appendChild(whatsapp);
  }

  const inquiryForm = document.querySelector("#inquiry-form");
  if (inquiryForm) {
    const serviceSelect = inquiryForm.querySelector("#service");
    const packageSelect = inquiryForm.querySelector("#package");
    const status = inquiryForm.querySelector("#inquiry-status");
    const packages = {
      "CAC Business Registration": ["Business Name Starter", "Business Setup Plus", "Corporate Registration", "Custom CAC Support"],
      "Website Development": ["Launch Website", "Business Growth Website", "Premium Custom Website", "Custom Development"],
      "SEO Services": ["SEO Foundation", "SEO Growth", "SEO Authority", "Custom SEO"],
      "Digital Marketing": ["Marketing Starter", "Marketing Growth", "Marketing Performance", "Custom Marketing"],
      "Data Analysis": ["Data Starter", "Business Intelligence", "Advanced Analytics", "Custom Data Solutions"],
      "E-commerce Solutions": ["Online Store Starter", "E-commerce Growth", "Premium E-commerce", "Custom E-commerce Development"],
      "Custom Project": ["Custom Package"]
    };

    const updatePackages = () => {
      const selected = packages[serviceSelect.value] || [];
      packageSelect.innerHTML = '<option value="" selected>Choose a package</option>';
      selected.forEach(name => {
        const option = document.createElement("option");
        option.value = name;
        option.textContent = name;
        packageSelect.appendChild(option);
      });
    };

    serviceSelect.addEventListener("change", updatePackages);
    updatePackages();

    const params = new URLSearchParams(window.location.search);
    const requestedService = params.get("service");
    const requestedPackage = params.get("package");
    if (requestedService && packages[requestedService]) {
      serviceSelect.value = requestedService;
      updatePackages();
      if (requestedPackage) packageSelect.value = requestedPackage;
    }

    inquiryForm.addEventListener("submit", event => {
      event.preventDefault();

      const requiredFields = Array.from(inquiryForm.querySelectorAll("[required]"));
      const missing = requiredFields.filter(field => !field.value.trim());
      requiredFields.forEach(field => {
        field.classList.toggle("border-orangebrand", missing.includes(field));
      });

      if (!inquiryForm.checkValidity() || missing.length) {
        inquiryForm.reportValidity();
        if (status) {
          status.textContent = "Please complete the required fields before opening WhatsApp.";
          status.classList.remove("text-bluebrand");
          status.classList.add("text-orangebrand");
        }
        return;
      }

      const data = new FormData(inquiryForm);
      const message = [
        "Hello Aderova Digital,",
        "",
        "I would like to make an enquiry.",
        "",
        `Name: ${data.get("name")}`,
        `Business: ${data.get("business") || "Not provided"}`,
        `Email: ${data.get("email")}`,
        `Phone: ${data.get("phone")}`,
        `Country: ${data.get("country")}`,
        `Service: ${data.get("service")}`,
        `Package: ${data.get("package") || "Not selected"}`,
        `Budget: ${data.get("budget") || "Still exploring"}`,
        `Preferred contact: ${data.get("contact_method")}`,
        "",
        "Project Description:",
        data.get("project_description"),
        "",
        "I would like to discuss the next steps.",
        "",
        "Thank you."
      ].join("\n");

      const url = `https://wa.me/2347073634507?text=${encodeURIComponent(message)}`;
      if (status) {
        status.textContent = "Your prepared enquiry is ready. Continue by sending it in WhatsApp.";
        status.classList.remove("text-orangebrand");
        status.classList.add("text-bluebrand");
      }
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }
});
