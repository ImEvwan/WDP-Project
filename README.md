# WDP Project - Workshop Inventory System

## Description

My project is a workshop inventory system.

I have a lot of supplies in my workshop, such as bolts, chemicals, and other materials. It can be hard to remember what I have and where it is stored.

This system will help me keep track of those items.

## Purpose

The purpose of this project is to make it easier to know:

- What items I have
- How many I have
- Where they are stored
- Where I bought them
- What items I need for a project

## Intended Audience

This project is mainly for someone with a home workshop.

It could also be useful for hobbyists or small workshops.

## What Users Can Do

Users will be able to:

- Add items
- Put items into categories
- Track quantity
- Track storage location
- Save supplier information
- Save product links
- Create projects
- Add items to projects

## ERD

The ERD shows the tables and how they are connected.

![Workshop Inventory ERD](public/images/erd.png)

## Business Rules

1. A category can have many items. Each item belongs to one category.

2. An item can have many inventory records. Each inventory record belongs to one item.

3. A location can have many inventory records. Each inventory record belongs to one location.

4. A supplier can supply many items. Each item has one supplier.

5. A project can have many project items. Each project item belongs to one project.

6. An item can be used in many projects. Each project item refers to one item.

## SQL
MySQL was used for the database portion. The tables implemented so far are Category, Supplier, and Item. 
Item references foreign keys SupplierID and CategoryID. 
![Table Creation](public/images/create_tables.png)
![Tables Shown](public/images/show_tables.png)
![Describe Command](public/images/describe.png)

## JavaScript Form Pre-Check-In

- `register.html` uses `user.js` to read the registration fields, create a new `User` object, and log it to the browser console.
- `login.html` uses `user.js` to read the username and password, create an object, and log it to the console.
- `inventory.html` uses `inventory.js` to read the Add Inventory Item form, create an object, and log it to the console.
don't put passwords into this, they are still plain text :)

## CRUD Operations

The backend uses Node.js, Express, and MySQL2. The SQL queries are located in server/models, and the HTTP routes are located in server/routes.

User operations:

- POST /user/register - Register a user
- POST /user/login - Log in a user
- PUT /user/:id - Update a user's first and last name
- DELETE /user/:id - Delete a user

Category operations:

- POST /category/create - Create a category
- GET /category/:id - Retrieve a category by ID, or use /category/all to retrieve all categories
- PUT /category/:id - Update a category
- DELETE /category/:id - Delete a category

## Requirements

- Node.js and npm
- MySQL Server
- MySQL Workbench or another way to run SQL commands

## Setup
1. Clone the repository and run ```bash npm install``` to pull in the required Node packages
2. Start your local MySQL Server and run  ```sql CREATE DATABASE IF NOT EXISTS inventorydb; USE inventorydb;```
3. Create a file in the root directory called '.env', fill in the following information about the database
```ini
MYSQL_HOST=localhost
MYSQL_USERNAME=root
MYSQL_PSWD=your_mysql_password FILL THIS IN
MYSQL_DB=inventorydb 
```
4. Start node with ```bash npm run dev```
5. Navigate to http://localhost:3001/

## Future Work
Technically, the project is not complete. It is functional for what the course requires, but it is currently missing most of the features outlined in the ERD and similar planning documentation. This includes:
- Suppliers
- Where the item exists in my workshop
- Where I can buy more
- Automatic low stock alerts would be useful for consumables
- Projects associated with the items
