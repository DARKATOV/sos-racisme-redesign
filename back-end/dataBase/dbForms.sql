-- create table collaborated_peoples (
-- 	id serial primary key,
-- 	handlerInput int not null,
-- 	nameAndSurname varchar(15) not null,
-- 	DNIorNIE varchar(15) not null,
-- 	city varchar(15) not null,
-- 	email varchar(20) not null,
-- 	phoneNumber int not null,
-- )

-- insert into collaborated_peoples values ()
-- insert into collaborated_peoples (handlerInput, nameAndSurname, DNIorNIE, city, email, phoneNumber) values ('30','bodyname','$bdy.DNIorNIE','$bdy.city','odi','3')
-- select * from collaborated_peoples

-- create table contact_people (
-- 	id serial primary key,
-- 	name varchar(15) not null,
-- 	email varchar(20) not null,
-- 	message varchar(2500) not null,
-- )

-- insert into contact_people values ()
-- insert into contact_people (name, email, message) values ('bodyname','NIorNIE','$bdy.city')
-- select * from contact_people

-- create table denuncias_people (
-- 	id serial primary key,
-- 	name varchar(15) not null,
-- 	email varchar(20) not null,
-- 	message varchar(2500) not null,
-- )

-- insert into contact_people values ()
-- insert into contact_people (name, email, message) values ('bodyname','NIorNIE','$bdy.city')
-- select * from contact_people

-- create table participates_people (
-- 	id serial primary key,
-- 	nameAndSurname varchar(15) not null,
-- 	DNIorNIE varchar(15) not null,
-- 	city varchar(15) not null,
-- 	email varchar(20) not null,
-- 	phoneNumber int not null,
-- 	commentary varchar(500)
-- )

-- insert into participates_people values ()
-- insert into participates_people (nameAndSurname, DNIorNIE, city, email, phoneNumber,commentary) values ('hola','bodyname','$bdy.DNIorNIE','$bdy.city','55','3')
-- select * from participates_people





---TABLAS DE INFORMATE

create table if not exists news(
id  serial primary key,
fecha timestamp  default current_timestamp,
image text not null,
headline text not null,
paragraph text not null
);

insert into news(image, headline, paragraph)
values('trying', 'trying', 'trying');
select * from news n where id = 1;
select * from news n order by fecha limit 10;
select  * from news n ;

create table if not exists multimedia(
id serial primary key,
fecha timestamp default current_timestamp,
video text not null,
headline text not null,
paragraph text not null
);

insert into multimedia (video, headline, paragraph)
values ('testing', 'testing', 'testing');
select * from multimedia m order by fecha limit 6;
select * from multimedia m where multimedia_id = 1;

create table if not exists info_reports(
id serial primary key,
fecha timestamp default current_timestamp,
image text not null,
headline text not null,
paragraph text not null
);

insert into info_reports (image, headline, paragraph)
values ('testing3', 'testing3', 'testing3');
select * from info_reports ir order by fecha desc limit 10;
select * from info_reports ir where id = 1;
select * from info_reports ir ;

create table if not exists info_other_publications(
id serial primary key,
fecha timestamp default current_timestamp,
image text not null,
headline text not null,
paragraph text not null
);

insert into info_other_publications (image, headline, paragraph)
values ('prueba', 'prueba', 'prueba');
select * from info_other_publications iop order by fecha desc limit 10;
select * from info_other_publications iop where id = 1;
select * from info_other_publications iop;

create table if not exists info_memories(
id serial primary key,
fecha timestamp default current_timestamp,
image text not null,
headline text not null,
paragraph text not null
);

insert into info_memories (image, headline, paragraph)
values('prueba2', 'prueba2', 'prueba2');
select * from info_memories im order by fecha desc limit 10;
select * from info_memories im where id = 1;
select * from info_memories im ;


create table if not exists info_real_stories(
id serial primary key,
fecha timestamp default current_timestamp,
image text not null,
headline text not null,
paragraph text not null
);


insert into info_real_stories (image, headline, paragraph)
values('prueba3', 'prueba3', 'prueba3');
select * from info_real_stories irs order by fecha desc limit 10;
select * from  info_real_stories irs where id = 1;
select * from info_real_stories irs;


--TABLAS DE CAMPAÑAS

--infancia migratoria

create table if not exists campg_child_migration_articles(
id serial primary key,
fecha timestamp default current_timestamp,
image text not null,
headline text not null,
paragraph text not null
);

create table if not exists campg_child_migration_news(
id serial primary key,
fecha timestamp default current_timestamp,
image text not null,
headline text not null,
paragraph text not null
);

--
--TABLAS DE FORMULAROS


create table collaborated_peoples(
	id serial primary key,
	handlerInput int not null,
	nameAndSurname varchar(15) not null,
	DNIorNIE varchar(15) not null,
	city varchar(15) not null,
	email varchar(20) not null,
	phoneNumber int not null
);

--insert into collaborated_peoples values ()
--insert into collaborated_peoples (handlerInput, nameAndSurname, DNIorNIE, city, email, phoneNumber) values ('30','bodyname','$bdy.DNIorNIE','$bdy.city','odi','3')
--select * from collaborated_peoples

create table contact_people (
	id serial primary key,
	name varchar(15) not null,
	email varchar(20) not null,
	message varchar(2500) not null
);

--insert into contact_people values ()
--insert into contact_people (name, email, message) values ('bodyname','NIorNIE','$bdy.city')
--select * from contact_people

create table denuncias_people (
	id serial primary key,
	name varchar(15) not null,
	email varchar(20) not null,
	message varchar(2500) not null
);

--insert into contact_people values ()
--insert into contact_people (name, email, message) values ('bodyname','NIorNIE','$bdy.city')
--select * from contact_people

create table participates_people (
	id serial primary key,
	nameAndSurname varchar(15) not null,
	DNIorNIE varchar(15) not null,
	city varchar(15) not null,
	email varchar(20) not null,
	phoneNumber int not null,
	commentary varchar(500)
);

--insert into participates_people values ()
--insert into participates_people (nameAndSurname, DNIorNIE, city, email, phoneNumber,commentary) values ('hola','bodyname','$bdy.DNIorNIE','$bdy.city','55','3')
--select * from participates_people


-- HOMEPAGE

create table if not exists homepage_slide (
id serial primary key,
fecha timestamp default current_timestamp,
image text not null,
headline text not null,
paragraph text not null
);

select * from homepage_slide;

insert into homepage_slide (image, headline, paragraph)
values('back-end\uploads\HomePage.png', 'esto es un titulo cool', 'esto es un mensaje super motivador');

insert into homepage_slide (image, headline, paragraph)
values('back-end\uploads\homepage_slide1.png', 'esto es un titulo cool', 'esto es un mensaje super motivador');

insert into homepage_slide (image, headline, paragraph)
values('back-end\uploads\homepage_slide1.png', 'esto es un titulo cool', 'esto es un mensaje super motivador');

insert into homepage_slide (image, headline, paragraph)
values('back-end\uploads\homepage_slide1.png', 'esto es un titulo cool', 'esto es un mensaje super motivador');