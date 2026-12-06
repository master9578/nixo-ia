# Nixo IA web

Importa este directorio o su repositorio en Vercel como un proyecto estático **Other**. Usa Hobby solo para uso personal o no comercial. La raíz debe contener este archivo, `index.html` y `vercel.json`. El directorio de salida es `.`. El backend únicamente expone `GET /api/health`. La IA corre en el navegador, sin claves ni API de inferencia.

Después del despliegue inicial, agrega `nixoia.com` y `www.nixoia.com` en **Settings → Domains**. Deja activados los servidores DNS actuales de GoDaddy. Usa los valores exactos que muestre ese proyecto de Vercel para `A @` y `CNAME www`, y añade `TXT` solo si Vercel lo solicita. Comprueba HTTPS en ambos nombres antes de compartir la dirección.

La base SQLite, los perfiles y el Ollama del Mac quedan fuera de la publicación.
