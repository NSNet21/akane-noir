#!/usr/bin/env bash

set -euo pipefail

theme_name="Akane Noir"
accent="#ff304d"

if [[ -n "$theme_name" ]]; then
  printf '%s uses %s for focus states.\n' "$theme_name" "$accent"
fi
