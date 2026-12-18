Add-Type -AssemblyName System.IO.Compression.FileSystem
foreach ($f in @('Pressenter List .docx','Nzhelele fm profile .docx')) {
  Write-Output ('===== ' + $f + ' =====')
  $zip = [System.IO.Compression.ZipFile]::OpenRead((Resolve-Path $f))
  $entry = $zip.Entries | Where-Object { $_.FullName -eq 'word/document.xml' }
  $reader = New-Object System.IO.StreamReader($entry.Open())
  $xml = $reader.ReadToEnd()
  $reader.Close()
  $zip.Dispose()
  $xml = $xml -replace '<w:p [^>]*>', "`n" -replace '<w:p>', "`n" -replace '<[^>]+>', ''
  $xml = $xml -replace '&amp;', '&' -replace '&lt;', '<' -replace '&gt;', '>' -replace '&apos;', "'" -replace '&quot;', '"'
  Write-Output $xml
}
