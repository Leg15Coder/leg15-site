param(
  [string]$ServerHost = $env:DEPLOY_HOST,
  [string]$SshUser = $(if ($env:DEPLOY_USER) { $env:DEPLOY_USER } else { "root" }),
  [string]$KeyPath = $(if ($env:DEPLOY_SSH_KEY_PATH) { $env:DEPLOY_SSH_KEY_PATH } else { "$env:USERPROFILE\.ssh\id_ed25519" })
)

$ErrorActionPreference = "Stop"
if (-not $ServerHost) {
  throw "Укажите -ServerHost или переменную окружения DEPLOY_HOST."
}
$Root = Split-Path -Parent $PSScriptRoot

Set-Location $Root
npm run build

$tarPath = Join-Path $env:TEMP "leg15-site-dist.tar.gz"
if (Test-Path $tarPath) { Remove-Item $tarPath -Force }

tar -czf $tarPath -C (Join-Path $Root "dist") .
scp -i $KeyPath $tarPath "${SshUser}@${ServerHost}:/tmp/leg15-site-dist.tar.gz"
ssh -n -i $KeyPath "${SshUser}@${ServerHost}" "mkdir -p /var/www/html /var/www/html/notes && tar -xzf /tmp/leg15-site-dist.tar.gz -C /var/www/html && rm -f /tmp/leg15-site-dist.tar.gz"

Write-Host "Deployed dist/ to ${ServerHost}:/var/www/html"
