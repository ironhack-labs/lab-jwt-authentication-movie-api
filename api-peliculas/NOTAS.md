## 1. ¿Por qué es importante que el mensaje de error del login sea genérico?
Evitamos dar pistas al usuario, es decir, si le decimos que no existe su  mail o contraseña, estamos confirmando que ni uno u otro existe.
Con un mensaje genérico, evitamos dicho problema, haciendo más difícil que alguien use el login para recopilar dicha información

## 2. ¿Qué información NO deberías guardar nunca en el payload del JWT?
No deberíamos guardar passwords, hashes, tokens, núm cuenta corriente o cualquier otra información sensible y susceptible de averiguar y utilizar esa información para hackear la cuenta del usuario, por eso solo sería necesaria una información mínima, como el id y mail.

## 3. ¿Por qué usamos bcrypt.compare en lugar de hashear la contraseña y compararla con ===?
Con bcrypt.compare se genera un hash diferente cada vez. Triple igual (===) es una condición muy restrictiva, es una condición `sine qua non`.