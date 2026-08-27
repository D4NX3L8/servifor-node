# 📱 PhoneLux Store — E-commerce de Tecnología Móvil de Alta Gama

## 📄 Descripción

**PhoneLux Store** es una plataforma de comercio electrónico especializada en la venta de teléfonos celulares de alta gama (flagship). El proyecto está construido como una API RESTful sobre **Node.js** y **Express**, diseñada para gestionar catálogo de productos, usuarios, pedidos, inventario y procesos de compra en línea, con una arquitectura escalable, mantenible y preparada para integraciones futuras (pasarelas de pago, panel administrativo, aplicación móvil, etc.).

Este repositorio documenta el **inicio del proyecto**: su configuración base, estructura, tecnologías seleccionadas y lineamientos de trabajo en equipo.

---

## 🖥️ Software

Requisitos para levantar el entorno de desarrollo:

| Software                               | Versión recomendada  |
|----------------------------------------|----------------------|
| Node.js                                | v18 LTS o superior   |
| npm                                    | v9 o superior        |
| MySQL Server                           | v8.0 o superior      |
| MySQL Workbench (opcional)             | Última versión       |
| Git                                    | Última versión       |
| Editor de código (VS Code recomendado) | Última versión       |

---

## 🛠️ Tecnologías Utilizadas

- **[Node.js](https://nodejs.org/)** — Entorno de ejecución de JavaScript en el servidor.
- **[Express](https://expressjs.com/)** — Framework web minimalista para la construcción de la API REST.
- **[Nodemon](https://www.npmjs.com/package/nodemon)** — Reinicio automático del servidor durante el desarrollo.
- **[Sequelize](https://sequelize.org/)** — ORM para la gestión del modelo de datos y las migraciones sobre MySQL.
- **[MySQL2](https://www.npmjs.com/package/mysql2)** — Driver de conexión a la base de datos MySQL, utilizado por Sequelize.

### Instalación rápida

```bash
# Clonar el repositorio
git clone https://github.com/usuario/phonelux-store.git
cd phonelux-store

# Instalar dependencias
npm install

# Instalar dependencias principales (referencia)
npm install express sequelize mysql2
npm install --save-dev nodemon

# Levantar el servidor en modo desarrollo
npm run dev
```

**Ejemplo de scripts en `package.json`:**

```json
"scripts": {
  "start": "node src/index.js",
  "dev": "nodemon src/index.js"
}
```

---

## 🎯 Propósito

El propósito de este proyecto es ofrecer una solución tecnológica robusta y confiable para la comercialización de teléfonos celulares de gama alta, permitiendo:

- Gestionar un catálogo detallado de productos (marca, modelo, especificaciones técnicas, precio, stock, imágenes).
- Administrar usuarios, autenticación y roles (cliente / administrador).
- Procesar pedidos, carritos de compra y control de inventario en tiempo real.
- Sentar una base de código limpia, escalable y documentada que facilite el crecimiento del proyecto y la incorporación de nuevos desarrolladores al equipo.

---

## 🗄️ Modelo de Base de Datos

El modelo de datos se gestiona mediante **Sequelize** sobre **MySQL**. A continuación, el esquema relacional preliminar:

```
┌───────────────┐        ┌───────────────┐        ┌───────────────┐
│    Usuario    │        │    Pedido     │        │  DetallePedido│
├───────────────┤        ├───────────────┤        ├───────────────┤
│ id (PK)       │1      *│ id (PK)       │1      *│ id (PK)       │
│ nombre        │◄───────┤ usuario_id(FK)│◄───────┤ pedido_id (FK)│
│ email         │        │ fecha         │        │ producto_id(FK)│──┐
│ password      │        │ estado        │        │ cantidad      │  │
│ rol           │        │ total         │        │ subtotal      │  │
│ createdAt     │        │ createdAt     │        └───────────────┘  │
│ updatedAt     │        │ updatedAt     │                           │
└───────────────┘        └───────────────┘                           │
                                                                       │
┌───────────────┐        ┌───────────────┐                           │
│    Marca      │        │   Producto    │◄──────────────────────────┘
├───────────────┤        ├───────────────┤
│ id (PK)       │1      *│ id (PK)       │
│ nombre        │◄───────┤ marca_id (FK) │
│ createdAt     │        │ nombre        │
│ updatedAt     │        │ descripcion   │
└───────────────┘        │ precio        │
                          │ stock         │
                          │ imagen_url    │
                          │ especificaciones (JSON) │
                          │ createdAt     │
                          │ updatedAt     │
                          └───────────────┘
```

**Entidades principales:**

- **Usuario**: clientes y administradores de la plataforma.
- **Marca**: fabricantes (Apple, Samsung, Google, etc.).
- **Producto**: teléfonos celulares con sus especificaciones técnicas.
- **Pedido**: órdenes de compra generadas por los usuarios.
- **DetallePedido**: relación de productos y cantidades dentro de cada pedido.

> Las relaciones se implementan mediante asociaciones de Sequelize (`hasMany`, `belongsTo`, `belongsToMany`) y las migraciones se versionan dentro de la carpeta `/src/database/migrations`.

---

## 🔄 Flujo de Colaboración

Para mantener un desarrollo ordenado, se seguirá el siguiente flujo de trabajo en Git:

1. **Rama principal (`main`)**: contiene el código estable y listo para producción.
2. **Rama de desarrollo (`develop`)**: integra las funcionalidades completadas y probadas.
3. **Ramas de funcionalidad (`feature/nombre-funcionalidad`)**: cada nueva característica se desarrolla en su propia rama a partir de `develop`.
4. **Commits**: se recomienda seguir la convención de *Conventional Commits* (`feat:`, `fix:`, `docs:`, `refactor:`, etc.).
5. **Pull Requests**: toda rama `feature` debe integrarse a `develop` mediante un Pull Request, revisado por al menos un integrante del equipo antes del merge.
6. **Revisión de código (Code Review)**: se valida legibilidad, buenas prácticas y cumplimiento de los estándares del proyecto.
7. **Despliegue**: solo se libera a `main` código validado y probado desde `develop`.

```
feature/xxx ──► develop ──► main
     ▲              │
     └── Pull Request + Code Review
```

---

## © Derechos de Autor

**© 2026 Jaime Zapata. Todos los derechos reservados.**

Este proyecto, su código fuente, documentación y estructura son propiedad intelectual de **Jaime Zapata**, salvo que se indique lo contrario mediante los términos de licenciamiento descritos a continuación.

---

## 📜 Licenciamiento

Este proyecto se distribuye bajo los términos que el propietario determine oportunamente (por ejemplo, licencia **MIT**, **propietaria** o de **uso privado**). Mientras no se establezca una licencia formal en el repositorio (archivo `LICENSE`), queda prohibida la reproducción, distribución o modificación del código sin autorización expresa de **Jaime Zapata**.

> Se recomienda añadir un archivo `LICENSE` en la raíz del proyecto una vez definido el tipo de licencia a utilizar.

---

*Documento generado como parte de la fase de inicio del proyecto — PhoneLux Store.*