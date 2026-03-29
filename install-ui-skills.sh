#!/usr/bin/env bash
# Run from Git Bash, or from PowerShell: & "C:\Program Files\Git\bin\bash.exe" "E:/_StoryTool/install-ui-skills.sh"
set -euo pipefail
cd "$(dirname "$0")"

SKILLS=(
  baseline-ui
  fixing-accessibility
  fixing-metadata
  fixing-motion-performance
  12-principles-of-animation
  canvas-design
  design-lab
  frontend-design
  interaction-design
  interface-design
  swiftui-ui-patterns
  ui-ux-pro-max
  wcag-audit-patterns
  web-design-guidelines
)

for s in "${SKILLS[@]}"; do
  echo "========== ui-skills add $s =========="
  npx --yes ui-skills add "$s" --yes || echo "FAILED: $s (continuing)"
done

echo "========== done =========="
