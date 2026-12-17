# Borrar pantalla y variable de error
Clear-Host
$Error.Clear()


$volumen = Get-Volume -DriveLetter C
$umbralMinimo = 15


$espacioLibre = [math]::Round($volumen.SizeRemaining / 1GB, 2)


Write-Host "Espacio disponible en C: $espacioLibre GB"


if ($espacioLibre -lt $umbralMinimo) {
    Write-Warning "El espacio libre es menor que el mínimo ($umbralMinimo GB)"
}
else {
    Write-Host "El espacio libre es suficiente" -ForegroundColor Green
}