1. ¿Por qué el login devuelve un error genérico?

El login devuelve un error genérico como “Credenciales incorrectas” para no dar pistas sobre qué parte ha fallado.

Por ejemplo, si la API dijera “este email no existe”, alguien podría probar muchos correos y saber cuáles están registrados. Y si dijera “contraseña incorrecta”, ya estaría confirmando que ese email sí existe.

Por eso es mejor devolver el mismo mensaje tanto si falla el email como si falla la contraseña. Así el usuario legítimo entiende que algo está mal, pero no se da información extra a quien esté intentando acceder sin permiso.

2. ¿Qué información no debería guardarse nunca en el payload del JWT?

En el payload del JWT no se debería guardar información sensible.

Por ejemplo, no tendría sentido meter la contraseña, el hash de la contraseña, datos bancarios, documentos personales o cualquier dato privado.

Aunque el JWT vaya firmado, su contenido se puede decodificar. La firma sirve para comprobar que el token no ha sido manipulado, pero no hace que los datos sean secretos.

En este lab se guarda solo lo necesario:

id: usuario.id
email: usuario.email
rol: usuario.rol

El id sirve para identificar al usuario, el email para saber qué cuenta está usando el token y el rol para comprobar permisos, por ejemplo si puede borrar o actualizar películas.

3. ¿Por qué usamos bcrypt.compare en lugar de hashear la contraseña y compararla con ===?

Usamos bcrypt.compare porque bcrypt no genera siempre el mismo hash aunque la contraseña sea la misma.

Esto pasa porque bcrypt usa un salt, que añade una parte aleatoria al proceso de hasheo. Gracias a eso, dos usuarios con la misma contraseña pueden tener hashes distintos en la base de datos.

Por eso no tendría sentido hashear otra vez la contraseña introducida y compararla directamente con ===, porque normalmente no coincidiría con el hash guardado.

Lo correcto es usar bcrypt.compare(password, usuario.password_hash).

Así bcrypt compara la contraseña introducida con el hash guardado de la forma correcta, sin tener que guardar ni recuperar la contraseña original.

4. Resumen de lo que se hizo en el lab

En este lab se añadió autenticación a la API de películas que ya venía del lab anterior con PostgreSQL.

Primero se creó una tabla usuarios para guardar los datos de cada usuario, incluyendo el email, el rol y el hash de la contraseña.

Después se añadió un controlador de autenticación con dos partes principales: registro, para crear usuarios nuevos, y login, para comprobar credenciales y devolver un token JWT.

También se creó un middleware llamado verificarToken, que revisa si la petición trae un token válido en el header Authorization.

Además, se creó otro middleware llamado verificarRol, que comprueba si el usuario tiene permisos suficientes. En este caso se usa para que solo los usuarios con rol admin puedan actualizar o eliminar películas.

Las rutas de lectura siguen siendo públicas, pero las rutas que modifican datos quedan protegidas.

5. Diferencia entre autenticación y autorización

La autenticación sirve para comprobar quién es el usuario. En este lab se hace con el token JWT.

La autorización sirve para comprobar qué puede hacer ese usuario. En este lab se hace mirando el rol.

Por ejemplo, un usuario normal puede estar autenticado, pero no por eso debería poder borrar películas. Para eso hace falta además tener rol admin.