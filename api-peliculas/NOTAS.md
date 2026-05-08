# NOTAS — Lab Autenticación JWT

## Pregunta 1: ¿Por qué el mensaje de error del login debe ser genérico?

El mensaje "Credenciales incorrectas" es intencionadamente vago porque **no queremos
revelar al atacante qué parte de las credenciales ha fallado**.

Si el servidor respondiera con mensajes distintos como:

- `"El email no existe"` → el atacante confirma que ese email **no está registrado**
- `"Contraseña incorrecta"` → el atacante confirma que ese email **sí existe**

Esto facilita dos tipos de ataque:

- **Enumeración de usuarios**: el atacante puede probar emails masivamente y descubrir
  qué cuentas existen en el sistema, información valiosa para ataques posteriores.
- **Ataques de fuerza bruta dirigidos**: una vez confirmado un email válido, puede
  centrar todos sus intentos en adivinar únicamente la contraseña.

Con un mensaje genérico, el atacante no obtiene ninguna información útil y el coste
de cada intento es el mismo, independientemente del resultado.

---

## Pregunta 2: ¿Qué información NO deberías guardar nunca en el payload del JWT?

El payload de un JWT está **codificado en Base64, no cifrado**. Cualquier persona que
tenga el token puede decodificarlo y leer su contenido sin necesidad de conocer el
secreto. El secreto solo garantiza la _firma_ (integridad), no la _confidencialidad_.

Por lo tanto, **nunca** deberías incluir en el payload:

| Dato sensible                | Motivo                                                      |
| ---------------------------- | ----------------------------------------------------------- |
| `password` o `password_hash` | Exposición directa de la credencial                         |
| Número de tarjeta de crédito | Dato financiero sensible, regulado por PCI-DSS              |
| DNI / datos de identidad     | Datos personales sensibles (RGPD)                           |
| Tokens de terceros (OAuth)   | Podrían usarse para suplantar al usuario en otros servicios |
| Información médica/privada   | Datos especialmente protegidos legalmente                   |

El payload del JWT debe contener **solo lo mínimo necesario** para identificar al
usuario y sus permisos: `id`, `email` y `rol` son suficientes, como vemos en este lab.

---

## Pregunta 3: ¿Por qué usamos `bcrypt.compare` en lugar de hashear y comparar con `===`?

Porque bcrypt incorpora un **salt aleatorio** en cada hash generado.

Cuando hacemos `bcrypt.hash("miPassword", 10)`, el resultado incluye el salt dentro
de la propia cadena. Si hasheamos la misma contraseña dos veces, obtenemos hashes
distintos:
