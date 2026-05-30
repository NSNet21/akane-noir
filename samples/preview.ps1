$Theme = @{
  Name = "Akane Noir"
  Publisher = "nsnet"
  Accent = "#ff304d"
}

function Show-ThemeAccent {
  param(
    [string] $Name,
    [string] $Accent
  )

  Write-Output "$Name uses $Accent for focused states."
}

Show-ThemeAccent -Name $Theme.Name -Accent $Theme.Accent
