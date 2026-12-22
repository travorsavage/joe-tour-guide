# JOE Tour Guide

A standalone trip enquiry form extracted from the JOE Tour Guide website in Kenya.
It demonstrates how a destination page can preselect a trip, collect a party size
from 1 to 12 and validate contact fields with plain HTML, CSS and JavaScript.

## Try it

Open index.html in a browser. No packages, API keys or build step are required.
Click Diani Beach and check the selected trip. Use fictional details only.
The preview does not send an enquiry, take payment or reserve a trip.

## Adapt it

Edit the options in #pkg-select in index.html. Link to the form using the option
value, for example index.html?package=beach. Adjust the guest limits in booking.js.
The demo does not include the production website, photos or contact records.
Before using this for real enquiries, add a server endpoint, server-side validation
and privacy information. Only show delivery confirmation after server success.

## Manual checks

- An unknown package should keep the chooser at its placeholder.
- Repeated guest adjustments should stop at 1 and 12.
- Missing contact details and malformed emails should prevent preview.
- With a trip and fictional contact details, check the preview and start again.

## Contributing

Open an issue with steps to reproduce, browser version and expected behavior.
Keep examples free of personal data. Pull requests should include test steps.

MIT licensed. See LICENSE.
