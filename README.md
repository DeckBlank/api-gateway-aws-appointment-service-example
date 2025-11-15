# Appointment Service API

API para manejar citas de asegurados, construida con Serverless y AWS Lambda.

---

## Endpoints

### 1️⃣ Crear una cita

```bash
POST https://{{apiId}}.execute-api.us-east-1.amazonaws.com/appointment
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
curl -X POST https://{{apiId}}.execute-api.us-east-1.amazonaws.com/appointment \
  -H "Content-Type: application/json" \
  -d '{"insuredId":"18","scheduleId":1,"countryISO":"PE"}'
```

---

### 2️⃣ Obtener todas las citas de un asegurado

```bash
GET https://{{apiId}}.execute-api.us-east-1.amazonaws.com/appointment/{insuredId}
```

**Ejemplo con `curl`:**

```bash
curl -X GET https://{{apiId}}.execute-api.us-east-1.amazonaws.com/appointment/18
```

Retorna un listado de citas asociadas al `insuredId` indicado.

---

## Test Unitarios

Para ejecutar los test unitarios:

```bash
npm run test
```

## Despliegue

Para desplegar la API en AWS usando Serverless Framework:

```bash
npm run deploy
```

---

## Notas

- La API utiliza **DynamoDB** para almacenar las citas.
- Se usan **Lambda Functions** para los handlers y **SNS/EventBridge** para notificaciones de eventos.
- Todos los parámetros son validados mediante **JSON Schema**.

---

**Autor:** 
José Luciano Guzmán Santiago  
