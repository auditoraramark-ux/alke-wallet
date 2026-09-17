# Alke Wallet - Motor Backend Transaccional Financiero

Solución backend de simulación bancaria que implementa la lógica de negocio y las reglas de consistencia esenciales para una billetera digital o plataforma de servicios financieros modernos.

## Características Principales
* Manejo de la lógica transaccional para operaciones críticas de depósitos y retiros de fondos.
* Consulta de balances y balances de cuentas en tiempo real con validación estricta de saldos disponibles.
* Registro histórico automatizado de movimientos para asegurar la auditoría de las transacciones.
* Integridad de los datos garantizada mediante mapeo objeto-relacional y control estricto de excepciones del lado del servidor.

## Flujo Arquitectónico Transaccional
Garantía del ciclo ACID mediante inyección de servicios controlados en la capa de datos:

```mermaid
graph LR
    A[Petición de Transacción] --> B[WalletController]
    B --> C[WalletService]
    C -->|Verificación de Fondos y Validación| D{¿Saldo Disponible?}
    D -->|Sí| E[Aplicar Transacción y Descontar]
    D -->|No| F[Lanzar Excepción / Rollback]
    E --> G[TransactionRepository]
    G --> H[(Persistencia MySQL)]
```

## Estructura del Proyecto (Estructura de Directorios)
```text
src/
├── main/
│   ├── java/com/alkewallet/
│   │   ├── controllers/ # Controladores transaccionales (Depósitos/Retiros)
│   │   ├── services/    # Reglas de negocio y cálculo de balances
│   │   ├── repositories/# Persistencia relacional de cuentas y transacciones
│   │   └── models/      # Modelos ORM para balances e historial
│   └── resources/
│       └── application.properties # Parámetros del motor de persistencia
```

## Tecnologías Utilizadas
* Java 17
* Spring Boot
* Spring Data JPA
* Hibernate
* MySQL
* Control de versiones con arquitectura de ramas en Git
