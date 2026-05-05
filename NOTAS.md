1. ¿Por qué el mensaje de error del login es genérico?
Si saliera  "email incorrecto" o "contraseña incorrecta" por separado, un atacante sabría si un email existe en nuestra base de datos o no. Con un mensaje genérico "Credenciales incorrectas" no le damos esa información.

2. ¿Qué NO guardar en el payload del JWT?
Inofmración muy sensible ya que no está encriptado.

3. ¿Por qué usamos bcrypt.compare en lugar de hashear y comparar con ===?
Porque bcrypt añade un "salt" aleatorio cada vez que hashea una contraseña, lo que significa que el mismo texto produce hashes diferentes cada vez. Por eso no podemos simplemente hashear y comparar con ===, necesitamos bcrypt.compare que sabe cómo comparar correctamente teniendo en cuenta ese salt.