import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.9.5:0',
  releaseNotes: {
    en_US: `Updated phoenixd to 0.9.5.

**Security**

- Exporting payments now requires the full-access password
- Paying through LNURL now requires an explicit amount
- The API rejects password logins sent by web browsers
- Lightning addresses are validated, offers are checked against the chain before being paid, and LNURL requests are limited in size and duration

**Fixes**

- Settings whose value contains "=" are now read correctly
- Slow webhooks no longer hold up other payment events

[Full release notes](https://github.com/ACINQ/phoenixd/releases/tag/v0.9.5)`,
    es_ES: `phoenixd actualizado a 0.9.5.

**Seguridad**

- Exportar pagos ahora requiere la contraseña de acceso completo
- Pagar mediante LNURL ahora requiere un importe explícito
- La API rechaza los inicios de sesión con contraseña enviados por navegadores web
- Las direcciones lightning se validan, las ofertas se comprueban contra la cadena antes de pagarlas y las solicitudes LNURL tienen límites de tamaño y duración

**Correcciones**

- Los ajustes cuyo valor contiene "=" ahora se leen correctamente
- Los webhooks lentos ya no retrasan otros eventos de pago

[Notas completas de la versión](https://github.com/ACINQ/phoenixd/releases/tag/v0.9.5)`,
    de_DE: `phoenixd auf 0.9.5 aktualisiert.

**Sicherheit**

- Das Exportieren von Zahlungen erfordert jetzt das Passwort mit vollem Zugriff
- Zahlungen über LNURL erfordern jetzt einen ausdrücklichen Betrag
- Die API lehnt Passwort-Anmeldungen ab, die von Webbrowsern gesendet werden
- Lightning-Adressen werden geprüft, Angebote werden vor der Zahlung mit der Chain abgeglichen und LNURL-Anfragen sind in Größe und Dauer begrenzt

**Fehlerbehebungen**

- Einstellungen, deren Wert "=" enthält, werden jetzt korrekt gelesen
- Langsame Webhooks halten andere Zahlungsereignisse nicht mehr auf

[Vollständige Versionshinweise](https://github.com/ACINQ/phoenixd/releases/tag/v0.9.5)`,
    pl_PL: `Zaktualizowano phoenixd do 0.9.5.

**Bezpieczeństwo**

- Eksport płatności wymaga teraz hasła z pełnym dostępem
- Płatność przez LNURL wymaga teraz jawnie podanej kwoty
- API odrzuca logowanie hasłem wysyłane przez przeglądarki internetowe
- Adresy lightning są weryfikowane, oferty są sprawdzane względem łańcucha przed zapłatą, a żądania LNURL mają ograniczony rozmiar i czas trwania

**Poprawki**

- Ustawienia, których wartość zawiera "=", są teraz odczytywane poprawnie
- Wolne webhooki nie wstrzymują już innych zdarzeń płatności

[Pełne informacje o wydaniu](https://github.com/ACINQ/phoenixd/releases/tag/v0.9.5)`,
    fr_FR: `phoenixd mis à jour vers 0.9.5.

**Sécurité**

- L'export des paiements exige désormais le mot de passe à accès complet
- Payer via LNURL exige désormais un montant explicite
- L'API refuse les connexions par mot de passe envoyées par les navigateurs web
- Les adresses lightning sont validées, les offres sont vérifiées par rapport à la chaîne avant d'être payées et les requêtes LNURL sont limitées en taille et en durée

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
