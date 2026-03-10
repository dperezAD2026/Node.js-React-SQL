param(
  [Parameter(Mandatory = $true)] [string]$ResourceGroup,
  [Parameter(Mandatory = $true)] [string]$WebAppName,
  [Parameter(Mandatory = $true)] [string]$StaticWebAppName,
  [Parameter(Mandatory = $true)] [string]$Location = "eastus"
)

Write-Host "Validando Azure CLI..."
az account show | Out-Null
if ($LASTEXITCODE -ne 0) {
  throw "Debes ejecutar 'az login' antes de desplegar"
}

Write-Host "Creando Resource Group si no existe..."
az group create --name $ResourceGroup --location $Location | Out-Null

Write-Host "Despliegue backend (App Service)"
az webapp up --name $WebAppName --resource-group $ResourceGroup --runtime "NODE:20-lts" --location $Location

Write-Host "Despliegue frontend (Static Web Apps)"
az staticwebapp create --name $StaticWebAppName --resource-group $ResourceGroup --location $Location --source "." --app-location "apps/web" --output-location "dist" --login-with-github

Write-Host "Deploy inicial completado"
