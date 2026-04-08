#!/bin/bash
# Order 66 cleanup script
echo "Executing Order 66 on expired ingredients..."
find ./fridge -name "*expired*" -exec rm -rf {} \;
echo "The mission is complete. The fridge is purged."
