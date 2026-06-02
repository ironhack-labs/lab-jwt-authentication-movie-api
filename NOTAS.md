# Reflexión - Autenticación JWT

1. **¿Por qué es importante que el mensaje de error del login sea genérico ("Credenciales incorrectas") en lugar de especificar si fue el email o la contraseña lo que falló?**
Para prevenir la "enumeración de usuarios" (User Enumeration). Si un atacante intenta iniciar sesión y recibe un mensaje que dice "Contraseña incorrecta", automáticamente sabrá que el email que ingresó SÍ existe en la base de datos, lo que le permite enfocar ataques de fuerza bruta. Con un mensaje genérico, no revelamos qué parte de las credenciales falló.

2. **¿Qué información NO deberías guardar nunca en el payload del JWT?**
Nunca se deben guardar datos sensibles o confidenciales, como contraseñas, números de tarjeta de crédito, tokens de acceso a otras APIs o información personal privada. Esto se debe a que el payload del JWT solo está codificado (en Base64Url), no encriptado. Cualquiera que tenga acceso al token puede leer fácilmente lo que hay dentro de su payload.

3. **¿Por qué usamos `bcrypt.compare` en lugar de hashear la contraseña y compararla con `===`?**
La librería `bcrypt` genera un componente aleatorio llamado "salt" único cada vez que se genera un hash. Esto significa que si aplicamos la función de hash a la misma contraseña dos veces, obtendremos dos resultados diferentes. Si usaramos un simple `===`, nunca coincidirían.
La función `bcrypt.compare` extrae automáticamente el "salt" que se guardó dentro del hash en la base de datos, lo aplica a la contraseña en texto plano que intenta ingresar el usuario en el login y vuelve a generar el hash. Si coinciden, significa que la contraseña es correcta. Además, esto previene ataques conocidos como *timing attacks* (ataques de tiempo).
