Set-Location 'C:\Users\mubar\Downloads\wolkitejema'
& 'C:\Program Files\Docker\Docker\resources\bin\docker-compose.exe' down --remove-orphans
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
& 'C:\Program Files\Docker\Docker\resources\bin\docker-compose.exe' up -d mysql
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
& 'C:\Program Files\Docker\Docker\resources\bin\docker.exe' ps --filter 'name=wolkitejema-mysql'
