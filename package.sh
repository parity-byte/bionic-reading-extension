#!/bin/bash

# Exit on any error
set -e

echo "📦 Packaging Bionic Reading Extension..."

# Define the output file name
OUTPUT_FILE="bionic-reading-extension.zip"

# Remove the old zip if it exists
if [ -f "$OUTPUT_FILE" ]; then
    echo "🗑️  Removing old $OUTPUT_FILE..."
    rm "$OUTPUT_FILE"
fi

# Zip the necessary files, excluding git data, bash scripts, and other irrelevant files
echo "🗜️  Zipping files..."
zip -r "$OUTPUT_FILE" manifest.json background.js content.js content.css popup/ LICENSE README.md -x "*.DS_Store"

echo "✅ Done! Created $OUTPUT_FILE"
echo "You can now upload $OUTPUT_FILE to the GitHub Releases page."
