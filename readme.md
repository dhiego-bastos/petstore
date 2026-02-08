# API Automation -- PerfDog (Playwright)

This project was developed as part of a technical assessment to automate
API testing for the Swagger Petstore application.

The solution was implemented using **Playwright (API testing) with
JavaScript (ES Modules)** and follows a **modular service-layer
architecture** to ensure scalability, maintainability, and clean
separation of concerns.

------------------------------------------------------------------------

# Tech Stack

-   Node.js
-   Playwright (API testing)
-   JavaScript (ES Modules)

------------------------------------------------------------------------

# Project Structure

    PETSTORE/
    │
    ├── api/
    │   ├── petApi.js
    │   └── storeApi.js
    │
    ├── assets/
    │   ├── dog1.jpg ... dog10.jpg
    │
    ├── config/
    │   └── env.js
    │
    ├── tests/
    │   ├── pets.spec.js
    │   └── orders.spec.js
    │
    ├── utils/
    │   └── dataFactory.js
    │
    ├── playwright.config.js
    └── README.md

------------------------------------------------------------------------

# Environment Configuration

File: config/env.js

    export const ENV = {
      BASE_URL: 'https://petstore.swagger.io/v2',
      API_KEY: 'special-key'
    };

------------------------------------------------------------------------

# Setup Instructions

## 1. Install Dependencies

    npm install

## 2. Install Playwright
    
    npm install @playwright/test
    
    npx playwright install

------------------------------------------------------------------------

# Running Tests

Run all tests:

    npx playwright test

Run specific Pets test:

    npx playwright test tests/pets.spec.js
    
Run specific Orders test:
    
    npx playwright test tests/orders.spec.js

Run with 1 worker (sequential):

    npx playwright test --workers=1

------------------------------------------------------------------------

# Implemented Test Cases

------------------------------------------------------------------------

## 1. Pet API -- Creation and Retrieval

File: tests/pets.spec.js

### Objective

Validate pet creation, status filtering, image upload, and cleanup
logic.

### Flow

-   Create:
    -   5 pets with status "available"
    -   4 pets with status "pending"
    -   1 pet with status "sold"
-   Upload image for each created pet
-   Retrieve pets by status "sold"
-   Filter created pets from returned list
-   Log full sold pet body
-   Delete all created pets in afterAll

### Validations

-   HTTP 200 responses
-   Correct status assignment
-   Upload confirmation message contains "uploaded"
-   Sold pet correctly retrievable via status filter

------------------------------------------------------------------------

## 2. Store API -- Orders

File: tests/orders.spec.js

### Objective

Validate order creation and association with pets.

### Flow

-   Create 5 pets with status "available"
-   Create one order per pet
-   Validate:
    -   Order status is "placed"
    -   Order is marked as complete
    -   Correct petId linkage
-   Delete created orders
-   Delete created pets

### Validations

-   HTTP 200 responses
-   Correct petId mapping
-   Order body structure validation
-   Successful deletion after execution

------------------------------------------------------------------------

# Data Generation

File: utils/dataFactory.js

Generates dynamic and unique test data:

-   generatePet(status)
-   generateOrder(petId)

IDs are generated using timestamps to avoid collisions and ensure test
independence.

------------------------------------------------------------------------

# Cleanup Strategy

Both test files use afterAll hooks to:

-   Delete created orders
-   Delete created pets

This guarantees:

-   No leftover test data
-   Safe re-execution
-   Stable shared environment usage

------------------------------------------------------------------------

# Architectural Decisions

-   Service-layer abstraction (PetApi, StoreApi)
-   Separation of domain responsibilities
-   Explicit response validation
-   Deterministic cleanup strategy
-   Dynamic test data generation

------------------------------------------------------------------------

# Notes About Swagger Petstore

The public Swagger Petstore API:

-   Does NOT persist uploaded images into photoUrls
-   Is a shared public environment
-   May contain pre-existing data

Tests were written defensively to handle these constraints.

------------------------------------------------------------------------

# Possible Improvements

-   CI/CD pipeline integration
-   Negative test scenarios
-   Contract validation
-   Schema validation
-   Parallel isolated execution contexts

------------------------------------------------------------------------

# Author

Dhiego Bastos
