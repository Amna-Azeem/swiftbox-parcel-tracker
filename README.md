
# SwiftBox Parcel Tracker

## Project Overview
SwiftBox Parcel Tracker is a simple command-line application built with Node.js. It allows users to check parcel delivery information using a Parcel ID.

## Features
- Search parcels by Parcel ID.
- Display customer name, delivery status, and location.
- Case-insensitive Parcel ID search.
- Show a message when a parcel is not found.

## Technologies Used
- Node.js
- JavaScript
- Linux
- Git and GitHub

## Project Structure
```text
swiftbox-parcel-tracker/
├── data/
│   └── parcels.csv
├── tracker.js
├── README.md
└── .gitignore
```

## Requirements
- Node.js installed on your system.

## How to Run

1. Clone or download this repository.
2. Open the project directory in your terminal.
3. Run the application:

```bash
node tracker.js SB1002
```

## Sample Output

```text
SwiftBox Parcel Tracker
-----------------------
Parcel ID: SB1002
Customer: Sara Ahmed
Status: Delivered
Location: Karachi
```

## Sample Data
The application uses fictional parcel records stored in `data/parcels.csv`.

## Task 2: Bash Event Log Summarizer

A Bash script that reads parcel event logs and generates a summary.

### Features
- Counts the total number of parcel events.
- Counts events by delivery status.
- Displays the last five parcel events.
- Checks whether the provided log file exists.

### How to Run

Run the script from the project root:

```bash
./summarize.sh data/events.log

