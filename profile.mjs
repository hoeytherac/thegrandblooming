name: Build Foundry Release

on:
  workflow_dispatch:
    inputs:
      version:
        description: "Version number without the v"
        required: true
        default: "0.2.6"

permissions:
  contents: write

jobs:
  build-release:
    runs-on: ubuntu-latest

    steps:
      - name: Check out repository
        uses: actions/checkout@v5

      - name: Build and validate Foundry module
        env:
          VERSION: ${{ inputs.version }}
        run: |
          set -euo pipefail
          rm -rf dist
          mkdir -p dist/package

          cp module.json dist/package/
          cp -r scripts dist/package/
          cp -r styles dist/package/
          cp -r lang dist/package/
          cp README.md dist/package/ || true
          cp CHANGELOG.md dist/package/ || true

          python3 - <<'PY'
          import json
          import os
          from pathlib import Path

          version = os.environ["VERSION"]
          repository = "hoeytherac/thegrandblooming"
          package_name = f"character-profile-v{version}.zip"
          package_root = Path("dist/package")
          package_manifest = package_root / "module.json"

          data = json.loads(package_manifest.read_text(encoding="utf-8"))
          data["version"] = version
          data["url"] = f"https://github.com/{repository}"
          data["manifest"] = f"https://github.com/{repository}/releases/latest/download/module.json"
          data["download"] = f"https://github.com/{repository}/releases/download/v{version}/{package_name}"

          required = []
          required.extend(data.get("esmodules", []))
          required.extend(data.get("scripts", []))
          required.extend(data.get("styles", []))
          required.extend(entry["path"] for entry in data.get("languages", []) if entry.get("path"))

          missing = [path for path in required if not (package_root / path).is_file()]
          if missing:
              raise SystemExit("Manifest references missing package files: " + ", ".join(missing))

          manifest_text = json.dumps(data, indent=2) + "\n"
          package_manifest.write_text(manifest_text, encoding="utf-8")
          Path("dist/module.json").write_text(manifest_text, encoding="utf-8")
          PY

          echo "Files being packaged:"
          find dist/package -type f -print | sort

          cd dist/package
          zip -r "../character-profile-v${VERSION}.zip" .
          cd ../..

          unzip -l "dist/character-profile-v${VERSION}.zip"

      - name: Publish GitHub release
        env:
          GH_TOKEN: ${{ github.token }}
          VERSION: ${{ inputs.version }}
        run: |
          gh release create "v${VERSION}" \
            "dist/module.json" \
            "dist/character-profile-v${VERSION}.zip" \
            --title "Character Profile v${VERSION}" \
            --notes "Foundry VTT Character Profile release v${VERSION}"
