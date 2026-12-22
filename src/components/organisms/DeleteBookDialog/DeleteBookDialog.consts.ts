export const backupCommand =
  'docker compose run --rm --entrypoint pg_dump db-backup -Fc -f /backups/przed-usunieciem.dump'
