param(
    [Parameter(Mandatory=$true)]
    [string]$Url
)

try {
    # 发送请求获取页面内容
    $response = Invoke-WebRequest -Uri $Url -UseBasicParsing -TimeoutSec 30
    
    # 使用正则表达式匹配图片URL
    $pattern = 'https://s\.alicdn\.com/@sc04/kf/[^"]*\.(jpg|png)'
    $matches = [regex]::Matches($response.Content, $pattern)
    
    # 去重并获取前6个图片URL
    $uniqueImages = $matches.Value | Select-Object -Unique | Select-Object -First 6
    
    # 打印图片URL
    $uniqueImages
    
} catch {
    Write-Host "Error: $($_.Exception.Message)"
    exit 1
}