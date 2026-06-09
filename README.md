# Dynamic Form Builder Assignment

## Overview

A drag-and-drop dynamic form builder built using Laravel, jQuery, jQuery UI Sortable, Bootstrap, and local JSON schema generation.

Users can:

* Drag and drop fields into a form canvas
* Configure field properties
* Reorder fields
* Preview generated forms

---

## Features

### Supported Fields

* Text
* Textarea
* Email
* Number
* Phone
* Date
* File Upload
* Dropdown
* Radio Buttons
* Checkboxes
* Hidden Field
* State
* City
* State + City
* Title
* Description
* New Line
* Page Break

### Form Builder Features

* Drag-and-drop field placement
* Field configuration panel
* Dynamic options management
* Required field toggle
* Min / Max validation
* CSS class support
* Default value support
* Form preview modal
* JSON schema generation

---

## Setup Instructions

Clone the repository:

git clone <repository-url>

Navigate to the project:

cd project-name

Install dependencies:

composer install

Create environment file:

cp .env.example .env

Generate application key:

php artisan key:generate

Run application:

php artisan serve

Application will be available at:

http://127.0.0.1:8000

No additional configuration is required.

---

## Drag and Drop Library Choice

### Library Used

jQuery UI Sortable

### Reason for Selection

* Lightweight
* Easy integration with jQuery-based UI
* Stable and battle-tested
* Supports drag, drop, and sorting functionality
* Ideal for assignment scope without introducing additional frontend frameworks

---

## Assumptions

* Form definitions are maintained in browser memory during runtime.
* Preview is generated client-side using JavaScript.
* Validation configuration is stored as metadata only.
* Database persistence was not required by the assignment.
* Generated JSON represents the form schema and can be saved later if needed.

---

## Sample JSON Output

Example generated schema:


[
  {
    "id": "1781029886231",
    "type": "text",
    "label": "Full Name",
    "placeholder": "Enter your full name",
    "required": true,
    "cssClass": "form-control",
    "defaultValue": ""
  },
  {
    "id": "1781029919975",
    "type": "radio",
    "label": "Gender",
    "required": true,
    "options": [
      "Male",
      "Female",
      "Other"
    ]
  }
]


---

## Technologies Used

* Laravel
* PHP
* Bootstrap 
* jQuery
* jQuery UI Sortable
* JavaScript
* HTML
* CSS

```
```
