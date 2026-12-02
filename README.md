# PabellÃ³n modular SENATI â€“ Visor 3D y multijugador

AplicaciÃ³n web del pabellÃ³n/campus SENATI con escena 3D en Three.js, autenticaciÃ³n PHP, base de datos MySQL y multijugador mediante Node.js + Socket.IO.

## Requisitos

- Windows 10/11.
- Laragon con Apache y MySQL (PHP 8+ y extensiÃ³n PDO MySQL).
- Node.js LTS y npm.
- Git.

## InstalaciÃ³n en Laragon

1. Clona el repositorio dentro de `C:\laragon\www` o copia esta carpeta a esa ubicaciÃ³n.
2. Inicia Apache y MySQL desde Laragon.
3. Abre phpMyAdmin y ejecuta/importa el archivo `database.sql`. Se crea la base `senati_multijugador`.
4. Si tus datos MySQL no son los predeterminados, configura `DB_HOST`, `DB_NAME`, `DB_USER` y `DB_PASSWORD` en el entorno, o revisa `auth/config.php`.
5. Abre una terminal en la carpeta del proyecto y ejecuta:

   ```bash
   npm install
   npm start
   ```

6. MantÃ©n la terminal de Node abierta. El servidor multijugador usa el puerto 3001 por defecto.
7. Abre `http://localhost/trabajo-final/` en el navegador.

## Uso diario

- Enciende Apache y MySQL en Laragon.
- Ejecuta `npm start` desde la carpeta del proyecto.
- Abre `http://localhost/trabajo-final/`.

No abras `index.php` con doble clic: PHP debe ejecutarse a travÃ©s de Apache.

## Base de datos y cuentas

El script `database.sql` crea las tablas requeridas. El registro e inicio de sesiÃ³n estÃ¡n en `auth/`. La primera ejecuciÃ³n puede crear `auth/secret.local.php` para compartir el secreto entre PHP y Node.

**No publiques `auth/secret.local.php`, `.env`, contraseÃ±as ni tokens.** Estos archivos estÃ¡n excluidos por `.gitignore`.

## Controles

- Movimiento: W, A, S, D o flechas.
- Correr: Shift.
- Saltar: Espacio.
- Agacharse: C.
- Interactuar: E.
- Cambiar cÃ¡mara: V.
- Mouse: mirar alrededor.

Consulta `MULTIPLAYER.md` para mÃ¡s informaciÃ³n del sistema multijugador.

## SoluciÃ³n de problemas

- **Error de MySQL:** comprueba que MySQL estÃ© encendido, que importaste `database.sql` y que las credenciales sean correctas.
- **Error de inicio de sesiÃ³n:** abre el proyecto mediante `http://localhost/...`, no como archivo local; verifica PDO MySQL y las tablas.
- **Chat/multijugador desconectado:** mantÃ©n `npm start` ejecutÃ¡ndose y revisa que el puerto 3001 estÃ© libre.
- **Pantalla 3D negra:** habilita WebGL, actualiza el navegador/controlador grÃ¡fico y prueba bajar la calidad desde el panel.

## Despliegue

La configuraciÃ³n estÃ¡ pensada para desarrollo local. Para producciÃ³n utiliza HTTPS, configura los orÃ­genes permitidos y define un secreto `MULTIPLAYER_SECRET` seguro en PHP y Node. No reutilices credenciales de desarrollo.
