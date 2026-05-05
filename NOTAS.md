## NOTAS

### 1. ¿Por qué usar mensajes de error genéricos en el login?

- Dificulta los ataques de fuerza bruta al no confirmar parte del credencial

### 2. Información que NUNCA debe ir en el payload del JWT

- Cualquier persona que tenga el Token puede descodificarlo y leerlo

### 3. ¿Por qué `bcrypt.compare` en lugar de `===`?

- De esta manera si generamos con la misma contraseña siempre generara un hash, extrae el salt del hash para poder comparar