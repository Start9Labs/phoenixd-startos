import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.9.5:0',
  releaseNotes: {
    en_US: `Updated phoenixd to 0.9.5.

**Client changes**

- Browsers can no longer authenticate directly. Use a server-side client or webhooks to receive payment events
- WebSocket clients must use HTTP Basic authentication instead of authenticating through a WebSocket subprotocol
- LNURL payments require an amount or an explicit request to send the full spendable balance (\`sendAll=true\` in the API)

**Security**

- Exporting payments now requires the full-access password
- Lightning addresses are validated, offers must match the wallet's Bitcoin network, and LNURL requests are limited in size and duration

**Fixes**

- Settings whose value contains "=" are now read correctly
- Slow webhooks no longer hold up other payment events

[Full release notes](https://github.com/ACINQ/phoenixd/releases/tag/v0.9.5)`,
    es_ES: `phoenixd actualizado a 0.9.5.

**Cambios para los clientes**

- Los navegadores ya no pueden autenticarse directamente. Los eventos de pago se pueden recibir mediante un cliente del lado del servidor o webhooks
- Los clientes WebSocket deben usar la autenticación básica HTTP en lugar de autenticarse mediante un subprotocolo WebSocket
- Los pagos mediante LNURL requieren indicar un importe o solicitar explícitamente el envío de todo el saldo disponible (\`sendAll=true\` en la API)

**Seguridad**

- Exportar pagos ahora requiere la contraseña de acceso completo
- Se validan las direcciones Lightning, las ofertas deben corresponder a la red Bitcoin de la cartera y las solicitudes LNURL tienen límites de tamaño y duración

**Correcciones**

- Los ajustes cuyo valor contiene "=" ahora se leen correctamente
- Los webhooks lentos ya no retrasan otros eventos de pago

[Notas completas de la versión](https://github.com/ACINQ/phoenixd/releases/tag/v0.9.5)`,
    de_DE: `phoenixd auf 0.9.5 aktualisiert.

**Änderungen für Clients**

- Browser können sich nicht mehr direkt anmelden. Zahlungsereignisse lassen sich über einen serverseitigen Client oder per Webhook empfangen
- WebSocket-Clients müssen HTTP-Basisauthentifizierung anstelle der Anmeldung über ein WebSocket-Subprotokoll verwenden
- Für LNURL-Zahlungen muss ein Betrag angegeben oder ausdrücklich das gesamte verfügbare Guthaben gesendet werden (\`sendAll=true\` in der API)

**Sicherheit**

- Das Exportieren von Zahlungen erfordert jetzt das Passwort mit vollem Zugriff
- Lightning-Adressen werden geprüft, Angebote müssen zum Bitcoin-Netzwerk der Wallet passen und LNURL-Anfragen sind in Größe und Dauer begrenzt

**Fehlerbehebungen**

- Einstellungen, deren Wert "=" enthält, werden jetzt korrekt gelesen
- Langsame Webhooks halten andere Zahlungsereignisse nicht mehr auf

[Vollständige Versionshinweise](https://github.com/ACINQ/phoenixd/releases/tag/v0.9.5)`,
    pl_PL: `Zaktualizowano phoenixd do 0.9.5.

**Zmiany dla klientów**

- Uwierzytelnianie bezpośrednio z przeglądarki nie jest już obsługiwane. Zdarzenia płatności można odbierać przez klienta po stronie serwera lub webhooki
- Klienci WebSocket muszą używać podstawowego uwierzytelniania HTTP zamiast uwierzytelniania przez podprotokół WebSocket
- Płatności przez LNURL wymagają podania kwoty albo wyraźnej dyspozycji wysłania całego dostępnego salda (\`sendAll=true\` w API)

**Bezpieczeństwo**

- Eksport płatności wymaga teraz hasła z pełnym dostępem
- Adresy Lightning są weryfikowane, oferty muszą odpowiadać sieci Bitcoin portfela, a żądania LNURL mają ograniczony rozmiar i czas trwania

**Poprawki**

- Ustawienia, których wartość zawiera "=", są teraz odczytywane poprawnie
- Wolne webhooki nie wstrzymują już innych zdarzeń płatności

[Pełne informacje o wydaniu](https://github.com/ACINQ/phoenixd/releases/tag/v0.9.5)`,
    fr_FR: `phoenixd mis à jour vers 0.9.5.

**Changements pour les clients**

- Les navigateurs ne peuvent plus s'authentifier directement. Utilisez un client côté serveur ou des webhooks pour recevoir les événements de paiement
- Les clients WebSocket doivent utiliser l'authentification HTTP Basic plutôt que de s'authentifier via un sous-protocole WebSocket
- Pour payer via LNURL, indiquez un montant ou demandez explicitement d'envoyer la totalité du solde disponible (\`sendAll=true\` dans l'API)

**Sécurité**

- L'export des paiements exige désormais le mot de passe à accès complet
- Les adresses Lightning sont validées, les offres doivent correspondre au réseau Bitcoin du portefeuille et les requêtes LNURL sont limitées en taille et en durée

**Corrections**

- Les paramètres dont la valeur contient « = » sont désormais lus correctement
- Les webhooks lents ne retardent plus les autres événements de paiement

[Notes de version complètes](https://github.com/ACINQ/phoenixd/releases/tag/v0.9.5)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
