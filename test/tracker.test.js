
const { test } = require('node:test');
const assert = require('node:assert');
const { execFileSync, spawnSync } = require('node:child_process');
const path = require('node:path');

const tracker = path.join(__dirname, '..', 'tracker.js');

// Test all 12 parcel records
const parcels = [
    { id: 'SB1001', customer: 'Ali Khan', location: 'Hyderabad' },
    { id: 'SB1002', customer: 'Sara Ahmed', location: 'Karachi' },
    { id: 'SB1003', customer: 'Ahmed Raza', location: 'Lahore' },
    { id: 'SB1004', customer: 'Ayesha Noor', location: 'Islamabad' },
    { id: 'SB1005', customer: 'Hassan Ali', location: 'Multan' },
    { id: 'SB1006', customer: 'Fatima Shah', location: 'Hyderabad' },
    { id: 'SB1007', customer: 'Usman Malik', location: 'Sukkur' },
    { id: 'SB1008', customer: 'Zainab Ahmed', location: 'Karachi' },
    { id: 'SB1009', customer: 'Omar Khan', location: 'Lahore' },
    { id: 'SB1010', customer: 'Mahnoor Ali', location: 'Islamabad' },
    { id: 'SB1011', customer: 'Hamza Sheikh', location: 'Hyderabad' },
    { id: 'SB1012', customer: 'Maryam Raza', location: 'Multan' }
];

test('finds all 12 parcels correctly', () => {
    for (const parcel of parcels) {
        const output = execFileSync('node', [tracker, parcel.id], {
            encoding: 'utf8'
        });

        assert.match(output, new RegExp(parcel.customer));
        assert.match(output, new RegExp(parcel.location));
    }
});

test('finds a parcel regardless of ID letter case', () => {
    const output = execFileSync('node', [tracker, 'sb1001'], {
        encoding: 'utf8'
    });

    assert.match(output, /Ali Khan/);
});

test('handles an unknown parcel ID', () => {
    const output = execFileSync('node', [tracker, 'SB9999'], {
        encoding: 'utf8'
    });

    assert.match(output, /not found/i);
});

test('shows an error when parcel ID is missing', () => {
    const result = spawnSync('node', [tracker], {
        encoding: 'utf8'
    });

    assert.notEqual(result.status, 0);
    assert.match(result.stdout, /Enter a Parcel ID/);
});
