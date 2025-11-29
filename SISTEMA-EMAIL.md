# 📧 Sistema de Notificaciones por Email - Resumen Técnico

## 🎯 Objetivo

Enviar automáticamente un correo electrónico a **legadoenvozviva@gmail.com** cada vez que un usuario complete un formulario en cualquiera de los servicios de la plataforma.

## 🏗️ Arquitectura Implementada

### 1. Servicio de Email (`src/utils/emailService.js`)

Módulo centralizado que maneja toda la lógica de envío de emails:

```javascript
sendNotificationEmail(serviceType, formData)
```

**Características:**
- ✅ Inicialización automática de EmailJS
- ✅ Validación de configuración
- ✅ Manejo robusto de errores
- ✅ Logs detallados para debugging
- ✅ Fallback gracioso si falla el envío
- ✅ Formateo automático de datos

### 2. Integración en Páginas

El servicio está integrado en 4 páginas:

1. **TalleresHuerta.jsx** - Inscripción a talleres presenciales
2. **TalleresOnline.jsx** - Inscripción a talleres virtuales  
3. **TerapiaHuerta.jsx** - Solicitud de terapias
4. **Repositorio.jsx** - Solicitud de acceso al repositorio

### 3. Flujo de Funcionamiento

```
Usuario llena formulario
    ↓
useForm valida datos
    ↓
sendNotificationEmail() se ejecuta
    ↓
EmailJS envía email a legadoenvozviva@gmail.com
    ↓
Usuario ve notificación de confirmación
```

## 📦 Datos Enviados en Cada Email

El template recibe estos parámetros:

| Campo | Descripción | Ejemplo |
|-------|-------------|---------|
| `to_email` | Email destino (siempre legadoenvozviva@gmail.com) | legadoenvozviva@gmail.com |
| `service_type` | Tipo de servicio | "Talleres en la Huerta" |
| `user_name` | Nombre del usuario | "María García" |
| `user_email` | Email del usuario | "maria@example.com" |
| `user_phone` | Teléfono del usuario | "300 123 4567" |
| `taller` | Taller seleccionado | "Compostaje Casero" |
| `programa` | Programa de terapia | "Terapia Individual" |
| `experiencia` | Nivel de experiencia | "Principiante" |
| `condicion` | Condición especial | "Movilidad reducida" |
| `message` | Mensaje adicional | "Tengo mucho interés..." |
| `date` | Fecha y hora de solicitud | "23 de nov. 2025, 10:30" |
| `raw_data` | Todos los datos en JSON | {...} |

## 🔧 Configuración Requerida

### Variables de Entorno (`.env`)

```env
VITE_EMAILJS_PUBLIC_KEY=tu_public_key
VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
```

### Obtener Credenciales

1. **Public Key**: Dashboard → Account → General → API Keys
2. **Service ID**: Dashboard → Email Services → (tu servicio Gmail)
3. **Template ID**: Dashboard → Email Templates → (tu template)

## 🛡️ Manejo de Errores

El sistema está diseñado para ser resiliente:

### Si EmailJS no está configurado:
- ❌ No envía email
- ✅ Usuario ve mensaje de éxito
- ⚠️ Console muestra warning
- 📝 Se registra el error

### Si falla el envío:
- ❌ Email no se envía
- ✅ Usuario ve mensaje de éxito
- 🔍 Console muestra error detallado
- 📝 Se mantiene registro en formData

### Si todo funciona:
- ✅ Email enviado correctamente
- ✅ Usuario ve confirmación
- 📧 legadoenvozviva@gmail.com recibe notificación
- ✅ Console muestra éxito

## 📊 Monitoreo y Debugging

### Consola del Navegador (F12)

Mensajes que verás:

```javascript
// Inicialización exitosa
✅ EmailJS inicializado correctamente

// Enviando email
📧 Enviando email de notificación... {serviceType: "Talleres en la Huerta"}

// Éxito
✅ Email enviado exitosamente: {status: 200, text: "OK"}

// Error de configuración
⚠️ EmailJS no está configurado. Por favor, configura las variables de entorno.

// Error de envío
❌ Error enviando email: {text: "Invalid public key"}
```

### Dashboard de EmailJS

En [dashboard.emailjs.com](https://dashboard.emailjs.com) puedes ver:
- Historial de emails enviados
- Estado de cada envío (success/failed)
- Errores detallados
- Uso de cuota mensual

## 🧪 Testing

### Prueba Local

1. Configura las credenciales en `.env`
2. Inicia el servidor: `npm run dev`
3. Abre cualquier página de servicio
4. Llena un formulario
5. Verifica:
   - ✅ Notificación de éxito en la UI
   - ✅ Mensaje en consola del navegador
   - ✅ Email recibido en legadoenvozviva@gmail.com

### Prueba sin Configuración

Si no has configurado EmailJS:
- Usuario puede usar la app normalmente
- No se envían emails
- No hay errores visibles para el usuario
- Los datos se registran en console.log

## 📈 Límites y Costos

### Plan Gratuito de EmailJS
- 📧 **200 emails/mes**
- ✅ Templates ilimitados
- ✅ Servicios de email ilimitados
- ✅ Historial básico

### Si necesitas más:
- Plan Personal: $7/mes → 1,000 emails
- Plan Profesional: $15/mes → 5,000 emails
- Plan Enterprise: Personalizado

## 🔐 Seguridad

### Buenas Prácticas Implementadas:

1. ✅ Credenciales en variables de entorno
2. ✅ `.env` en `.gitignore`
3. ✅ Public Key visible en frontend (es seguro)
4. ✅ No hay secretos expuestos
5. ✅ Validación de datos en frontend

### Consideraciones:

- El Public Key de EmailJS está diseñado para usarse en el cliente
- El Service ID puede ser visible sin problemas
- El Template ID no es sensible
- EmailJS maneja la autenticación de forma segura

## 🚀 Despliegue

### Al hacer deploy:

1. Configura las variables de entorno en tu plataforma:
   - Vercel: Settings → Environment Variables
   - Netlify: Site settings → Environment Variables
   - Otros: Documentación de la plataforma

2. Usa los mismos nombres:
   - `VITE_EMAILJS_PUBLIC_KEY`
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`

3. Redeploy la aplicación

## 📚 Recursos

- [Documentación EmailJS](https://www.emailjs.com/docs/)
- [Ejemplos de Templates](https://www.emailjs.com/docs/examples/basic/)
- [API Reference](https://www.emailjs.com/docs/sdk/send/)
- [Troubleshooting](https://www.emailjs.com/docs/faq/)

## 🤝 Soporte

Para problemas o dudas:
1. Revisa los logs en la consola
2. Verifica el Dashboard de EmailJS
3. Lee la documentación oficial
4. Contacta: support@emailjs.com

---

**Última actualización:** 23 de noviembre de 2025  
**Versión:** 1.0.0  
**Desarrollado para:** Legado en Voz Viva
