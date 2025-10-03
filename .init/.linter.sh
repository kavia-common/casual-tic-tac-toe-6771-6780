#!/bin/bash
cd /tmp/kavia/workspace/code-generation/casual-tic-tac-toe-6771-6780/tic_tac_toe_frontend
npm run build
EXIT_CODE=$?
if [ $EXIT_CODE -ne 0 ]; then
   exit 1
fi

