create table collaborated_peoples (
	id serial primary key,
	handlerInput int not null,
	nameAndSurname varchar(15) not null,
	DNIorNIE varchar(15) not null,
	city varchar(15) not null,
	email varchar(20) not null,
	phoneNumber int not null,
)

insert to collaborated_peoples values ()
insert into collaborated_peoples (handlerInput, nameAndSurname, DNIorNIE, city, email, phoneNumber) values ('30','bodyname','$bdy.DNIorNIE','$bdy.city','odi','3')
select * from collaborate_peoples