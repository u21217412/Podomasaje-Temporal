# Estructura de Carpetas Sugerida para el SaaS Clínico (Next.js App Router)

Esta es la estructura de directorios recomendada para el frontend, que cubre el panel multi-tenant, POS, calendario y Supabase.

```text
frontend/
├── src/
│   ├── app/                  # (App Router) Páginas de la aplicación
│   │   ├── (auth)/           # Rutas de autenticación
│   │   │   ├── login/page.tsx
│   │   │   └── register/page.tsx
│   │   ├── dashboard/        # Dashboard principal para administradores/especialistas
│   │   │   ├── layout.tsx    # Layout del dashboard con sidebar (CRM, Inventario, etc)
│   │   │   ├── page.tsx      # Vista general (Métricas, citas de hoy)
│   │   │   ├── calendario/   # Vista del calendario interactivo multi-especialista
│   │   │   │   └── page.tsx
│   │   │   ├── pos/          # Módulo de Punto de Venta (POS)
│   │   │   │   └── page.tsx
│   │   │   ├── pacientes/    # Historial y CRM
│   │   │   │   └── page.tsx
│   │   │   └── inventario/   # Gestión de productos
│   │   │       └── page.tsx
│   │   ├── api/              # Rutas de API de Next.js (si se necesitan proxies/webhooks)
│   │   ├── layout.tsx        # Root layout general
│   │   └── page.tsx          # Landing page de la app
│   │
│   ├── components/           # Componentes reutilizables UI
│   │   ├── ui/               # (ej. shadcn/ui) botones, modales, tablas
│   │   ├── calendar/         # Componentes específicos del calendario (columnas por especialista)
│   │   ├── pos/              # Modales de cobro (Masajes, Podología)
│   │   └── forms/            # Formularios (Agendar cita, crear paciente)
│   │
│   ├── lib/                  # Utilidades y configuración
│   │   ├── supabase/         # Configuración y cliente de Supabase
│   │   │   ├── client.ts     # Supabase client-side
│   │   │   └── server.ts     # Supabase server-side
│   │   ├── utils.ts          # Funciones helpers
│   │   └── constants.ts      # Precios base, reglas de negocio estáticas
│   │
│   ├── hooks/                # Custom React Hooks
│   │   ├── useCitas.ts
│   │   ├── usePacientes.ts
│   │   └── usePos.ts
│   │
│   └── types/                # Definiciones de tipos TypeScript
│       └── database.types.ts # Tipos autogenerados de Supabase
│
├── public/                   # Assets estáticos
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Consideraciones para la Lógica del Negocio (Dashboard)
- **Calendario (`/dashboard/calendario`)**: Implementará la vista por columnas. Consumirá datos de `especialistas` (con sus rangos horarios fijos o dinámicos como el especialista 3) y `citas`.
- **POS (`/dashboard/pos` y Componentes Modales)**:
  - Manejo de flujo para *Masajes* (cobro de saldo adelantado).
  - Manejo de flujo para *Podología* (búsqueda de productos, sumatoria de tickets y cobro post-tratamiento).
- **Supabase (`src/lib/supabase`)**: Proveerá la capa de datos. Al ser multi-tenant, las consultas deben siempre filtrar (RLS o filtros manuales) por el `clinica_id` del usuario autenticado.