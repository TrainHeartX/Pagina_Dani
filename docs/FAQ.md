# Preguntas Frecuentes (FAQ)

Respuestas a consultas frecuentes sobre la operación de la plataforma.

---

## ❓ 1. Hice un cambio de stock y no llegó el correo de alerta, ¿por qué?
El correo de alerta solo se envía si:
1. El cambio es una **disminución** de stock o una **eliminación** de producto.
2. El usuario activo que realiza la modificación es un administrador secundario (`usu1`). Si el cambio lo realiza el administrador principal `Anderson`, la alerta no se envía para evitar correos redundantes.
3. No existe un correo en el buzón oficial que compruebe un pago por el valor del descuento en las últimas 24 horas.

---

## ❓ 2. ¿Qué pasa si el servidor de auditoría no puede conectar al correo?
Si ocurre un fallo de red o el protocolo IMAP está inactivo en la cuenta de Gmail, el backend capturará el error, asumirá la transacción como "no verificada" y de todos modos enviará la alerta por SMTP al administrador principal para asegurar que no se omitan discrepancias.

