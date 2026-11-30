<?php
/** Ventajas de una cuenta que decide el servidor (el juego solo las lee): por ahora, todos los modos abiertos. */
function bt_user_perks(string $username): array {
  return ['todosLosModos' => in_array(strtolower($username), BT_ALL_MODES_USERS, true)];
}
