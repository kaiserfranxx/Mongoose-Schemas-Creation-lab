# Mongoose-Schemas-Creation-lab

## Overview

This project demonstrates the creation and use of Mongoose schemas in a Node.js application. It covers basic schema definition, validation, default values, advanced schema types, and embedded subdocuments.

---

## Setup Instructions

1. Install dependencies:

   ```
   npm install mongoose
   ```

2. Ensure MongoDB is running locally:

   ```
   mongod
   ```

3. Run the application:

   ```
   node index.js
   ```

---

## Features Implemented

### 1. Basic Schema

Defined a Product schema with:

* name (String)
* price (Number)
* description (String)

---

### 2. Data Validation

Added validation rules:

* name is required
* price must be a positive number

---

### 3. Default Values

* category defaults to "General"

---

### 4. Schema Types & Options

* Date field (`createdAt`)
* Boolean field (`isAvailable`)
* Enabled automatic timestamps (`createdAt`, `updatedAt`)

---

### 5. Subdocuments

* Embedded a `dimensions` schema inside Product
* Includes width, height, depth, and unit

---

## Verification

Data was verified using MongoDB shell:

```
db.products.find().pretty()
```

---

## Challenges Faced

* Initial issues with deprecated Mongoose connection options (`useNewUrlParser`, `useUnifiedTopology`)
* Understanding how validation errors are structured in Mongoose
* Ensuring MongoDB server was running before executing scripts

---

## Notes

* Schema validation helps maintain data integrity
* Default values simplify data creation
* Subdocuments are useful for structured nested data

---

## Author

- ORBOS, MARK DANIEL B. (Universidad de Dagupan)
