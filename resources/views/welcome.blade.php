@php
    $launcherHtml = public_path('index.html');
@endphp
@if (file_exists($launcherHtml))
{!! file_get_contents($launcherHtml) !!}
@else
<!DOCTYPE html>
<html lang="tet">
<head><meta charset="utf-8"><title>PORTÁL APLIKASAUN DIJITÁL MINISTÉRIU</title></head>
<body><p>Build portal la hetan iha public/index.html. Favór halao npm.cmd run build iha app-launcher/.</p></body>
</html>
@endif
