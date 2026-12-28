# MenúCasa

Abre index.html en un navegador moderno para probar la aplicación. No necesita compilación, cuenta propia ni claves de API. Para instalarla en el móvil y usar la caché sin conexión, publícala por HTTPS.

## Publicación con GitHub Pages

1. Crea un repositorio público llamado menucasa en https://github.com/new con la rama main.
2. Descomprime el ZIP. Sube todos los archivos de su interior con Add file → Upload files. index.html debe quedar en la raíz. Confirma los cambios con Commit changes.
3. En Settings → Pages → Build and deployment selecciona Deploy from a branch, main y / (root). Pulsa Save.
4. Abre la dirección que aparece en Pages al terminar el despliegue. Suele ser https://TU-USUARIO.github.io/menucasa/
5. Con internet, abre la web, espera a que cargue y recárgala. En el móvil usa el menú del navegador para instalar o añadir a la pantalla de inicio. Comprueba después el acceso en modo avión.

[Documentación de GitHub](https://docs.github.com/es/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Primera semana

Pulsa Guardar y llama al plan inicial «Nochevieja». El historial guarda referencias a las recetas y refleja ediciones posteriores. Pulsa ◇ para fijar platos y Generar menú para cambiar los demás. Usa ⇄ para sustituir o intercambiar, o elige Comer fuera. Imprimir / PDF abre el diálogo del navegador. Escoge Guardar como PDF si está disponible.

En Recetario edita los platos. Marca En pausa si aún no quieres que una receta participe. En Ajustes puedes limitar los minutos y activar ocasiones especiales. La compra se escala desde dos raciones. Las instrucciones escritas no cambian al modificar el número de comensales.

El generador prioriza variar grupos y evitar repeticiones. No calcula nutrientes. Al principio hay siete comidas y siete cenas ordinarias, así que variará principalmente el orden. Añade más recetas para cambiar los platos entre semanas. Si limitas mucho el tiempo puede repetir. En Cocina, el domingo toma como referencia el lunes del menú visible.

## Datos

La web guarda los cambios en localStorage del navegador. No hay sincronización. En Ajustes descarga una copia completa regularmente y antes de cambiar de navegador, dirección o dispositivo. Restaurar una copia sustituye los datos locales. No subas tus copias al repositorio público.

recetas.json es un ejemplo de importación. La aplicación ya contiene estas recetas. Importa listas nuevas desde Recetario y omite nombres duplicados. Usa números decimales y la misma unidad y nombre para sumar productos, por ejemplo «100 g arroz». Las cantidades sin número aparecen una vez. Los extras se añaden aparte. Las compras marcadas se reinician al regenerar el menú.

Para pedir recetas compatibles, adjunta recetas.json como modelo y pide «Genera un array JSON de recetas para dos personas con id de texto, nombre, minutos enteros, tipo comida o cena, taper booleano, grupo, ingredientes y pasos como listas de textos y adelanto para la víspera. Escribe cada ingrediente con número decimal, unidad y nombre como en el ejemplo. No repitas nombres».

## MenúCasa 2 · Seguridad y actualización

Antes de actualizar, abre la versión anterior en el dispositivo donde guardaste los menús y descarga la copia completa desde Ajustes. Conserva el JSON en privado, fuera del repositorio. Usa la misma dirección de GitHub Pages y el mismo navegador para que la versión nueva pueda leer los datos compatibles de la anterior al iniciar por primera vez. La v2 conserva la clave antigua separada. Si cambias de dirección o navegador, importa tu copia en Ajustes. Cierra las pestañas de la versión antigua y vuelve a abrir la web con conexión para actualizar la caché.

### Protección de GitHub

1. Entra directamente en [la seguridad de tu cuenta](https://github.com/settings/security). En Settings → Password and authentication, comprueba si ya está activa la autenticación de dos factores.
2. Si falta, pulsa Enable two-factor authentication. Elige una aplicación de autenticación gratuita, escanea el código QR en privado y confirma el código temporal en GitHub. No compartas el QR ni los códigos.
3. Descarga los códigos de recuperación y guárdalos fuera del repositorio y del teléfono principal. Si es posible, añade un segundo método. [Guía oficial de GitHub](https://docs.github.com/es/authentication/securing-your-account-with-two-factor-authentication-2fa/configuring-two-factor-authentication).
4. Revisa las personas con permiso de escritura. Sube solo los archivos de este paquete, sin copias personales. Mantén activado HTTPS en Pages y evita publicar otros proyectos de terceros bajo el mismo dominio.

### Alcance

La política CSP del documento autoriza el código y los estilos incluidos mediante hashes SHA-256. Bloquea conexiones de datos desde la página, formularios externos, objetos y marcos. El navegador sigue contactando con el alojamiento para descargar y actualizar el sitio. El trabajador de caché solo gestiona las rutas previstas. No hay analítica, credenciales ni bibliotecas externas. Editar el código o los estilos de index.html exige actualizar sus hashes CSP. Cambiar recetas desde la interfaz no requiere tocar el código.

La CSP no protege frente a quien controle la publicación y pueda sustituir también la política. Los datos locales y las copias JSON no están cifrados. Otros sitios bajo el mismo origen podrían leerlos. No introduzcas secretos ni información sensible.

La importación admite archivos .json de hasta 2 000 000 bytes. Máximos de 1000 recetas, 500 semanas y 200 extras. Usa los campos de recetas.json con identificadores únicos de letras latinas sin tildes, números, guiones o guiones bajos. No uses etiquetas HTML ni los signos de menor o mayor que. Los archivos incompatibles se rechazan completos. Guarda la copia original si necesitas adaptarla.
