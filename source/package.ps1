param([string]$Name="North-Pole-1.0-Java-26.4.1.zip")
$ErrorActionPreference="Stop"
$project = Split-Path $PSScriptRoot
$folder = Join-Path $project 'pack'
$zip = Join-Path $project $Name
if ([System.IO.Path]::GetFileName($Name) -ne $Name -or -not $Name.EndsWith('.zip')) { throw "Use a zip filename" }
# Check before opening the output ZIP so a failed check preserves the last build.
$license = Get-Item -LiteralPath (Join-Path $project 'LICENSE.txt')
$packLicense = Join-Path $folder 'LICENSE.txt'
if ($license.Length -eq 0 -or !(Test-Path -LiteralPath $packLicense -PathType Leaf) -or
    (Get-FileHash -LiteralPath $packLicense).Hash -ne (Get-FileHash -LiteralPath $license.FullName).Hash) {
  throw "Missing or outdated pack/LICENSE.txt. Rebuild with node ./source/build.cjs."
}
Add-Type -AssemblyName System.IO.Compression
$stream = [System.IO.File]::Open($zip,[System.IO.FileMode]::Create)
$archive = [System.IO.Compression.ZipArchive]::new($stream,[System.IO.Compression.ZipArchiveMode]::Create)
try {
 $files = Get-ChildItem -LiteralPath $folder -File -Recurse | Sort-Object FullName
 foreach ($file in $files) {
  $entryName=$file.FullName.Substring($folder.Length+1).Replace('\','/')
  $entry=$archive.CreateEntry($entryName,[System.IO.Compression.CompressionLevel]::Optimal)
  $entry.LastWriteTime=[DateTimeOffset]::new(2026,12,22,12,0,0,[TimeSpan]::Zero)
  $write=$entry.Open()
  try { $raw=[System.IO.File]::ReadAllBytes($file.FullName); $write.Write($raw,0,$raw.Length) } finally {$write.Dispose()}
 }
}finally{$archive.Dispose();$stream.Dispose()}
$check=[System.IO.Compression.ZipFile]::OpenRead($zip)
try{
 if($null -eq $check.GetEntry('LICENSE.txt') -or $null -eq $check.GetEntry('pack.mcmeta') -or $null -eq $check.GetEntry('data/northpole/worldgen/structure/north_pole.json') -or $check.Entries.Count -ne $files.Count){throw "Bad zip layout"}
 foreach($entry in $check.Entries){
  $read=$entry.Open()
  try{
   $disk=Join-Path $folder $entry.FullName
   if((Get-FileHash -InputStream $read).Hash -ne (Get-FileHash -LiteralPath $disk).Hash){throw "Archive mismatch $disk"}
  } finally {$read.Dispose()}
 }
 Write-Output "Verified $($check.Entries.Count) files in $zip"
}finally{$check.Dispose()}
Get-FileHash -LiteralPath $zip | Format-List Hash
