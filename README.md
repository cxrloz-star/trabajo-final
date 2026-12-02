# Pabellón modular SENATI – Visor 3D y multijugador

Aplicación web interactiva que representa un pabellón educativo en 3D. Incluye recorrido en primera/tercera persona, interacción con elementos, autenticación de usuarios y chat/multijugador.

## Guía rápida de usuario

1. Ingresa a la dirección web que te comparta el administrador del proyecto.
2. Si todavía no tienes una cuenta, selecciona **Crear cuenta / Registrarse**.
3. Completa el formulario de registro (nombre de usuario, correo y contraseña).
4. Cuando termine el registro, inicia sesión con tu nombre de usuario y contraseña.
5. Al entrar al pabellón, utiliza el teclado y el mouse para recorrer el entorno.
6. Para conversar con otros participantes, escribe tu mensaje en el cuadro del **Chat global** y pulsa **Enviar**.
7. Usa los botones **Ocultar ficha** y **Ocultar chat** para esconder cada panel. Pulsa **Mostrar ficha** o **Mostrar chat** para volver a abrirlos.

### Controles del recorrido 3D

| Acción | Control |
|---|---|
| Avanzar, retroceder y desplazarse | W, A, S, D o flechas |
| Correr | Shift |
| Saltar | Espacio |
| Agacharse | C |
| Interactuar | E |
| Cambiar cámara | V |
| Mirar alrededor | Mover el mouse |

## Cómo registrarte

1. En la pantalla de acceso, pulsa **Crear cuenta** o **Registrarse**.
2. Escribe un nombre de usuario de 3 a 32 caracteres. Se admiten letras, números, guion bajo, punto y guion.
3. Ingresa un correo electrónico válido.
4. Crea una contraseña de al menos 8 caracteres.
5. Pulsa **Registrar**.
6. Si el registro fue correcto, volverás a la pantalla de inicio de sesión. Ingresa tu nombre de usuario y contraseña para entrar.

**Importante:** el nombre de usuario y el correo no pueden estar registrados previamente. No compartas tu contraseña con otras personas.

## Autores y créditos

- **Autor / responsable del repositorio:** `@cxrloz-star`.
- **Colaboradores:** pendientes de confirmar e incorporar sus nombres.
- **Proyecto académico:** Pabellón modular SENATI.
- **Tecnologías utilizadas:** PHP, JavaScript, Three.js, MySQL, Node.js y Socket.IO.

Si el proyecto fue desarrollado por un equipo, añade aquí los nombres completos de todos los integrantes y, si corresponde, su sección o especialidad. No se han inventado nombres de colaboradores.

## Instalación para ejecutar el proyecto (desarrollo local)

### Requisitos

- Windows 10/11.
- Laragon con Apache y MySQL.
- PHP 8 o superior y extensión PDO MySQL.
- Node.js LTS y npm.

### Pasos

1. Clona el repositorio dentro de `C:\laragon\www\`:
   ```bash
   git clone https://github.com/cxrloz-star/trabajo-final.git
   ```
2. Abre Laragon e inicia **Apache** y **MySQL**.
3. En phpMyAdmin, importa el archivo `database.sql`. Este crea la base de datos `senati_multijugador`.
4. Si tus credenciales MySQL son distintas a las predeterminadas, configura los valores correspondientes en `auth/config.php` o en las variables de entorno indicadas por el proyecto.
5. Abre una terminal en la carpeta del proyecto y ejecuta:
   ```bash
   npm install
   npm start
   ```
6. Mantén la terminal de Node.js abierta para que funcione el servicio de chat/multijugador (puerto 3001 por defecto).
7. Abre en el navegador: `http://localhost/trabajo-final/`.

No abras `index.php` con doble clic: PHP debe ejecutarse mediante Apache.

## Solución rápida de problemas

- **No carga la página:** verifica que Apache esté iniciado y que el proyecto esté dentro de `C:\laragon\www\`.
- **Error de base de datos:** confirma que MySQL esté activo y que importaste `database.sql`.
- **No permite registrarte:** comprueba que el nombre de usuario y correo no estén usados y que la contraseña tenga al menos 8 caracteres.
- **No funciona el chat:** verifica que ejecutaste `npm install` y que `npm start` siga activo.
- **No aparece el entorno 3D:** usa un navegador actualizado y comprueba que WebGL esté habilitado.

## Seguridad

No subas ni compartas `auth/secret.local.php`, archivos `.env`, contraseñas ni tokens. Para publicar el sistema en Internet se requiere HTTPS y una configuración segura de servidor, base de datos y secretos.
