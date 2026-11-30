const I18N = {
  en: {
    nav_about: "About", nav_skills: "Skills", nav_projects: "Projects", nav_experience: "Experience", nav_contact: "Contact",
    hero_badge: "Available for work", hero_name: "Giovani Menuzzo",
    hero_role: "Backend Developer — Java & Spring Boot. Building reliable backend systems.",
    hero_cta_projects: "View Projects ↓", hero_cta_hello: "Say Hello ↗",
    stat_years: "Public repos", stat_projects: "Shipped projects", stat_stacks: "Core stacks",
    about_title1: "About", about_title2: "Me.",
    about_p1: "I'm a backend-focused Java developer with a background in IT infrastructure. I build production-style systems — from a hospital management desktop app to a Spring Boot REST API — with an emphasis on clean architecture and running them reliably.",
    about_p2: "My approach: clean, targeted code over clever code. I believe in understanding a system before extending it, and I don't ship what I can't explain.",
    feature1_title: "Development", feature1_desc: "Java, Spring Boot, REST APIs, PostgreSQL & MongoDB, and the infra to run them (Docker, CI/CD, AWS).",
    feature2_title: "Infrastructure & Networking", feature2_desc: "Network administration, firewalls, and infrastructure monitoring (GLPI) — bridging development and operations.",
    skills_title: "Skills & Tools.", skills_backend: "BACKEND", skills_db: "DATABASE", skills_other: "OTHER",
    projects_title: "Selected Projects.",

    // Project 1 — harmonia
    proj1_tag1: "JAVA", proj1_tag2: "HOSPITAL MANAGEMENT",
    proj1_desc: "Java desktop application for hospital management, built with a layered architecture (controller/service/DAO) on PostgreSQL. Includes role-based access control, automated PDF/Excel reporting, and a MongoDB-based audit log currently in development.",

    // Project 2 — rpg-campaign-manager-api
    proj2_tag1: "SPRING BOOT",
    proj2_tag2: "REST API",
    proj2_title: "rpg-campaign-manager-api",
    proj2_desc: "REST API for managing tabletop RPG campaigns. Built with Spring Boot 3.5 and Spring Data JPA (PostgreSQL) alongside Spring Data MongoDB (MongoDB Atlas). Containerized with Docker; CI/CD via GitHub Actions deploys to AWS (EC2, RDS).",

    proj_view: "View Project",
    exp_title: "Experience", exp_present: "Present", exp_current: "CURRENT",
    exp1_title: "IT Technician", exp1_sub: "Centro Infantil Boldrini — Campinas, SP",
    exp1_desc: "Designed and built harmonia, an internal Java desktop application supporting hospital operations. Provided hospital-wide technical support and administered local servers and network security.",
    exp2_badge: "Internship",
    exp2_title: "Technical Assistant", exp2_sub: "ITELECOMTEC Soluções Tecnológicas — Sumaré, SP",
    exp2_desc: "Tested and validated routers and physical networking components, configured devices and performed firmware updates following manufacturer standards.",
    contact_title1: "Let's Build", contact_title2: "Together.",
    contact_github: "GitHub Profile", contact_linkedin: "LinkedIn Profile", contact_whatsapp: "WhatsApp",
    back_to_top: "↑ Back to top"
  },
  pt: {
    nav_about: "Sobre", nav_skills: "Habilidades", nav_projects: "Projetos", nav_experience: "Experiência", nav_contact: "Contato",
    hero_badge: "Disponível para trabalho", hero_name: "Giovani Menuzzo",
    hero_role: "Desenvolvedor Backend — Java & Spring Boot. Construindo sistemas backend confiáveis.",
    hero_cta_projects: "Ver Projetos ↓", hero_cta_hello: "Diga Olá ↗",
    stat_years: "Repositórios públicos", stat_projects: "Projetos entregues", stat_stacks: "Stacks principais",
    about_title1: "Sobre", about_title2: "Mim.",
    about_p1: "Sou desenvolvedor backend com foco em Java e experiência em infraestrutura de TI. Construo sistemas no estilo produção — de um aplicativo desktop de gestão hospitalar a uma API REST em Spring Boot — com foco em arquitetura limpa e em mantê-los funcionando de forma confiável.",
    about_p2: "Minha abordagem: código limpo e direto ao ponto, em vez de código complicado. Acredito em entender um sistema antes de estendê-lo, e não entrego o que não consigo explicar.",
    feature1_title: "Desenvolvimento", feature1_desc: "Java, Spring Boot, APIs REST, PostgreSQL & MongoDB, e a infraestrutura para rodá-los (Docker, CI/CD, AWS).",
    feature2_title: "Infraestrutura & Redes", feature2_desc: "Administração de redes, firewalls e monitoramento de infraestrutura (GLPI) — fazendo a ponte entre desenvolvimento e operações.",
    skills_title: "Habilidades & Ferramentas.", skills_backend: "BACKEND", skills_db: "BANCO DE DADOS", skills_other: "OUTROS",
    projects_title: "Projetos Selecionados.",

    // Project 1 — harmonia
    proj1_tag1: "JAVA", proj1_tag2: "GESTÃO HOSPITALAR",
    proj1_desc: "Aplicação desktop em Java para gestão hospitalar, construída com arquitetura em camadas (controller/service/DAO) sobre PostgreSQL. Inclui controle de acesso por perfil, relatórios automatizados em PDF/Excel, e um log de auditoria em MongoDB atualmente em desenvolvimento.",

    // Project 2 — rpg-campaign-manager-api
    proj2_tag1: "SPRING BOOT",
    proj2_tag2: "API REST",
    proj2_title: "rpg-campaign-manager-api",
    proj2_desc: "API REST para gerenciar campanhas de RPG de mesa. Construída com Spring Boot 3.5 e Spring Data JPA (PostgreSQL) junto com Spring Data MongoDB (MongoDB Atlas). Containerizada com Docker; pipeline de CI/CD via GitHub Actions faz deploy na AWS (EC2, RDS).",

    proj_view: "Ver Projeto",
    exp_title: "Experiência", exp_present: "Atual", exp_current: "ATUAL",
    exp1_title: "Técnico de TI", exp1_sub: "Centro Infantil Boldrini — Campinas, SP",
    exp1_desc: "Projetou e construiu o harmonia, uma aplicação desktop interna em Java que dá suporte às operações do hospital. Prestou suporte técnico em todo o hospital e administrou servidores locais e segurança de rede.",
    exp2_badge: "Estágio",
    exp2_title: "Assistente Técnico", exp2_sub: "ITELECOMTEC Soluções Tecnológicas — Sumaré, SP",
    exp2_desc: "Testou e validou roteadores e componentes físicos de rede, configurou dispositivos e realizou atualizações de firmware seguindo os padrões do fabricante.",
    contact_title1: "Vamos Construir", contact_title2: "Juntos.",
    contact_github: "Perfil no GitHub", contact_linkedin: "Perfil no LinkedIn", contact_whatsapp: "WhatsApp",
    back_to_top: "↑ Voltar ao topo"
  }
};

function applyLang(lang) {
  const dict = I18N[lang] || I18N.en;
  document.documentElement.lang = lang;
  document.documentElement.dir = "ltr";

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => {
    const key = el.getAttribute("data-i18n-ph");
    if (dict[key]) el.setAttribute("placeholder", dict[key]);
  });

  const toggle = document.getElementById("langToggle");
  if (toggle) toggle.textContent = lang === "pt" ? "EN" : "PT";
  localStorage.setItem("lang", lang);
}
