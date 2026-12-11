#!/bin/bash

LOG_FILE="$1"
if [ ! -f "$LOG_FILE" ]; then
echo "Error: Log file not found!"
exit 1
fi

TOTAL_EVENTS=$(wc -l <  "$LOG_FILE")
echo "Total Events: $TOTAL_EVENTS" 

echo ""
echo "Events per status"
ALL_EVENTS=$(awk '{print $3 , $4 , $5}'  "$LOG_FILE" | sort | uniq -c)
echo "$ALL_EVENTS"

echo ""
echo "Last 5 events:"
LAST_5=$(tail -n 5 "$LOG_FILE")
echo "$LAST_5"
