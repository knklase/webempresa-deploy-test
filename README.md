# Webempresa Deploy Test

Web estática de prueba para publicar un sitio desde GitHub en un hosting compartido de Webempresa, usando Git Version Control de cPanel.

No hay proceso de compilación. Apache puede servir estos archivos directamente.

## Archivos

- `index.html`: página principal, en la raíz del repositorio.
- `styles.css`: estilos.
- `script.js`: interacción del botón.
- `README.md`: esta documentación.

## Requisitos

- HTML5, CSS3 y JavaScript vanilla.
- Sin frameworks, Node.js, npm, PHP ni bases de datos.
- Rutas relativas para CSS y JavaScript.

## Cómo publicarla

1. Sube este repositorio a GitHub, con `index.html` en la raíz.
2. En cPanel de Webempresa, abre **Git Version Control**.
3. Clona el repositorio en el directorio público del dominio, normalmente `public_html`.
4. Tras cada cambio en GitHub, actualiza el repositorio desde cPanel (*Pull or Deploy*).

Si prefieres una copia manual, basta con subir estos archivos a la carpeta pública de Apache.

## Comprobación local

Abre `index.html` en el navegador o sirve la carpeta con cualquier servidor estático. La página debe mostrar el estado del despliegue, la versión 1.0 y un botón que cambia el mensaje.
