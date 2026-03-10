param(
  [string]$EnvironmentName = "dev"
)

Write-Host "Preparando .env para entorno: $EnvironmentName"

if (-not (Test-Path "../../.env")) {
  Copy-Item "../../.env.example" "../../.env"
  Write-Host ".env creado desde .env.example"
} else {
  Write-Host ".env ya existe, no se sobreescribe"
}
