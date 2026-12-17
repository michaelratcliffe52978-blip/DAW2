# Borrar pantalla y variable de error
Clear-Host
$Error.Clear()

# 1. Solicitar el umbral por teclado (Read-Host siempre devuelve texto)
$entrada = Read-Host "Introduce el umbral mínimo de espacio libre en GB"

# 2. Convertir a [double] y validar (número válido y positivo)
try {
    # Se admite coma decimal (42,5) sustituyéndola por punto,
    # porque PowerShell convierte usando cultura invariante
    $umbralMinimo = [double]($entrada -replace ',', '.')

    if ([double]::IsNaN($umbralMinimo) -or [double]::IsInfinity($umbralMinimo) -or $umbralMinimo -le 0) {
        throw "El umbral debe ser un número positivo."
    }
}
catch {
    Write-Host "Error: '$entrada' no es un valor válido. Introduce un número mayor que 0." -ForegroundColor Red
    exit
}

# 3. Obtener el espacio libre de C: en GB (2 decimales)
$volumen = Get-Volume -DriveLetter C
$espacioLibre = [math]::Round($volumen.SizeRemaining / 1GB, 2)

Write-Host "Espacio disponible en C: $espacioLibre GB"
Write-Host "Umbral mínimo indicado: $umbralMinimo GB"

# 4. Comparar con el umbral introducido
if ($espacioLibre -lt $umbralMinimo) {
    Write-Warning "El espacio libre es menor que el mínimo ($umbralMinimo GB)"
}
else {
    Write-Host "El espacio libre es suficiente" -ForegroundColor Green
}