# Fuentes verificadas · WhatsApp pirata (QR) vs. API oficial de Meta

1. **Autonomek · Contexto técnico y métricas oficiales:**
   - Fuente interna: `.agents/skills/videos-explicativos-claude/referencias/contexto-autonomek.md` y `https://autonomek.com` (`public/llms-full.txt`).
   - Datos usados:
     - Conexión de agentes sobre la **API oficial de Meta WhatsApp Business Cloud** (sin riesgo de bloqueos de línea).
     - Primera respuesta promedio verificada: **1,1 s** (`< 1,2 s`) 24/7.
     - Cifrado en tránsito **TLS 1.3**.
2. **Política oficial de Meta / WhatsApp Business Platform:**
   - URL: `https://developers.facebook.com/docs/whatsapp/cloud-api/`
   - URL: `https://www.whatsapp.com/legal/business-terms`
   - Fundamento técnico: el uso de automatización no autorizada emulando clientes web/sesiones QR viola los Términos de Servicio de WhatsApp y expone el número comercial a suspensión; la WhatsApp Business Cloud API utiliza autenticación oficial por token criptográfico sobre HTTPS/TLS para cuentas empresariales verificadas.
