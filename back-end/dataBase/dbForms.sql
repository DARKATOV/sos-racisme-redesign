create table collaborated_peoples (
	id serial primary key,
	handlerInput int not null,
	nameAndSurname varchar(15) not null,
	DNIorNIE varchar(15) not null,
	city varchar(15) not null,
	email varchar(20) not null,
	phoneNumber int not null,
)

insert into collaborated_peoples values ()
insert into collaborated_peoples (handlerInput, nameAndSurname, DNIorNIE, city, email, phoneNumber) values ('30','bodyname','$bdy.DNIorNIE','$bdy.city','odi','3')
select * from collaborated_peoples

create table contact_people (
	id serial primary key,
	name varchar(15) not null,
	email varchar(20) not null,
	message varchar(2500) not null,
)

insert into contact_people values ()
insert into contact_people (name, email, message) values ('bodyname','NIorNIE','$bdy.city')
select * from contact_people

create table denuncias_people (
	id serial primary key,
	name varchar(15) not null,
	email varchar(20) not null,
	message varchar(2500) not null,
)

insert into contact_people values ()
insert into contact_people (name, email, message) values ('bodyname','NIorNIE','$bdy.city')
select * from contact_people

create table participates_people (
	id serial primary key,
	nameAndSurname varchar(15) not null,
	DNIorNIE varchar(15) not null,
	city varchar(15) not null,
	email varchar(20) not null,
	phoneNumber int not null,
	commentary varchar(500)
)

insert into participates_people values ()
insert into participates_people (nameAndSurname, DNIorNIE, city, email, phoneNumber,commentary) values ('hola','bodyname','$bdy.DNIorNIE','$bdy.city','55','3')
select * from participates_people