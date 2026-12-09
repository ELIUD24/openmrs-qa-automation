# OpenMRS QA Automation

## Project

This repository contains API and UI test automation for OpenMRS, a digital health electronic medical record (EMR) platform.

## What is tested

- OpenMRS REST API endpoints, including sessions, locations, identifier types, patient creation and search, and patient lookup by UUID
- Happy-path API scenarios
- Negative cases such as missing fields, malformed UUIDs, unknown patients, empty searches, and wrong credentials
- FHIR metadata and patient resources, including search and lookup by UUID
- UI testing workflows planned and implemented with Playwright

## How to run

1. Open Postman and select **Import**.
2. Import the collection files from `postman/collections/OpenMRS API/`.
3. Import `postman/environments/Demo.environment.yaml`.
4. Select the **Demo** environment in the Postman environment dropdown.
5. Set the environment values for `baseUrl`, `username`, and `password` before running the requests.

Newman instructions will be added in Week 3.

## Folder structure

- `postman/collections/` - OpenMRS API and FHIR request collections
- `postman/environments/` - Postman environment configuration
- `postman/globals/` - Shared Postman workspace variables
- `docs/` - Project documentation and learning notes
