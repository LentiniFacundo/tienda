# Ronda · Tienda online con Mercado Pago

Demo de portfolio: e-commerce para **Ronda**, una matería (ficticia) de San Telmo. Hecha con **React + Vite + Tailwind CSS** en el front y **Node + Express + MongoDB + Mercado Pago Checkout Pro** en el back.

> Funciona sola en **modo demo** (sin servidor, ideal para GitHub Pages) o conectada a la API real con credenciales de prueba de Mercado Pago.

## Qué hace
- **Catálogo** de 11 productos (mates, yerbas, bombillas, termos, materas y kits) con filtro por categoría, búsqueda (ignora tildes) y orden por precio
- **Ficha de producto** con variantes (peso, color, virola, presentación), precio por variante, stock en tiempo real y aviso de “últimas unidades”
- **Carrito lateral**: sumar/restar, quitar, subtotal, barra de envío gratis, se guarda en `localStorage`
- **Calculadora de envío por código postal** (CABA, GBA, Interior, Patagonia) y **envío gratis desde $60.000**; opción **retiro en el local**
- **Cupones**: `BIENVENIDA10` (10% off) y `RONDA5000` ($5.000 off desde $40.000)
- **Checkout** con datos del comprador y entrega (envío o retiro)
- **Mercado Pago Checkout Pro**
  - Modo demo: pantalla de pago simulada, marcada como **MODO PRUEBA**, con resultado aprobado / pendiente / rechazado
  - Modo real: el servidor crea la preferencia con el SDK oficial y redirige a Mercado Pago
  - Páginas de resultado: `#/pago/exito`, `#/pago/pendiente`, `#/pago/error`
- **Webhook** que confirma el pago contra la API de Mercado Pago, marca la orden como pagada y descuenta stock (una sola vez)
- **Panel admin** en `#/admin` (PIN demo **1234**): órdenes con estado editable (pagado, enviado, entregado…), facturación, edición de stock por variante
- Ruteo por hash (`#/producto/...`) para que funcione en hosting estático
- Ilustraciones SVG generadas por código: sin imágenes externas, nunca se rompen
- Diseño mobile-first, tipografías self-hosted (Fraunces + DM Sans)

## Estructura
```
tienda-online/
├── src/                 # front React
│   ├── pages/           # Home, Product, Checkout, MpSimulator, PaymentResult, Admin
│   ├── components/      # Header, CartDrawer, ProductCard, ProductArt (SVG)…
│   └── lib/             # api (demo / servidor), cart (contexto + localStorage), router (hash)
├── shared/              # catálogo y reglas de precios (envío, cupones) compartidas front/back
└── server/              # API Express + MongoDB + Mercado Pago
```

## Correr en local (modo demo)
```bash
npm install
npm run dev
```
Abrí http://localhost:5173. Sin configurar nada funciona en **modo demo**: catálogo local, stock y órdenes en el navegador, pago simulado.

Flujo para probar: agregá productos → abrí el carrito → calculá envío con un CP (ej. `1425`) → aplicá `BIENVENIDA10` → *Iniciar compra* → completá datos → *Pagar con Mercado Pago* → elegí el resultado. Después entrá a `#/admin` (PIN `1234`) para ver la orden y el stock descontado.

## Conectar MongoDB y Mercado Pago (modo real, credenciales de prueba)

### 1. Base de datos
Usá MongoDB local o un cluster gratis en [MongoDB Atlas](https://www.mongodb.com/atlas) y copiá la URI de conexión.

### 2. Credenciales de prueba de Mercado Pago
1. Entrá a [Mercado Pago Developers](https://www.mercadopago.com.ar/developers/panel/app) y creá una aplicación (producto: *Checkout Pro*).
2. En **Credenciales de prueba** copiá el *Access Token*.
3. En **Cuentas de prueba** creá un usuario *comprador* para pagar, y usá las [tarjetas de prueba](https://www.mercadopago.com.ar/developers/es/docs/checkout-pro/additional-content/your-integrations/test/cards) (titular `APRO` = aprobado, `OTHE` = rechazado, `CONT` = pendiente).

### 3. Servidor
```bash
cd server
cp .env.example .env     # completá MONGODB_URI, MP_ACCESS_TOKEN, FRONTEND_URL, ADMIN_PIN
npm install
npm run seed             # carga el catálogo en MongoDB
npm run dev              # API en http://localhost:4000
```

Endpoints:

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/health` | Estado de la API |
| GET | `/api/products` · `/api/products/:slug` | Catálogo |
| PATCH | `/api/products/:slug/stock` | Editar stock de una variante (admin) |
| POST | `/api/checkout` | Recalcula precios, valida stock, crea la orden y la **preferencia de Mercado Pago** → devuelve `init_point` |
| GET | `/api/orders` | Listado de órdenes (admin) |
| GET | `/api/orders/:code` | Detalle público de una orden (para la página de resultado) |
| PATCH | `/api/orders/:code` | Cambiar estado (admin) |
| POST | `/api/webhooks/mercadopago` | Notificación de pago: consulta el pago en MP y marca la orden como pagada |

Las rutas de admin piden el header `x-admin-pin` (= `ADMIN_PIN`).

**Webhook en local:** Mercado Pago no puede llegar a `localhost`. Exponé la API con un túnel (por ejemplo `ngrok http 4000`) y poné esa URL https en `PUBLIC_API_URL`. Si definís `MP_WEBHOOK_SECRET` (panel de MP → Webhooks), se valida la firma `x-signature`. Aun sin webhook, la página de resultado le pasa el `payment_id` al servidor, que verifica el pago directamente contra la API de Mercado Pago.

### 4. Front conectado a la API
```bash
cp .env.example .env
# VITE_API_URL=http://localhost:4000
npm run dev
```
Con `VITE_API_URL` definido, la tienda deja el modo demo y usa el servidor (catálogo, stock, órdenes y pago real de prueba).

## Publicar

### Front en GitHub Pages
La base de Vite es configurable. Para publicar en `https://TU_USUARIO.github.io/tienda/`:
```bash
npx vite build --base=/tienda/     # o: npm run build:gh
```
Subí el contenido de `dist/` a la rama `gh-pages` (por ejemplo con `npx gh-pages -d dist`) y activá Pages en el repo. Como el ruteo es por hash, no hace falta configurar redirecciones. También funciona tal cual en Netlify o Vercel (`npm run build`, carpeta `dist`).

### API
Deployá `server/` en Render, Railway o Fly.io (comando `npm start`) con las variables del `.env.example`, y MongoDB en Atlas. El servidor importa `../shared`, así que subí el repo completo y configurá `server` como carpeta raíz del servicio. Después compilá el front con `VITE_API_URL=https://tu-api...`.

Para pasar a producción: cambiá a las credenciales productivas de Mercado Pago, usá un `ADMIN_PIN` fuerte (o login real) y `FRONTEND_URL` con https (habilita `auto_return`).

---
Demo desarrollada por Facundo Lentini · React + Tailwind + Node + MongoDB + Mercado Pago
