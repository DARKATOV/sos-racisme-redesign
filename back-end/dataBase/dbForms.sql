---TABLAS DE INFORMATE

--noticias 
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

--multimedia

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

--informes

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


-- otras publicaciones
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

--memorias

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

-- relatos reales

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

create table if not exists child_migration_articles(
id serial primary key,
fecha timestamp default current_timestamp,
image text not null,
headline text not null,
paragraph text not null
);

create table if not exists child_migration_news(
id serial primary key,
fecha timestamp default current_timestamp,
image text not null,
headline text not null,
paragraph text not null
);

--perfil racial
create table if not exists racial_profiling_news(
id serial primary key,
fecha timestamp default current_timestamp,
image text not null,
headline text not null,
paragraph text not null
);


create table if not exists racial_profiling_stories(
id serial primary key,
fecha timestamp default current_timestamp,
video text not null,
headline text not null,
paragraph text not null
);


--odio racista

create table if not exists racial_hatred_news(
id serial primary key,
fecha timestamp default current_timestamp,
image text not null,
headline text not null,
paragraph text not null
);

create table if not exists racial_hatred_stories(
id serial primary key,
fecha timestamp default current_timestamp,
image text not null,
headline text not null,
paragraph text not null
);

-- esto es racismo

create table if not exists this_is_racism_actions(
id serial primary key,
fecha timestamp default current_timestamp,
image text not null,
headline text not null,
paragraph text not null
);

create table if not exists this_is_racism_reflexions(
id serial primary key,
fecha timestamp default current_timestamp,
image text not null,
headline text not null,
paragraph text not null
);


create table if not exists this_is_racism_videos(
id serial primary key,
fecha timestamp default current_timestamp,
video text not null,
headline text not null,
paragraph text not null
);

--formación

create table if not exists training_courses(
id serial primary key,
fecha timestamp default current_timestamp,
pdf text not null,
headline text not null,
information text not null
);

--agenda

create table if not exists schedule_activities(
id serial primary key,
fecha timestamp default current_timestamp,
image text not null,
headline text not null,
paragraph text not null,
scheduled_for date not null
);


--TABLA HOMEPAGE

create table if not exists homepage_slide (
id serial primary key,
fecha timestamp default current_timestamp,
image text not null,
headline text not null,
paragraph text not null
);

select * from homepage_slide;

insert into homepage_slide (image, headline, paragraph)
values('HomePage.png', 'esto es un titulo cool', 'esto es un mensaje super motivador');

insert into homepage_slide (image, headline, paragraph)
values('homepage_slide1.jpeg', 'esto es un titulo cool', 'esto es un mensaje super motivador');

insert into homepage_slide (image, headline, paragraph)
values('homepage_slide1.jpeg', 'esto es un titulo cool', 'esto es un mensaje super motivador');

insert into homepage_slide (image, headline, paragraph)
values('homepage_slide1.jpeg', 'esto es un titulo cool', 'esto es un mensaje super motivador');



--TABLAS DE FORMULAROS


create table collaborators(
	id serial primary key,
	handler_input int not null,
	name_and_surname text not null,
	person_id text not null,
	city text not null,
	email text not null,
	phone_number text not null
);


create table if not exists contacts(
	id serial primary key,
	name text not null,
	email text not null,
	message text not null
);


create table denunciations(
	id serial primary key,
	name text not null,
	email text not null,
	subject text not null,
	message text not null
);


create table if not exists take_part (
	id serial primary key,
	name_and_surname varchar not null,
	person_id text not null,
	city text not null,
	email text not null,
	phone_number text not null,
	commentary text
);


create table if not exists newsletter (
	id serial primary key,
	name_and_surname varchar not null,
	email text not null,
	confirmation bool not null
);


create table if not exists associate (
	id serial primary key,
	name_and_surname varchar not null,
	person_id text not null,
	email text not null,
	city text not null,
	phone_number text not null,
	radio_input real not null,
	bank_name text not null,
	iban text not null
);