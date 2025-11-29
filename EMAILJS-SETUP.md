# Configuración de EmailJS para Notificaciones por Email

## 📧 ¿Qué hace este sistema?

Cada vez que un usuario llena un formulario en tu aplicación (talleres, terapias, repositorio), se enviará automáticamente un correo a **legadoenvozviva@gmail.com** con toda la información del usuario.

## 🚀 Pasos para Configurar EmailJS

### 1. Crear Cuenta en EmailJS

1. Ve a [https://www.emailjs.com/](https://www.emailjs.com/)
2. Haz clic en **"Sign Up"** (Registrarse)
3. Crea tu cuenta con el email **legadoenvozviva@gmail.com**
4. Verifica tu email

### 2. Configurar Servicio de Email (Gmail)

1. Una vez dentro, ve a **"Email Services"** en el menú lateral
2. Haz clic en **"Add New Service"**
3. Selecciona **Gmail**
4. Haz clic en **"Connect Account"**
5. Selecciona tu cuenta **legadoenvozviva@gmail.com** y autoriza el acceso
6. Copia el **Service ID** que aparece (algo como `service_xxxxxxx`)

### 3. Crear Template de Email

1. Ve a **"Email Templates"** en el menú lateral
2. Haz clic en **"Create New Template"**
3. Configura el template con estos campos:

#### Configuración del Template:

**To Email:**
```
{{to_email}}
```

**From Name:**
```
Legado en Voz Viva - Notificaciones
```

**Subject:**
```
Nueva solicitud: {{service_type}}
```

**Content (HTML):**
```html
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
  <div style="background-color: #2d5016; color: white; padding: 20px; border-radius: 8px 8px 0 0;">
    <h1 style="margin: 0;">🌱 Nueva Solicitud Recibida</h1>
  </div>
  
  <div style="background-color: white; padding: 30px; border-radius: 0 0 8px 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
    <h2 style="color: #2d5016; border-bottom: 2px solid #8fbc3f; padding-bottom: 10px;">
      Servicio: {{service_type}}
    </h2>
    
    <div style="margin: 20px 0;">
      <h3 style="color: #555;">📋 Información del Usuario:</h3>
      <ul style="list-style: none; padding: 0;">
        <li style="padding: 8px 0; border-bottom: 1px solid #eee;">
          <strong>Nombre:</strong> {{user_name}}
        </li>
        <li style="padding: 8px 0; border-bottom: 1px solid #eee;">
          <strong>Email:</strong> {{user_email}}
        </li>
        <li style="padding: 8px 0; border-bottom: 1px solid #eee;">
          <strong>Teléfono:</strong> {{user_phone}}
        </li>
        <li style="padding: 8px 0; border-bottom: 1px solid #eee;">
          <strong>Taller:</strong> {{taller}}
        </li>
        <li style="padding: 8px 0; border-bottom: 1px solid #eee;">
          <strong>Programa:</strong> {{programa}}
        </li>
        <li style="padding: 8px 0; border-bottom: 1px solid #eee;">
          <strong>Experiencia:</strong> {{experiencia}}
        </li>
        <li style="padding: 8px 0; border-bottom: 1px solid #eee;">
          <strong>Condición:</strong> {{condicion}}
        </li>
      </ul>
    </div>
    
    <div style="margin: 20px 0; padding: 15px; background-color: #f5f5f5; border-radius: 5px;">
      <h3 style="color: #555; margin-top: 0;">💬 Mensaje:</h3>
      <p style="margin: 0; white-space: pre-wrap;">{{message}}</p>
    </div>
    
    <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; color: #999; font-size: 12px;">
      <p>📅 Fecha de solicitud: {{date}}</p>
      <p>Este correo fue generado automáticamente desde la plataforma Legado en Voz Viva.</p>
    </div>
  </div>
</div>
```

4. Guarda el template y copia el **Template ID** (algo como `template_xxxxxxx`)

### 4. Obtener Public Key

1. Ve a **"Account"** → **"General"** en el menú
2. En la sección **"API Keys"**, copia tu **Public Key**
3. Se verá algo como: `aBcDeFgHiJkLmNoPqRsTuVwXyZ`

### 5. Configurar las Variables de Entorno

1. Abre el archivo `.env` en la raíz del proyecto
2. Reemplaza los valores con tus credenciales:

```env
VITE_EMAILJS_PUBLIC_KEY=tu_public_key_aqui
VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
```

### 6. Reiniciar el Servidor

```bash
npm run dev
```

## ✅ Verificar que Funciona

1. Llena un formulario en tu aplicación (cualquier servicio)
2. Deberías recibir un email en **legadoenvozviva@gmail.com**
3. En la consola del navegador (F12) verás:
   - `📧 Enviando email de notificación...`
   - `✅ Email enviado exitosamente`

## 🔍 Solución de Problemas

### Error: "Missing configuration"
- Verifica que hayas configurado correctamente las variables de entorno en `.env`
- Asegúrate de reiniciar el servidor después de modificar `.env`

### Error: "Invalid public key"
- Verifica que el Public Key sea correcto
- Asegúrate de no tener espacios extra al copiarlo

### No llegan los emails
- Verifica la carpeta de Spam/Correo no deseado
- Verifica en EmailJS → "History" si el email se envió correctamente
- Asegúrate de haber verificado el email en EmailJS

### Límites del Plan Gratuito
- EmailJS Plan Gratuito: **200 emails/mes**
- Si necesitas más, considera actualizar a un plan de pago

## 📊 Monitoreo

Puedes ver el historial de emails enviados en:
- EmailJS Dashboard → **"History"**
- Allí verás todos los emails enviados, su estado y si hubo errores

## 🔒 Seguridad

- Las credenciales están en variables de entorno (`.env`)
- Asegúrate de que `.env` esté en tu `.gitignore`
- Nunca compartas tu Public Key públicamente

## 📞 Soporte

Si tienes problemas:
1. Revisa la consola del navegador (F12)
2. Verifica el Dashboard de EmailJS
3. Contacta al soporte de EmailJS: https://www.emailjs.com/docs/

---

## 📝 Ejemplo de Email que Recibirás

Cuando alguien se inscriba a un taller, recibirás un email como este:

```
Asunto: Nueva solicitud: Talleres en la Huerta

Servicio: Talleres en la Huerta

📋 Información del Usuario:
- Nombre: Juan Pérez
- Email: juan@example.com
- Teléfono: 300 123 4567
- Taller: Introducción a la Huerta Urbana
- Experiencia: Principiante

💬 Mensaje:
Estoy muy interesado en aprender sobre agricultura urbana.

📅 Fecha de solicitud: sábado, 23 de noviembre de 2025, 10:30 a. m.
```

## 🎯 Servicios Configurados

El sistema de notificaciones está configurado en:

1. ✅ **Talleres en la Huerta** (`/talleres-huerta`)
2. ✅ **Talleres Online** (`/talleres-online`)
3. ✅ **Terapia en Huerta** (`/terapia-huerta`)
4. ✅ **Acceso al Repositorio** (`/repositorio`)

¡Listo! Tu sistema de notificaciones por email está completamente configurado. 🎉
