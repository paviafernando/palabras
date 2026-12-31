# Palabra secreta 🎈

Juego familiar de adivinar palabras (como el ahorcado, pero con globos): un chanchito vuela atado a los globos y cada letra equivocada revienta uno. Si se queda sin globos, cae al barro… ¡y le encanta!

- **4 niveles:** 🐣 Fácil (palabras cortas, dibujito y primera letra de regalo, ideal para chicos que empiezan a leer), 🦊 Medio, 🦉 Difícil y 🐉 Experto (palabras larguísimas y frases, sin dibujito).
- **480 palabras** en 15 categorías (animales, comidas, fantasía, lugares, Argentina…), sin repetir hasta agotar la categoría.
- **Muchos jugadores por turnos:** en la tele pasándose el control, o cada uno con su celular como teclado (QR en la pantalla de inicio). Acertar te deja seguir; errar pasa el turno.
- **Modo "uno elige la palabra"** 🤫: un jugador escribe la palabra (en su celu) y los demás la adivinan.
- **Premios:** puntos, monedas 🪙, estrellas, rachas 🔥, niveles de jugador y **álbum de figuritas** con sobres (6 páginas, figuritas doradas, premio por completar página).
- Pistas 💡, arriesgar la palabra entera 🎯, voz que dice las letras (ayuda a aprenderlas), modo princesa 👑, modo noche, música y efectos desactivables.
- Se juega con flechas + OK del control remoto, teclado o toque. Funciona **sin internet** en un dispositivo (los celulares como mando necesitan internet).
- Integrado con PF Juegos: `?hub=CODE` (sala `palabras-pf-CODE`), botón 🏠 y vuelta automática de los celulares.

- En la tele, cada botón muestra el número del control que lo aprieta (0 es el principal).
- Letras y palabras dichas por un narrador grabado en español e inglés (los nombres de los jugadores los dice la voz del navegador).

Sitio estático: `index.html` + `words.js`; dibujos 3D, voces, música y sonidos en `piel/` (créditos en `piel/CREDITOS.md`). Para sumar palabras, editá `words.js` (`PALABRA emoji`).

Los dibujos y sonidos se generan con los scripts de [`cajitas/tools/piel`](https://github.com/paviafernando/cajitas/tree/main/tools/piel). Si cambia algo de `piel/` o se agregan palabras, hay que volver a correr `arma_palabras.py` y `cierre.py palabras`.
