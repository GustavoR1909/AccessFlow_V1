# 🎯 Portafolio Personal - Gustavo Adolfo Alarcón Asencio

<div align="center">

[![Deploy Status](https://img.shields.io/badge/deploy-GitHub%20Pages-success)](https://gustavor1909.github.io/portafolio_V3/)
[![React](https://img.shields.io/badge/React-19-blue)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7-purple)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-All%20Rights%20Reserved-red)](#-licencia)

### 🌐 [Ver Demo en Vivo](https://gustavor1909.github.io/portafolio_V3/)

*Portafolio web profesional con sistema inteligente de gestión de certificados*

</div>

---

## 📖 Sobre el Proyecto

Portafolio web profesional y moderno que presenta mi trayectoria como **Ingeniero de Sistemas e Informática** egresado de la Universidad Tecnológica del Perú (UTP). Este proyecto combina diseño elegante con tecnología de punta, incluyendo un sistema único de gestión de certificados mediante Excel que permite actualizar el contenido sin tocar una línea de código.

### 🎯 Objetivo

Crear una plataforma digital que no solo muestre mi experiencia profesional y certificaciones, sino que también demuestre mis habilidades técnicas mediante la implementación de tecnologías modernas y soluciones innovadoras.

## ✨ Características Destacadas

### 🎨 Diseño y UX
- **Diseño Moderno y Profesional** - Interfaz limpia orientada al sector tech
- **100% Responsive** - Perfecta visualización en móviles, tablets y desktop
- **Tema Dark/Light** - Modo oscuro y claro con persistencia
- **Animaciones Fluidas** - Transiciones suaves con Framer Motion
- **Efectos 3D** - Backgrounds dinámicos con Three.js
- **Navegación Intuitiva** - Menú sticky con smooth scroll

### 🎓 Sistema de Certificados
- **Gestión mediante Excel** - Actualiza certificados editando un archivo Excel
- **Auto-detección de cambios** - Vigilante que detecta modificaciones automáticamente
- **Visor de PDFs integrado** - Visualiza certificados directamente en el sitio
- **Filtrado y búsqueda** - Encuentra certificados por categoría o institución
- **Información detallada** - Horas, skills, descripción e instructor

### 🚀 Rendimiento y Tecnología
- **Optimización avanzada** - Code splitting y lazy loading
- **Build rápido** - Compilación ultrarrápida con Vite
- **Deploy automático** - CI/CD con GitHub Actions
- **PWA Ready** - Funciona como app nativa (opcional)

## 🛠️ Stack Tecnológico

### Frontend
| Tecnología | Uso | Badge |
|------------|-----|-------|
| ⚛️ React 19 | Framework principal | ![React](https://img.shields.io/badge/React-19-blue) |
| ⚡ Vite 7 | Build tool | ![Vite](https://img.shields.io/badge/Vite-7-purple) |
| 🎨 Tailwind CSS | Estilos utility-first | ![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38B2AC) |
| 🎭 Framer Motion | Animaciones | ![Framer](https://img.shields.io/badge/Framer-Latest-ff0055) |
| 🌌 Three.js | Gráficos 3D | ![Three](https://img.shields.io/badge/Three.js-Latest-000) |
| 🎪 React Three Fiber | React + Three.js | ![R3F](https://img.shields.io/badge/R3F-9-orange) |

### Backend & Automation
| Tecnología | Uso |
|------------|-----|
| 🐍 Python 3.12 | Scripts de automatización |
| 📊 openpyxl | Lectura/escritura de Excel |
| 👁️ watchdog | Detección de cambios en archivos |

### DevOps & Deploy
| Servicio | Uso |
|----------|-----|
| 🚀 GitHub Pages | Hosting gratuito |
| ⚙️ GitHub Actions | CI/CD automatizado |
| 📦 npm | Gestión de dependencias |

## 🚀 Inicio Rápido

### Requisitos Previos

```bash
✅ Node.js 18 o superior
✅ Python 3.8 o superior
✅ Git
✅ Editor de código (VS Code recomendado)
```

### Instalación

```bash
# 1. Clonar el repositorio
git clone https://github.com/GustavoR1909/portafolio_V3.git
cd portafolio_V3

# 2. Instalar dependencias de Node.js
npm install

# 3. Instalar dependencias de Python (para certificados)
pip install openpyxl watchdog
```

### Desarrollo Local

**Opción A: Solo frontend**
```bash
npm run dev
```
Abre [http://localhost:5173/](http://localhost:5173/)

**Opción B: Con auto-actualización de certificados**
```bash
npm run dev:full
```
Inicia el servidor + vigilante de Excel

### Compilar para Producción

```bash
# Actualizar certificados y compilar
npm run deploy

# Solo compilar
npm run build

# Vista previa del build
npm run preview
```

## 📊 Sistema de Certificados

### ¿Cómo funciona?

```
┌─────────────────┐
│ Editar Excel    │
│ certificados-   │
│ data.xlsx       │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Guardar (Ctrl+S)│
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Vigilante       │
│ detecta cambio  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Actualiza       │
│ exampleData.js  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Vite recarga    │
│ navegador       │
└─────────────────┘
```

### Estructura del Excel

| Columna | Tipo | Ejemplo |
|---------|------|---------|
| ID | Número | 1, 2, 3... |
| Nombre del Certificado | Texto | "Introducción a Python" |
| Institución | Texto | "Coursera", "Udemy" |
| Categoría | Texto | "UDEMY", "Cisco" |
| Fecha | YYYY-MM-DD | "2024-10-26" |
| Fecha de Emisión | Texto | "26 de octubre de 2024" |
| Total de Horas | Número | 40 |
| Acerca del Curso | Texto largo | Descripción detallada |
| Instructor | Texto | "John Doe" |
| Skills | Texto (separadas por comas) | "Python, Django, APIs" |

### Organización de PDFs

```
public/
└── certificates/
    ├── UDEMY/
    │   └── certificado-python.pdf
    ├── Cisco Networking Academy/
    │   └── intro-redes.pdf
    ├── CEPRO - Perú/
    │   └── certificado-tic.pdf
    └── PIT - 2025/
        └── pit-ciberseguridad.pdf
```

## 📁 Estructura del Proyecto

```
portafolio_V3/
├── .github/
│   └── workflows/
│       └── deploy.yml              # GitHub Actions CI/CD
│
├── public/
│   └── certificates/               # PDFs de certificados por institución
│       ├── CEPRO - Perú/
│       ├── Cisco Networking Academy/
│       ├── EDTEAM/
│       ├── Programa de Iniciación Tecnológica PIT - 2025/
│       └── UDEMY/
│
├── src/
│   ├── components/
│   │   ├── common/                # Componentes reutilizables globales
│   │   │   ├── Header.jsx         # Navegación principal
│   │   │   ├── Footer.jsx         # Pie de página
│   │   │   └── SplashScreen.jsx   # Pantalla de carga inicial
│   │   │
│   │   ├── home/                  # Componentes de la página principal
│   │   │   ├── Hero.jsx           # Sección hero/banner
│   │   │   ├── About.jsx          # Sección sobre mí
│   │   │   ├── PortfolioShowcase.jsx  # Portafolio de proyectos
│   │   │   └── Contact.jsx        # Formulario de contacto
│   │   │
│   │   ├── certificates/          # Componentes de certificados
│   │   │   ├── Badges.jsx         # Insignias de certificados
│   │   │   ├── Certificates.jsx   # Lista de certificados
│   │   │   └── CertificateViewer.jsx  # Visor de certificados
│   │   │
│   │   └── three/                 # Componentes 3D (Three.js)
│   │       └── ThreeBackground.jsx    # Fondo animado 3D
│   │
│   ├── context/
│   │   └── ThemeContext.jsx       # Context de tema dark/light
│   │
│   ├── hooks/
│   │   ├── useCountUp.js          # Hook para contadores animados
│   │   └── useInView.js           # Hook para detección de viewport
│   │
│   ├── store/
│   │   └── useStore.js            # Zustand store global
│   │
│   ├── utils/
│   │   ├── constants.js           # Configuración e info personal
│   │   ├── exampleData.js         # Datos de certificados
│   │   ├── dateUtils.js           # Utilidades de fecha
│   │   └── localStorage.js        # Manejo de localStorage
│   │
│   ├── App.jsx                    # Componente principal
│   ├── main.jsx                   # Entry point
│   └── index.css                  # Estilos globales
│
├── scripts/                        # Scripts Python de automatización
│   ├── generate_excel.py          # Genera Excel con plantilla
│   ├── update_certificates.py     # Sincroniza Excel → JS
│   ├── watch_excel.py             # Vigilante de cambios
│   └── start_dev.py               # Inicia entorno completo
│
├── data/                           # Datos de la aplicación
│   └── certificados-data.xlsx     # Base de datos de certificados
│
├── .gitignore                      # Archivos ignorados por Git
├── package.json                    # Dependencias npm
├── vite.config.js                  # Configuración de Vite
├── tailwind.config.js              # Configuración de Tailwind
├── eslint.config.js                # Configuración de ESLint
├── postcss.config.js               # Configuración de PostCSS
├── ESTRUCTURA.md                   # Documentación de la estructura
└── README.md                       # Este archivo
```

### 🎯 Organización Mejorada

La nueva estructura organiza los componentes por **funcionalidad y dominio**:

- **`common/`** - Componentes reutilizables que se usan en múltiples lugares
- **`home/`** - Componentes específicos de las secciones de la página principal
- **`certificates/`** - Todo lo relacionado con certificados e insignias
- **`three/`** - Componentes que usan Three.js para efectos 3D
- **`scripts/`** - Scripts Python separados del código fuente
- **`data/`** - Archivos de datos centralizados

Esta organización hace el proyecto más **mantenible, escalable y profesional**.

## 🎨 Personalización

### 1. Información Personal

Edita `src/utils/constants.js`:

```javascript
export const PERSONAL_INFO = {
  fullName: 'Tu Nombre Completo',
  birthDate: '2002-09-09', // YYYY-MM-DD
  profession: 'Tu Profesión',
  university: 'Tu Universidad',
  location: 'Tu Ubicación',
  email: 'tu@email.com',
  phone: '+51123456789',
  linkedin: 'https://linkedin.com/in/tu-perfil',
  github: 'https://github.com/tuusuario',
};
```

### 2. Colores y Tema

Edita `tailwind.config.js`:

```javascript
colors: {
  primary: '#1a1f2e',      // Color principal
  secondary: '#00d9ff',    // Color secundario
  accent: '#ff6b6b',       // Color de acento
  // ... personaliza más colores
}
```

### 3. Certificados

Edita `data/certificados-data.xlsx` y ejecuta:
```bash
npm run update:certs
```

## 📜 Scripts Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia servidor de desarrollo (Vite) |
| `npm run dev:full` | Inicia servidor + vigilante de Excel |
| `npm run build` | Compila para producción |
| `npm run preview` | Vista previa del build de producción |
| `npm run lint` | Ejecuta ESLint para verificar código |
| `npm run update:certs` | Actualiza certificados desde Excel |
| `npm run generate:excel` | Genera nuevo Excel con plantilla |
| `npm run watch:excel` | Solo activa el vigilante de Excel |
| `npm run deploy` | Actualiza certificados + build |
| `npm run deploy:preview` | Deploy + preview local |

## 🔄 Flujo de Actualización

### Para actualizar certificados:

```bash
# 1. Edita data/certificados-data.xlsx
# 2. Ejecuta el script de actualización
npm run update:certs

# 3. Sube los cambios a GitHub
git add .
git commit -m "📜 Actualizar certificados"
git push

# 4. GitHub Actions desplegará automáticamente
```

### Deploy automático:

Cada `push` a la rama `main` activa:
1. ✅ Install dependencies
2. ✅ Build del proyecto
3. ✅ Deploy a GitHub Pages
4. ✅ Sitio actualizado en 2-3 minutos

## 🐛 Solución de Problemas

### El vigilante no detecta cambios

1. Cierra completamente Excel
2. Verifica que el archivo se llame `data/certificados-data.xlsx`
3. Reinicia: `npm run watch:excel`

### Los PDFs no aparecen

1. Verifica que estén en `public/certificates/`
2. La carpeta debe coincidir con "Categoría" del Excel
3. Ejecuta `npm run update:certs` para ver advertencias

### Error en GitHub Pages

1. Settings → Pages → Source: "GitHub Actions"
2. Settings → Actions → Permissions: Read and write
3. Reintenta el deploy

## 📈 Métricas del Proyecto

- 📦 **Tamaño del bundle:** ~380 KB (gzipped)
- ⚡ **Tiempo de carga:** < 2 segundos
- 🎯 **Lighthouse Score:** 95+ (Performance)
- 📱 **Dispositivos soportados:** iOS, Android, Desktop
- 🌐 **Navegadores:** Chrome, Firefox, Safari, Edge (últimas 2 versiones)

## 🤝 Contribuciones

Este es un **proyecto personal** y no acepto contribuciones externas. Sin embargo, puedes:

- ⭐ **Dar una estrella** al repositorio si te gustó
- 🐛 **Reportar bugs** mediante issues
- 💡 **Sugerir mejoras** (serán consideradas)
- 📖 **Usar como inspiración** para tu propio portafolio (con atribución)

## � Contacto

**Gustavo Adolfo Alarcón Asencio**  
*Ingeniero de Sistemas e Informática - UTP*

- 🌐 **Portfolio:** [gustavor1909.github.io/portafolio_V3](https://gustavor1909.github.io/portafolio_V3)
- 💼 **LinkedIn:** [linkedin.com/in/gustavo-adolfo-alarcon-asencio](https://www.linkedin.com/in/gustavo-adolfo-alarcon-asencio)
- � **GitHub:** [@GustavoR1909](https://github.com/GustavoR1909)
- 📧 **Email:** gustavo_empresa@mededuequip.com
- 📱 **WhatsApp:** +51 957 173 799

## 📄 Licencia

**Copyright © 2024-2025 Gustavo Adolfo Alarcón Asencio. Todos los derechos reservados.**

Este proyecto es propiedad exclusiva de Gustavo Adolfo Alarcón Asencio.

### ⚠️ Términos de Uso

#### ❌ NO está permitido:
- Copiar, clonar o duplicar este código para uso personal o comercial
- Modificar y redistribuir este proyecto
- Usar este código como base para otros proyectos
- Uso comercial de cualquier tipo sin autorización expresa
- Eliminar o modificar atribuciones de autoría

#### ✅ SÍ está permitido:
- Ver el código fuente con fines educativos
- Referenciar el proyecto en tus trabajos con atribución apropiada
- Compartir el link del repositorio
- Inspirarte en el diseño (sin copiar código)

### 📜 Licencia Completa

Este trabajo está protegido por las leyes de derechos de autor y propiedad intelectual. El uso no autorizado de este código puede resultar en acciones legales.

**Para solicitar permisos especiales, licencias comerciales o colaboraciones, contactar directamente al autor.**

---

<div align="center">

### ⭐ Si este proyecto te fue útil o te gustó, ¡dale una estrella!

**Desarrollado con ❤️ y ☕ por [Gustavo Alarcón](https://github.com/GustavoR1909)**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-blue)](https://www.linkedin.com/in/gustavo-adolfo-alarcon-asencio)
[![GitHub](https://img.shields.io/badge/GitHub-Follow-black)](https://github.com/GustavoR1909)
[![Email](https://img.shields.io/badge/Email-Contact-red)](mailto:gustavo_empresa@mededuequip.com)

</div>
