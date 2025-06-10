# Acme Cafes - Simple Website

Este es un sitio web de demostración para **Acme Cafes**, construido con Next.js 15, TypeScript y Tailwind CSS v4. El proyecto demuestra cómo integrar una tabla de precios de Stripe en una landing page moderna y atractiva.

## 🚀 Características

- **Next.js 15** con App Router
- **TypeScript** para type safety
- **Tailwind CSS v4** para styling moderno
- **Integración con Stripe Pricing Tables** para suscripciones
- **Diseño responsive** y mobile-first
- **Paleta de colores temática de café**
- **Componentes SEO optimizados**

## 🎨 Diseño

El sitio está inspirado en la página real de [Acme Cafe](https://acme-cafe.vercel.app/) e incluye:

- Landing page con hero section
- Sección de características del producto
- Proceso paso a paso ("Cómo funciona")
- **Tabla de precios de Stripe integrada**
- Sección de FAQ
- Footer completo con enlaces
- Paleta de colores de café (marrones, cremas, verdes)

## 🛠️ Instalación y Desarrollo

### Prerrequisitos

- Node.js 18.18 o superior
- pnpm (recomendado)

### Instalación

```bash
# Clonar el repositorio (si aplica)
git clone <repo-url>
cd acme-cafe-simple-website

# Instalar dependencias
pnpm install

# Ejecutar en modo desarrollo
pnpm dev
```

El sitio estará disponible en [http://localhost:3000](http://localhost:3000).

### Scripts Disponibles

```bash
pnpm dev          # Servidor de desarrollo
pnpm build        # Build para producción
pnpm start        # Ejecutar build de producción
pnpm lint         # Ejecutar ESLint
```

## 📋 Tabla de Precios Stripe

El proyecto incluye una integración con Stripe Pricing Tables que se configura mediante variables de entorno:

### Configuración

1. Crea un archivo `.env.local` en la raíz del proyecto:

```bash
# Stripe Configuration
NEXT_PUBLIC_STRIPE_PRICING_TABLE_ID=tu_pricing_table_id
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_tu_clave_publica
```

2. Obtén tus credenciales desde el [Dashboard de Stripe](https://dashboard.stripe.com/):
   - **Pricing Table ID**: Ve a [Pricing Tables](https://dashboard.stripe.com/pricing-tables) y copia el ID de tu tabla
   - **Publishable Key**: Ve a [API Keys](https://dashboard.stripe.com/apikeys) y copia tu clave pública

### Comportamiento

- **Con credenciales configuradas**: Muestra tu tabla de precios personalizada
- **Sin credenciales**: Muestra un mensaje instructivo con pasos de configuración
- **Demo/Desarrollo**: Usa credenciales de prueba automáticamente

### Configuración de TypeScript para Stripe

Se incluye una declaración de tipos para el elemento personalizado en `src/types/stripe.d.ts`:

```typescript
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'stripe-pricing-table': {
        'pricing-table-id': string;
        'publishable-key': string;
        children?: React.ReactNode;
      };
    }
  }
}
```

## 🎨 Paleta de Colores

```css
--coffee-brown: #8b4513;    /* Marrón café principal */
--coffee-light: #d2b48c;    /* Marrón claro/crema */
--coffee-dark: #4a2c17;     /* Marrón oscuro */
--accent-green: #228b22;    /* Verde para acentos */
--cream: #f5f5dc;           /* Crema de fondo */
--background: #fdfcf8;      /* Fondo principal */
--foreground: #2d1b14;      /* Texto principal */
```

## 📁 Estructura del Proyecto

```
acme-cafe-simple-website/
├── src/
│   ├── app/
│   │   ├── globals.css      # Estilos globales y variables CSS
│   │   ├── layout.tsx       # Layout root con metadatos
│   │   └── page.tsx         # Página principal
│   └── types/
│       └── stripe.d.ts      # Tipos TypeScript para Stripe
├── public/                  # Archivos estáticos
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── README.md
```

## 📄 Secciones de la Landing Page

1. **Header** - Navegación sticky con logo y enlaces
2. **Hero Section** - Título principal, CTA y avatares de clientes
3. **¿Por qué elegir Acme Cafes?** - Características del producto
4. **¿Cómo funciona?** - Proceso en 3 pasos
5. **Planes** - Tabla de precios de Stripe con oferta especial
6. **FAQ** - Preguntas frecuentes
7. **CTA Final** - Call-to-action antes del footer
8. **Footer** - Enlaces, información de la empresa y aviso de demo

## 🔗 Demo Notice

Este sitio es una demostración de integración con Stripe Billing para suscripciones. **Acme Cafes no es un producto real**.

## 📝 Notas de Desarrollo

- Se utiliza Tailwind CSS v4 con configuración inline en CSS
- Las clases personalizadas están definidas en `globals.css`
- El script de Stripe se carga de forma asíncrona
- El sitio está optimizado para SEO con metadatos apropiados
- Soporte completo para modo oscuro y claro

## 🚀 Despliegue

Para desplegar en Vercel:

```bash
pnpm build
```

Y seguir las instrucciones de Vercel para conectar el repositorio.

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS.
