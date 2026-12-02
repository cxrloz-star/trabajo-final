# Pabellón modular SENATI – Visor 3D y multijugador

Proyecto web interactivo desarrollado con **PHP, JavaScript, Three.js, MySQL y Node.js/Socket.IO**. Modela un pabellón de aulas y un entorno 3D del campus SENATI Independencia. Incluye recorrido en primera/tercera persona, interacción con objetos, personajes, vehículos, autenticación y chat multijugador.

## Requisitos

- Windows 10/11.
- [Laragon](https://laragon.org/download/) o un entorno equivalente con **Apache, PHP 8 o superior y MySQL**.
- Extensión PHP **PDO MySQL** habilitada.
- [Node.js LTS](https://nodejs.org/) (incluye npm).
- Navegador actualizado con WebGL habilitado.

> El visor 3D usa archivos locales de Three.js incluidos en `vendor/`; no necesita descargar esa librería al abrir el proyecto.

## Instalación en Windows con Laragon

### 1. Descargar el repositorio

Abre PowerShell o CMD y ejecuta:

```bash
git clone https://github.com/cxrloz-star/trabajo-final.git
cd trabajo-final
```

También puedes descargar el código desde GitHub usando **Code → Download ZIP** y extraerlo en la carpeta `www` de Laragon. Este ZIP es solo una forma de descarga; el proyecto está almacenado en GitHub como archivos y carpetas normales.

### 2. Copiar el proyecto a Laragon

Coloca la carpeta del proyecto dentro de:

```
C:\laragon\www\trabajo-final
```

Inicia Laragon y enciende **Apache** y **MySQL**.

Abre en el navegador:

```
http://localhost/trabajo-final/
```

Si configuraste un virtual host de Laragon, también puedes usar el dominio local que este genere.

### 3. Preparar la base de datos (para cuentas y multijugador)

1. Abre phpMyAdmin desde Laragon o visita `http://localhost/phpmyadmin`.
2. Selecciona la opción **Importar**.
3. Elige el archivo `database.sql` que está en la raíz del proyecto.
4. Ejecuta la importación.

El script crea la base de datos `senati_multijugador` y las tablas `usuarios` e `historial_sesiones`.

Configuración predeterminada de conexión:

| Parámetro | Valor predeterminado |
|---|---|
| Host | `127.0.0.1` |
| Base de datos | `senati_multijugador` |
| Usuario | `root` |
| Contraseña | Vacía |

Si tu MySQL usa otros datos, define las variables de entorno `DB_HOST`, `DB_NAME`, `DB_USER` y `DB_PASSWORD`, o ajusta la conexión en `auth/config.php`.

### 4. Instalar e iniciar el servidor multijugador

Abre otra ventana de PowerShell o CMD dentro de `C:\laragon\www\trabajo-final` y ejecuta:

```bash
npm install
npm start
```

El servidor Socket.IO escucha por defecto en el puerto **3001**. No cierres esa ventana mientras uses el multijugador.

Si el puerto está ocupado, detén el proceso que lo utiliza o configura la variable de entorno `PORT` antes de ejecutar `npm start`.

### 5. Crear una cuenta e iniciar sesión

Con Apache y MySQL encendidos y Node ejecutándose:

1. Abre `http://localhost/trabajo-final/auth/register.php`.
2. Registra un usuario.
3. Inicia sesión desde la opción de acceso del proyecto.
4. Entra al visor y comprueba el panel de chat/multijugador.

La primera ejecución crea automáticamente el secreto local compartido por PHP y Node en `auth/secret.local.php`. **Ese archivo no se debe subir a GitHub ni compartir.** Está excluido mediante `.gitignore`.

## Ejecución rápida en cada sesión

Después de instalar las dependencias por primera vez:

1. Abre Laragon y enciende Apache y MySQL.
2. Abre una terminal en la carpeta del proyecto.
3. Ejecuta `npm start` y deja esa terminal abierta.
4. Visita `http://localhost/trabajo-final/`.

No es necesario volver a ejecutar `npm install` cada vez, salvo que cambien las dependencias.

## Controles principales

| Acción | Control |
|---|---|
| Moverse | W, A, S, D o flechas |
| Correr | Shift |
| Saltar | Espacio |
| Agacharse | C |
| Sentarse / interactuar | E |
| Cambiar cámara | V |
| Mirar alrededor | Mouse |
| Conducir | E cerca de un vehículo |
| Chat | Panel de chat del visor |

El panel de la interfaz incluye opciones para cambiar de vista, ambiente, calidad gráfica y configuración del personaje.

## Estructura del proyecto

```
trabajo-final/
├── auth/                 # Registro, login, sesión y conexión PHP
├── css/                  # Hojas de estilo
├── js/                   # Escena 3D, personajes, controles e interacciones
├── vendor/               # Three.js y complementos locales
├── database.sql          # Creación de la base de datos y tablas
├── index.php             # Entrada principal del visor
├── server.js             # Servidor Node.js y Socket.IO
├── package.json          # Dependencias y comando npm start
├── MULTIPLAYER.md        # Detalles técnicos del multijugador
└── README.md             # Esta guía
```

## Problemas frecuentes

**La página muestra error de conexión a MySQL**
- Comprueba que MySQL esté encendido en Laragon.
- Verifica que importaste `database.sql`.
- Revisa usuario, contraseña y nombre de la base de datos en `auth/config.php`.

**No permite registrarse o iniciar sesión**
- Accede a través de Apache (`http://localhost/...`), no abriendo el PHP como archivo local.
- Comprueba que PHP tenga habilitada la extensión PDO MySQL.
- Revisa que la base de datos y las tablas existan.

**El chat indica que no hay conexión o no aparecen otros jugadores**
- Comprueba que la terminal de Node muestre que escucha en el puerto 3001.
- Ejecuta `npm install` si todavía no instalaste las dependencias.
- Mantén ejecutándose `npm start`.
- Si cambiaste de puerto o dominio, revisa `PORT`, `CLIENT_ORIGIN` y la URL del servidor Socket.IO configurada por el cliente.

**La escena 3D aparece negra o lenta**
- Activa WebGL y actualiza el navegador y el controlador gráfico.
- Prueba el nivel de calidad **Media** o **Baja** desde el panel.

## Seguridad y despliegue

Esta configuración está pensada para desarrollo local. Para publicarlo en Internet, utiliza HTTPS, configura correctamente el origen permitido (`CLIENT_ORIGIN`), protege las credenciales de MySQL y establece el mismo secreto `MULTIPLAYER_SECRET` (mínimo 32 caracteres) en PHP y Node mediante variables de entorno. No publiques `auth/secret.local.php`, contraseñas, tokens ni archivos de configuración privados.

Para más detalles del protocolo multijugador y autenticación, consulta [MULTIPLAYER.md](MULTIPLAYER.md).
