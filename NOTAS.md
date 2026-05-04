# Notas de reflexión — Lab JWT Authentication

## 1. ¿Por qué el mensaje de error del login debe ser genérico?

El mensaje "Credenciales incorrectas" es genérico a propósito. Si dijéramos "email no encontrado" o "contraseña incorrecta" por separado, un atacante podría usar esa información para:
- Confirmar qué emails están registrados en el sistema (enumeración de usuarios).
- Concentrar los intentos de fuerza bruta solo en cuentas que sabe que existen.

Con un mensaje genérico, el atacante no sabe si falló el email o la contraseña, lo que dificulta ambos ataques.

## 2. ¿Qué información NO deberías guardar en el payload del JWT?

El payload de un JWT **no está cifrado**, solo está codificado en Base64. Cualquier persona que tenga el token puede decodificarlo y leer su contenido sin necesidad de conocer el secreto.

Por tanto, nunca deberías incluir:
- La contraseña (ni el hash).
- Datos de tarjetas de crédito o información bancaria.
- Números de documento o datos de identidad sensibles.
- Tokens de acceso a otros servicios.
- Información médica o privada del usuario.

En el payload solo debe ir lo mínimo necesario para identificar al usuario y su rol (`id`, `email`, `rol`).

## 3. ¿Por qué usamos `bcrypt.compare` en lugar de hashear y comparar con `===`?

bcrypt incorpora un **salt** aleatorio en cada hash. Esto significa que la misma contraseña genera un hash diferente cada vez que se hashea. Por tanto, no se puede comparar simplemente con `===`:

```js
// Esto NUNCA funcionaría con bcrypt:
bcrypt.hash('miPassword', 10) !== bcrypt.hash('miPassword', 10) // true — son distintos

// La forma correcta:
bcrypt.compare('miPassword', hashGuardadoEnBD) // compara internamente usando el salt embebido
```

`bcrypt.compare` extrae el salt del hash almacenado, re-hashea la contraseña con ese mismo salt y compara el resultado. Así la comparación es segura y correcta.
