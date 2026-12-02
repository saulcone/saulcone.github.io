# 03 · Proyectos (casos de estudio)

Van en el carrusel de proyectos, en este orden: MiSiX, TPV Virtual, inventario, Habit Tracker y este portfolio. El TFG no va en el carrusel: tiene su propio apartado justo debajo. Los proyectos de empresa (Beply, NAX Solutions) no van aquí: se cuentan en Experiencia.

Estructura recomendada para cada caso de estudio:
1. **Problema** (1-2 frases).
2. **Qué construí** (3-5 viñetas).
3. **Decisiones técnicas** (por qué esas herramientas).
4. **Resultado** (solo hechos verificables, sin métricas inventadas).
5. **Stack** (chips).
6. **Enlaces** (repo, vídeo, memoria).

---

## 1. Navegación autónoma de drones con VLMs (TFG) — DESTACADO
Ene. 2026 – Jul. 2026 · Python · Qwen3-VL · Ollama · Unity

Título de la memoria: *Ceguera Volumétrica en Navegación Autónoma de Drones mediante VLM* (Universidad de Alicante, julio de 2026).

> **Alcance real, no ampliar:** todo ocurre **en simulación** (Unity + ML-Agents, dron modelado a partir de un DJI Tello). **No hubo vuelo con dron real.** El VLM principal (Qwen3-VL 235B) se ejecutó **en la nube** a través de Ollama, no en local. No usar «vuelo físico», «en local», «sin nube» ni «100 % autónomo».

**Problema:** los sistemas de navegación con VLMs basados en comandos discretos no resuelven bien el cruce de puertas en interiores: el modelo no percibe el volumen del dron respecto al hueco («ceguera volumétrica»), oscila y pierde el objetivo.

**Punto de partida:** VLN-Pilot (Domínguez-Dager et al., 2026, arXiv:2602.05552). El código base del repositorio es de Bessie Domínguez y Sergio Suescun; el trabajo de Saúl está en la rama `nuevo_flujo_desarrollo`. Hay que citarlo siempre: no presentar el sistema como construido desde cero.

**Qué construyó:**
- Movilidad adaptativa inspirada en See, Point, Fly (Hu et al., 2025): el VLM señala puntos en la imagen y la capa de control los convierte en movimiento, en lugar de elegir comandos discretos.
- Capa de seguridad (SafetyEnvelope) basada en el sensor de visión del dron (la cámara): detecta bordes verticales de paredes y marcos con un filtro Sobel e intercepta las órdenes antes de un choque, sobre todo en pasos estrechos. No usa sensores de distancia: no describirla así.
- Sistema de misiones con metas explícitas y un medidor de progreso.
- Inyección constante de contexto para que el modelo no pierda el objetivo.
- Batería de pruebas: 9 escenarios × 5 repeticiones × 2 sistemas = 90 ejecuciones, con el mismo VLM en ambos.

**Decisiones técnicas:**
- Bucle de percepción–acción frente a comandos discretos: reduce los comportamientos oscilatorios y los bucles de realineación.
- Modelo en la nube: hacer las pruebas en local no era viable sin una GPU capaz.

**Resultados (memoria, cuadro 6.2; meta alcanzada):**

| Puertas a cruzar | Propuesta propia | Propuesta base |
|---|---|---|
| 0 | 100 % (15/15) | 66,7 % (10/15) |
| 1 | 70 % (14/20) | 0 % (0/20) |
| 2 | 0 % (0/10) | 0 % (0/10) |
| **Global** | **64,4 % (29/45)** | **22,2 % (10/45)** |

Sin metas falsas en la propuesta propia.

**Limitaciones (mostrarlas):** ninguna misión de 2 puertas se completó; el dron pierde la referencia con vistas uniformes o tras giros grandes; la capa de seguridad reduce las colisiones, pero no las elimina.

**Trabajo futuro:** pasar a un DJI Tello real y probar VLMs reducidos que puedan ejecutarse en el propio dron.

**Recursos visuales:**
- Vídeo de simulación: `public/video/tfg-simulacion.mp4` (37 s, sin audio, rotulado como simulación).
- Diagrama del bucle See → Point → Fly en SVG.
- Repo: https://github.com/saulcone/drone-llm-saul/tree/nuevo_flujo_desarrollo
- Memoria: no se enlaza por ahora (ver `08-pendientes.md`).

---

## 2. MiSiX — la habitación que recuerda dónde dejaste tus cosas
Nov. 2026 · React 19 · TypeScript · Vite (PWA) · Python · FastAPI · YOLO · ONNX Runtime Web

I Hackathon de Tecnologías Accesibles e Inclusivas, Reto de Turismo. Grupo 15, Los Maldeanos: Saúl Conejo, Fabián Godoy, José Joaquín Sánchez y Javier Sánchez. **Proyecto en equipo:** no presentarlo como individual; la parte de Saúl está abajo.

**Resumen para la tarjeta:** una web instalable para hoteles que ayuda a las personas ciegas o con baja visión a encontrar sus cosas donde las dejaron después de cada limpieza. El personal hace una foto por zona, una IA que funciona en el propio móvil detecta qué se ha movido y la app no deja cerrar la habitación hasta que todo vuelve a su sitio. Revisada contra WCAG 2.2 AA.

**Problema:** una persona ciega o con baja visión organiza la habitación del hotel para encontrar sus cosas sin ayuda. Basta una limpieza bienintencionada para que el mando, las gafas o la medicación ya no estén donde los dejó, y tiene que buscarlos a tientas o llamar a recepción. El personal limpia bien, pero no sabe qué es importante para ese huésped ni dónde iba cada cosa.

**Solución:**
- Captura de entrada: limpieza escanea una etiqueta QR del mueble y hace una foto por zona. Cómo dejó el huésped la habitación pasa a ser la referencia.
- Captura de salida: la app compara objeto, zona y posición, y no deja cerrar la habitación si falta algo imprescindible o hay un obstáculo en el camino de la cama al baño.
- El huésped escanea la puerta y oye «Limpieza terminada a las 11:42. Todo en su sitio», con su lector de pantalla o con la voz de la app. También puede preguntar qué hay en un mueble, dónde está un objeto, seguir un recorrido guiado con referencias táctiles o preparar su perfil desde casa.
- Privacidad desde el diseño: las fotos no salen del móvil. La detección se hace en el navegador y al servidor solo sube «objeto, zona, posición». No se guarda ningún dato de salud y el personal no ve el nombre del huésped.
- Barato para el hotel: basta el móvil del personal y unas etiquetas impresas. No hay que instalar nada en la habitación.

**Qué hizo Saúl** (de punta a punta, desde la especificación hasta el PR revisado):
- Textos y avisos para el huésped (servidor): frases cortas pensadas para un lector de pantalla, que nunca dan información falsa.
- Captura de entrada del personal: el flujo de foto por zona, con miniaturas que se quedan en el dispositivo.
- Recorrido guiado: paso a paso y con voz, con referencias táctiles y metros en lugar de pasos (los pasos no le sirven a quien va en silla de ruedas).
- Perfil desde casa y «lo que deja el huésped manda»: el perfil se actualiza con lo que el huésped deja en la habitación, y se puede deshacer.
- Accesibilidad con VoiceOver y TalkBack: corrigió el lector QR y la ficha del personal.
- Integración continua: pruebas, lint y build en cada PR.
- Entrega: memoria del proyecto, diagramas y preparación de la demo y del pitch.

**Tecnología:** web con React 19, TypeScript y Vite como PWA instalable; API con Python y FastAPI; YOLO nano preentrenado en COCO, exportado a ONNX y ejecutado en el navegador con ONNX Runtime Web; despliegue en Render; Vitest, pytest, ESLint con jsx-a11y, Ruff y auditoría automática de accesibilidad con axe y navegación por teclado.

**Resultados (cifras de Saúl, no ampliar):**
- 28 especificaciones con criterios de aceptación, con flujo de ramas y PR revisados.
- Más de 650 pruebas automáticas entre la web y la API.
- WCAG 2.2 AA: de los 55 criterios A y AA, 44 se cumplen y 11 no aplican. La auditoría automática hace 962 comprobaciones con 0 fallos. Los recorridos completos se probaron con VoiceOver y TalkBack sin mirar la pantalla.
- Cubre los tres requisitos del reto: registrar dónde quiere el huésped sus objetos, que el personal deje la habitación como estaba tras una limpieza o reparación, y conservar el perfil para otra estancia si el huésped lo autoriza.

**Enlaces:**
- Demo: https://misitio-web.onrender.com/ (Huésped con el código 214001, o Limpieza con la habitación 214).
- Código: https://github.com/mrJavier81/HTAI26-Turismo-G15
- Vídeo del huésped: https://youtu.be/8eT3MVxE9QU · Vídeo de limpieza: https://youtu.be/fv1aB3i7NhA
- Imagen de la tarjeta (`public/img/proyecto-misix.webp`): dos capturas de la demo pública (privacidad del huésped y ficha de la habitación 214).

---

## 3. TPV Virtual
Java 21 · Spring Boot · Spring Security · JWT · MySQL · Redis · Vue 3 · Docker.
Proyecto académico en equipo: simulador de pasarela de pago con checkout alojado, transacciones y devoluciones, y paneles para comercios, soporte y administración. No mueve dinero real.
Parte de Saúl (según sus commits): registro y login con contraseñas hasheadas, gestión de claves de API y validación en el backend; autenticación con Pinia y vistas de soporte en el frontend. No presentarlo como proyecto individual.
Repos: https://github.com/fabgs/tpv-backend y https://github.com/fabgs/tpv-frontend · Demo: https://tpv-frontend.vercel.app/

## 4. Habit Tracker
Java 21 · Spring Boot 4.1 · PostgreSQL 16 · Flyway · JUnit 5 · Mockito · OpenAPI · Docker Compose · GitHub Actions.
Proyecto personal de aprendizaje, terminado: backend para definir hábitos y registrar el progreso día a día, calculando cada día según la zona horaria del usuario. API REST de 5 endpoints con OpenAPI/Swagger, tests en cada capa (`@DataJpaTest`, Mockito, `@WebMvcTest`), CI con GitHub Actions y un frontend básico en HTML y JavaScript. La imagen de la web va recortada sin el email.
Entidades: User, Habit, HabitLog. Repo: https://github.com/saulcone/habit-tracker

## 5. Sistema de gestión de inventario
Python · Django · Django Ninja · React · TypeScript · PostgreSQL · Docker.
Aplicación full-stack de productos e inventario con panel de métricas, autenticación JWT y control de acceso por roles (admin, staff, viewer). Repo: https://github.com/saulcone/event-driven-inventory-api
**Confidencialidad:** nació como prueba técnica para una empresa. No nombrar a la empresa en la web ni en el repo. La foto de la web va recortada sin la barra lateral. Aunque el repo se llama `event-driven`, no usa eventos: no describirlo así.

## 6. Este portfolio
Web estática, bilingüe, accesible, con CI/CD en GitHub Actions (build + tests + Lighthouse). Sirve como demostración de buenas prácticas.
