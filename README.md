# Legado en Voz Viva

## Descripción General
Plataforma tecnológica diseñada para tender un puente intergeneracional, conectando la "Generación Silver" (adultos mayores poseedores de conocimiento agrícola tradicional y ancestral) con jóvenes interesados en la agricultura urbana, permacultura y sostenibilidad en Bogotá, Colombia. El proyecto busca la preservación del conocimiento, ofrecer un repositorio vivo de saberes y facilitar el acceso a talleres, terapias y productos agrícolas.

## Arquitectura de Software

El proyecto sigue una arquitectura de Single Page Application (SPA) modularizada, enfocada en la escalabilidad, mantenibilidad y rendimiento óptimo del lado del cliente.

### Frontend y Core Tecnológico
- **Framework Core:** Desarrollado con React 19, aprovechando las últimas características del ecosistema, empaquetado y servido a través de Vite para tiempos de compilación ultrarrápidos y HMR (Hot Module Replacement).
- **Enrutamiento:** Gestión de navegación mediante React Router DOM v7, implementando rutas protegidas (`ProtectedRoute.jsx`) para flujos de usuario autenticado y manejo dinámico de vistas.
- **Gestión de Estado:** Arquitectura basada en Context API, separando responsabilidades en contextos de dominio específico (`AuthContext` para sesión, `CartContext` para e-commerce).
- **Animaciones e Interfaz:** Uso intensivo de Framer Motion para transiciones fluidas, elevando la experiencia de usuario (UX). Estilos modulares puros (Vanilla CSS) adyacentes a cada componente.

### Patrones de Diseño y Lógica de Negocio
- **Custom Hooks:** Extracción de lógica de formularios mediante `useForm.js`, garantizando validación y manejo de estado centralizado y reutilizable.
- **Servicios Desacoplados:** Integración de notificaciones centralizada en `utils/emailService.js` mediante EmailJS, implementando un flujo robusto de validación, envío y registro de eventos comunicacionales transaccionales.
- **Persistencia Local:** Uso de LocalStorage para mantener el estado del carrito de compras y las preferencias del usuario sin dependencia inmediata de un backend.

## Integración de Inteligencia Artificial (IA)

Uno de los pilares tecnológicos del proyecto es la inclusión de un Asistente Virtual IA especializado en saberes ancestrales y agrícolas, diseñado para interactuar de forma natural y educativa con los usuarios (`Chatbot.jsx`).

### Especificaciones Técnicas del Modelo
- **Motor de Inferencia:** Utiliza la API de Groq debido a su capacidad de procesamiento LPU (Language Processing Unit), garantizando respuestas con latencia mínima.
- **Modelo de Lenguaje:** Se emplea Llama-3.3-70b-versatile, un LLM avanzado de código abierto optimizado para razonamiento complejo y seguimiento estricto de instrucciones.

### Prompt Engineering y Restricciones (Guardrails)
El asistente opera bajo un System Prompt altamente especializado que define los siguientes parámetros:
- **Dominio Exclusivo:** Restricción de respuestas estrictamente a prácticas agrícolas tradicionales, permacultura, agroecología, huertas urbanas y calendario lunar.
- **Tono y Personalidad:** Instruido para adoptar una postura cálida, respetuosa y reflexiva, emulando la sabiduría tradicional campesina.
- **Contexto Local:** Especializado en flora, cultivos y climas propios de Colombia.
- **Manejo de Desvíos:** El modelo está programado para rechazar amablemente preguntas fuera de su dominio, reorientando la conversación hacia la agricultura sustentable.

### Sistema de Alta Disponibilidad (Resiliencia)
Para garantizar la continuidad operativa, el componente de IA incorpora un sistema de Fallback Heurístico. En caso de que la API de Groq experimente fallos, exceda límites de cuota, o exista pérdida de conexión, el sistema enruta automáticamente las consultas a un motor interno de coincidencia de patrones (basado en palabras clave) que provee respuestas predefinidas de alta calidad.

## Estructura del Proyecto

El código fuente está organizado bajo el principio de cohesión y separación de responsabilidades:

- `src/components/`: Componentes UI reutilizables (Botones, Tarjetas, Chatbot, Layouts).
- `src/pages/`: Vistas de nivel superior enrutables (Home, Repositorio, Talleres, Terapia, Tienda).
- `src/context/`: Proveedores de estado global.
- `src/hooks/`: Lógica de React extraída y reutilizable.
- `src/utils/`: Servicios auxiliares, integraciones de terceros (EmailJS) y funciones puras.
- `src/assets/`: Recursos estáticos multimedia.

## Instalación y Configuración Local

1. **Clonar el repositorio** y navegar a la carpeta raíz.
2. **Instalar dependencias:**
   ```bash
   npm install
   ```
3. **Configurar variables de entorno:**
   Crear un archivo `.env` en la raíz del proyecto y configurar las siguientes credenciales:
   ```env
   VITE_GROQ_API_KEY=tu_api_key_de_groq
   VITE_EMAILJS_PUBLIC_KEY=tu_public_key_emailjs
   VITE_EMAILJS_SERVICE_ID=tu_service_id_emailjs
   VITE_EMAILJS_TEMPLATE_ID=tu_template_id_emailjs
   ```
4. **Ejecutar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```
   La aplicación estará disponible típicamente en `http://localhost:5174`.
5. **Compilación para Producción:**
   ```bash
   npm run build
   ```

Nota: Este proyecto fue desarrollado utilizando estándares modernos de ECMAScript y requiere Node.js v18 o superior.