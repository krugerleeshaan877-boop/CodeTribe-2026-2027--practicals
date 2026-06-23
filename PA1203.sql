create database BrandsDB;
-- create a table
use BrandsDB;

create table Brands(
BrandID Int,
Brandname varchar (150),
Brandprice varchar(200),
sizes int
); 
Show tables;
Alter table Brands
Add location varchar(250);