# Inglés Nivel 1

App para estudiar el examen de Inglés Nivel 1 desde el celular (se instala como app y anda sin internet).

- **Temas y Práctica**: reglas cortas y preguntas propias por tema, más vocabulario. Libre.
- **Exámenes, Writing y Speaking**: simulacros con audio, consignas de escritura y role-plays. Como es material de la escuela, se baja de un servidor privado con usuario y clave (`servidor/srv.js`).

Probar en la PC: `node servidor/srv.js --dev` y abrir http://localhost:8794 (necesita la carpeta `privado/`, que no está en el repositorio).
Validar los datos: `node auditar.js`.
