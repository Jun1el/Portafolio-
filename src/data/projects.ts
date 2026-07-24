import type { Proyecto } from '../types';

export const proyectos: Proyecto[] = [
  {
    Titulo: "Sistemas de reclamos banco de la nacion - Internet - Intranet",
    Descripcion: "Proyecto de mitigacion vulneravilidades CSP e implementacion de funcionalidades en sistema legacy en ASP.NET Webforms",
    Link: "https://reclamos.bn.com.pe/SARE_inter/",
    ImgURL: "https://www.bn.com.pe/img/logobn-compartir.png",
    Tecnologias: [".NET", "SQL Server", "Web Services", "Arquitectura de Capas"]
  },
  {
    Titulo: "ComeYa!",
    Descripcion: "Plataforma de rescate alimentario que conecta comercios con consumidores para recuperar alimentos próximos a vencer. Sistema distribuido con frontend en Next.js 14, API en .NET 8 bajo Clean Architecture, y base de datos PostgreSQL en Supabase con Row Level Security.",
    Link: "https://comeya-app-lyart.vercel.app/",
    ImgURL: "https://comeya-app-lyart.vercel.app/_next/image?url=%2Fimages%2FComeYaLogo.png&w=256&q=75",
    Tecnologias: [".NET", "C#", "Next.js", "Supabase", "PostgreSQL", "MVC N-Tier", "Docker", "Render","Vercel"]
  },
  {
    Titulo: "Proyecto del clasificador de papas",
    Descripcion: "Proyecto enfocado a clasificar papas defectuosas mediante segmentacion y entrenamiento de modelos de clasificacion usando un dataset publico",
    Link: "https://github.com/Jun1el/Project-Grafica-Papa",
    ImgURL: "https://storage.googleapis.com/kaggle-datasets-images/2110080/3505874/a436a8e7b5bd3fcc953462e9b2cce68e/dataset-cover.png?t=2023-08-21-13-35-34",
    Tecnologias: ["Python", "Google Colab", "Hugging Face", "IA","flutter","tensorflow","keras","opencv"]
  },
  {
    Titulo: "WEB-FC - Portal de Quejas y Noticias",
    Descripcion: "Desarrollo web para la gestión de quejas y noticias de la Facultad de Ciencias de la Computación",
    Link: "https://web-fc.onrender.com/",
    ImgURL: "https://fc.uni.edu.pe/wp-content/uploads/2021/05/imagen-defecto-min.jpg",
    Tecnologias: [".NET", "C#", "Resend", "Supabase", "PostgreSQL", "MVC N-Tier", "Docker", "Render"]
  },
  {
    Titulo: "Integración de métricas ágiles: Burn-Down y lead time con scripts personalizados",
    Descripcion: "El Proyecto está enfocado en desarrollar scripts personalizados para calcular metricas agiles como burn-down y lead time",
    Link: "https://github.com/JunalChowdhuryG/Grupo-2-Practica-Calificada-3",
    ImgURL: "https://t2informatik.de/en/wp-content/uploads/sites/2/2024/01/burn-down-chart-smartpedia.jpg",
    Tecnologias: ["Metodologías Ágiles", "Python", "Shell .sh", "Git"]
  },
  
];

export function obtenerProyectos(): Proyecto[] {
  return proyectos;
}
