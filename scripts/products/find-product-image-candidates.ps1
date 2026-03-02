param(
    [Parameter(Mandatory = $true)]
    [string]$InputCsv,

    [Parameter(Mandatory = $true)]
    [string]$OutputCsv,

    [Parameter(Mandatory = $true)]
    [string]$OutputMd,

    [int]$MaxPerProduct = 8
)

$ErrorActionPreference = 'Stop'

$imageExtensions = @('.jpg', '.jpeg', '.png', '.webp', '.tif', '.tiff', '.bmp')
$roots = @('Y:\\', 'Z:\\')

$familyGroups = @(
    @('1113839', '1113840', '1113841', '1113843'),
    @('1125220', '1125222', '1125224'),
    @('1125227', '1125228')
)

$stopWords = @(
    'for', 'with', 'and', 'the', 'size', 'set', 'system', 'not', 'in', 'salesforce',
    'safety', 'stock', 'no', 'fits', 'to', 'of', 'on', 'a', 'an', 'mm', 'elmasonic',
    'elma', 'hostal', 'tub'
)

function Normalize-Sku {
    param([string]$Sku)
    return (($Sku -replace '[^A-Za-z0-9]', '').ToLowerInvariant())
}

function Get-NameTokens {
    param([string]$Name)

    $tokens = $Name.ToLowerInvariant() -split '[^a-z0-9]+'
    return @(
        $tokens |
            Where-Object { $_ -and $_.Length -ge 3 -and ($stopWords -notcontains $_) } |
            Select-Object -Unique
    )
}

function Get-Siblings {
    param([string]$SkuNorm)

    foreach ($group in $familyGroups) {
        if ($group -contains $SkuNorm) {
            return @($group | Where-Object { $_ -ne $SkuNorm })
        }
    }

    return @()
}

function Add-Candidate {
    param(
        [hashtable]$Store,
        [string]$Path,
        [hashtable]$Candidate
    )

    if (-not $Store.ContainsKey($Path)) {
        $Store[$Path] = [pscustomobject]$Candidate
        return
    }

    if ($Candidate.match_score -gt $Store[$Path].match_score) {
        $Store[$Path] = [pscustomobject]$Candidate
    }
}

function Get-MatchStatus {
    param([string]$Reason)

    if ($Reason -in @('exact_sku_filename', 'exact_sku_path', 'sku_parts_filename')) {
        return 'exact'
    }

    if ($Reason -eq 'family_sku_match') {
        return 'family'
    }

    return 'token'
}

if (-not (Test-Path -LiteralPath $InputCsv)) {
    throw "Input CSV not found: $InputCsv"
}

$rows = Import-Csv -LiteralPath $InputCsv

$products = @()
foreach ($row in $rows) {
    $skuNorm = Normalize-Sku -Sku $row.sku
    $skuParts = @($row.sku -split '\\s+' | Where-Object { $_ -and $_.Length -ge 2 })

    $products += [pscustomobject]@{
        product_id   = $row.id
        sku          = $row.sku
        sku_norm     = $skuNorm
        sku_parts    = $skuParts
        name         = $row.name
        tokens       = Get-NameTokens -Name $row.name
        siblings     = Get-Siblings -SkuNorm $skuNorm
        candidates   = @{}
    }
}

Write-Host "Products loaded: $($products.Count)"

$filesScanned = 0
foreach ($root in $roots) {
    if (-not (Test-Path -LiteralPath $root)) {
        Write-Host "Skipping missing drive root: $root"
        continue
    }

    Write-Host "Scanning drive $root ..."

    Get-ChildItem -Path $root -Recurse -File -ErrorAction SilentlyContinue |
        ForEach-Object {
            $file = $_
            $filesScanned++

            if (($filesScanned % 5000) -eq 0) {
                Write-Host "  Scanned files: $filesScanned"
            }

            if ($imageExtensions -notcontains $file.Extension.ToLowerInvariant()) {
                return
            }

            $fullPath = $file.FullName
            $fullLower = $fullPath.ToLowerInvariant()
            $nameLower = $file.Name.ToLowerInvariant()

            foreach ($product in $products) {
                $score = 0
                $reason = ''
                $evidence = ''

                if ($nameLower -like "*$($product.sku_norm)*") {
                    $score = 100
                    $reason = 'exact_sku_filename'
                    $evidence = $product.sku_norm
                }
                elseif ($fullLower -like "*$($product.sku_norm)*") {
                    $score = 90
                    $reason = 'exact_sku_path'
                    $evidence = $product.sku_norm
                }
                else {
                    if ($product.sku_parts.Count -ge 2) {
                        $partHit = $true
                        foreach ($part in $product.sku_parts) {
                            if ($nameLower -notlike "*$($part.ToLowerInvariant())*") {
                                $partHit = $false
                                break
                            }
                        }

                        if ($partHit) {
                            $score = 85
                            $reason = 'sku_parts_filename'
                            $evidence = ($product.sku_parts -join ' + ')
                        }
                    }

                    $siblingHit = $null
                    foreach ($sibling in $product.siblings) {
                        if ($nameLower -like "*$sibling*" -or $fullLower -like "*$sibling*") {
                            $siblingHit = $sibling
                            break
                        }
                    }

                    if ($siblingHit -and $score -lt 72) {
                        $score = 72
                        $reason = 'family_sku_match'
                        $evidence = $siblingHit
                    }

                    $matchedTokens = @()
                    foreach ($token in $product.tokens) {
                        if ($nameLower -like "*$token*" -or $fullLower -like "*$token*") {
                            $matchedTokens += $token
                        }
                    }

                    if ($matchedTokens.Count -ge 2) {
                        $tokenScore = 40 + [Math]::Min(35, ($matchedTokens.Count * 8))
                        if ($tokenScore -gt $score) {
                            $score = $tokenScore
                            $reason = 'token_overlap'
                            $evidence = ($matchedTokens -join ',')
                        }
                    }
                }

                if ($score -gt 0) {
                    Add-Candidate -Store $product.candidates -Path $fullPath -Candidate @{
                        product_id            = $product.product_id
                        sku                   = $product.sku
                        name                  = $product.name
                        match_score           = $score
                        match_reason          = $reason
                        match_evidence        = $evidence
                        candidate_image_path  = $fullPath
                        candidate_file        = $file.Name
                        candidate_dir         = $file.DirectoryName
                        drive                 = $root.Substring(0, 1)
                    }
                }
            }
        }
}

Write-Host "Total image files scanned: $filesScanned"

$detailedRows = @()
$summaryRows = @()

foreach ($product in $products) {
    $sortedCandidates = @($product.candidates.Values | Sort-Object @{ Expression = 'match_score'; Descending = $true }, @{ Expression = 'candidate_file'; Descending = $false })

    if ($sortedCandidates.Count -eq 0) {
        $detailedRows += [pscustomobject]@{
            product_id           = $product.product_id
            sku                  = $product.sku
            name                 = $product.name
            candidate_rank       = ''
            match_status         = 'no_match'
            match_score          = ''
            match_reason         = ''
            match_evidence       = ''
            candidate_file       = ''
            candidate_image_path = ''
            drive                = ''
        }

        $summaryRows += [pscustomobject]@{
            product_id            = $product.product_id
            sku                   = $product.sku
            name                  = $product.name
            status                = 'no_match'
            best_score            = ''
            best_reason           = ''
            best_candidate_file   = ''
            best_candidate_path   = ''
        }

        continue
    }

    $top = @($sortedCandidates | Select-Object -First $MaxPerProduct)

    $rank = 0
    foreach ($candidate in $top) {
        $rank++

        $status = Get-MatchStatus -Reason $candidate.match_reason

        $detailedRows += [pscustomobject]@{
            product_id           = $candidate.product_id
            sku                  = $candidate.sku
            name                 = $candidate.name
            candidate_rank       = $rank
            match_status         = $status
            match_score          = $candidate.match_score
            match_reason         = $candidate.match_reason
            match_evidence       = $candidate.match_evidence
            candidate_file       = $candidate.candidate_file
            candidate_image_path = $candidate.candidate_image_path
            drive                = $candidate.drive
        }
    }

    $best = $top[0]
    $bestStatus = Get-MatchStatus -Reason $best.match_reason

    $summaryRows += [pscustomobject]@{
        product_id            = $best.product_id
        sku                   = $best.sku
        name                  = $best.name
        status                = $bestStatus
        best_score            = $best.match_score
        best_reason           = $best.match_reason
        best_candidate_file   = $best.candidate_file
        best_candidate_path   = $best.candidate_image_path
    }
}

$parentCsv = Split-Path -Parent $OutputCsv
$parentMd = Split-Path -Parent $OutputMd
if ($parentCsv) { New-Item -ItemType Directory -Force -Path $parentCsv | Out-Null }
if ($parentMd) { New-Item -ItemType Directory -Force -Path $parentMd | Out-Null }

$detailedRows |
    Sort-Object sku, @{ Expression = 'candidate_rank'; Descending = $false } |
    Export-Csv -LiteralPath $OutputCsv -NoTypeInformation -Encoding UTF8

$exactCount = @($summaryRows | Where-Object { $_.status -eq 'exact' }).Count
$familyCount = @($summaryRows | Where-Object { $_.status -eq 'family' }).Count
$tokenCount = @($summaryRows | Where-Object { $_.status -eq 'token' }).Count
$noMatchCount = @($summaryRows | Where-Object { $_.status -eq 'no_match' }).Count

$lines = @()
$lines += '# Products Missing Images - Drive Candidate Scan'
$lines += ''
$lines += "- Input rows: $($products.Count)"
$lines += "- Files scanned: $filesScanned"
$lines += "- Exact matches: $exactCount"
$lines += "- Family matches: $familyCount"
$lines += "- Token matches: $tokenCount"
$lines += "- No matches: $noMatchCount"
$lines += ''
$lines += '## Best Candidate Per Product'
$lines += ''
$lines += '| SKU | Product | Status | Score | Candidate file | Candidate path |'
$lines += '| --- | --- | --- | ---: | --- | --- |'

foreach ($row in ($summaryRows | Sort-Object sku)) {
    $safeName = ($row.name + '').Replace('|', '/')
    $safeFile = ($row.best_candidate_file + '').Replace('|', '/')
    $safePath = ($row.best_candidate_path + '').Replace('|', '/')
    $lines += "| $($row.sku) | $safeName | $($row.status) | $($row.best_score) | $safeFile | $safePath |"
}

$lines += ''
$lines += "CSV output: $OutputCsv"

Set-Content -LiteralPath $OutputMd -Value $lines -Encoding UTF8

Write-Host "Wrote CSV: $OutputCsv"
Write-Host "Wrote MD:  $OutputMd"
