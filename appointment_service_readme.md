# Appointment Service API

API para manejar citas de asegurados, construida con Serverless y AWS Lambda.

---

## Endpoints

### 1️⃣ Crear una cita

```bash
POST https://x34j92w0i5.execute-api.us-east-1.amazonaws.com/appointment
```

**Headers:**

```
Content-Type: application/json
```

**Body:**

```json
{
  "insuredId": "18",
  "scheduleId": 1,
  "countryISO": "PE"
}
```

**Ejemplo con `curl`:**

```bash
curl -X POST https://x34j92w0i5.execute-api.us-east-1.amazonaws.com/appointment \
  -H "Content-Type: application/json" \
  -d '{"insuredId":"18","scheduleId":1,"countryISO":"PE"}'
```

---

### 2️⃣ Obtener todas las citas de un asegurado

```bash
GET https://x34j92w0i5.execute-api.us-east-1.amazonaws.com/appointment/{insuredId}
```

**Ejemplo con `curl`:**

```bash
curl -X GET https://x34j92w0i5.execute-api.us-east-1.amazonaws.com/appointment/18
```

Retorna un listado de citas asociadas al `insuredId` indicado.

---

## Despliegue

Para desplegar la API en AWS usando Serverless Framework:

```bash
npx serverless deploy
```

---

## Notas

- La API utiliza **DynamoDB** para almacenar las citas.
- Se usan **Lambda Functions** para los handlers y **SNS/EventBridge** para notificaciones de eventos.
- Todos los parámetros son validados mediante **JSON Schema**.