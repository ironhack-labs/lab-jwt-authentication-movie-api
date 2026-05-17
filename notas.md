¿Por qué es importante que el mensaje de error del login sea genérico ("Credenciales incorrectas") en lugar de especificar si fue el email o la contraseña lo que falló?
Para evitar ataques de enumeración de usuarios. Si el error es específico, un atacante podría deducir qué correos electrónicos están registrados en el sistema y usarlos para lanzar ataques dirigidos.

¿Qué información NO deberías guardar nunca en el payload del JWT? (pista: piensa en qué información es visible para cualquiera que tenga el token)
Nunca debes guardar datos sensibles o confidenciales (como contraseñas, información bancaria o tokens de acceso a otras APIs). El payload de un JWT solo está codificado en Base64, no encriptado, por lo que cualquiera con el token puede leerlo.

¿Por qué usamos bcrypt.compare en lugar de hashear la contraseña y compararla con ===?
Porque bcrypt incorpora una "sal" (salt) aleatoria en cada proceso de hash, lo que significa que hashear la misma contraseña dos veces producirá resultados diferentes (haciendo inútil el ===). bcrypt.compare extrae esa sal para hacer la comprobación de forma segura y evita ataques de tiempo.