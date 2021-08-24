---TABLAS DE INFORMATE

--noticias 
create table if not exists news(
id  serial primary key,
fecha timestamp  default current_timestamp,
image text not null,
headline text not null,
paragraph text not null
);


select * from news n ;

insert into news(image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2021/07/InformeIslamofobia-672x956.png', 'Informe: Islamofòbia institucional i securitització', 
'Des de SOS Racisme Catalunya presentem enguany un nou informe “Islamofòbia institucional i securitització – Anàlisi de l’impacte del paradigma 
securitari antiterrorista en l’àmbit espanyol”, un document que té com a objectiu preguntar-se sobre com han impactat les polítiques de seguretat 
destinades a lluitar contra la radicalització i el terrorisme en les poblacions musulmans en l’estat espanyol i a Catalunya.');

insert into news(image, headline, paragraph)
values ('http://www.sosracisme.org/wp-content/uploads/2021/07/photo_2021-07-01_12-00-03-300x94.jpg', 'Projecte Babi', 
'Construir aliances, fomentar xarxes i crear una caixa d’eines que complementin i aportin a la lluita de col·lectives antiracista. Aquests són els 
objectius que pretenem aconseguir amb el projecte Babi, que va començar el novembre de 2020 i tindrà una durada de 24 mesos.');

insert into news(image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2021/06/We-offer-quaity-woodworking-tools.-480x270.png', 'Oferta laboral: Advocat/da/e 
per al Servei d’Atenció i Denúncia de SOS Racisme Catalunya', 'La finalitat de la plaça és cobrir l’àrea d’intervenció judicial del Servei d’Atenció i Denúncia de SOS Racisme Catalunya.

El Servei d’Atenció i Denúncia per a víctimes de racisme (SAiD) és un servei gratuït per a aquelles persones o col·lectius que han patit delictes d’odi i discriminacions racistes.');

insert into news(image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2020/04/justicia-480x269.jpg', 'El fin de la multa por irregularidad migratoria',
'Article d’opinió per Karlos Castilla, membre del Consell de SOS Racisme, publicat a eldiario.es  el 4 de juny del 2021.
En días pasados se dio a conocer una sentencia del Tribunal Supremo (TS) con la que se intenta poner fin a un largo debate respecto al “sistema multa 
o expulsión” que, pese a estar previsto en la Ley de Extranjería (LOEX) española, es considerado contrario a la Directiva de Retorno de la Unión Europea. 
La solución que ha dado el TS es dejar sólo la expulsión.');

insert into news(image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2021/06/Cies-15j-672x950.jpeg', 'Contra la violencia institucional. Manifest 15J #CiesNo', 
'Amb motiu del 15/juny, Dia internacional contra els Centres d’internament d’estrangers, entitats, col·lectives migrants, associacions antiracistes 
i persones implicades en la lluita pels drets humans, ens reafirmem en la denúncia dels CIE com a espais de no-dret, sota una suposada legalitat 
formal que amaga el seu caràcter d’estructura racista i violenta per part de l’Estat.');

insert into news(image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2021/05/2-480x270.png', 'Hem canviat el logo!', 'Sos Racisme Catalunya porta 31 anys de 
trajectòria i lluita antiracista. Al llarg de tots aquests anys les visions, les línies i els objectius de l’organització han anat canviant. 
Així mateix creiem que ho ha de fer la icona que durant tant de temps s’ha fet servir, i que simbolitzava l’objectiu últim de l’entitat: posar 
fi al racisme.');

insert into news(image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2021/03/IG-vermell-e1617045514520-480x270.jpg', 'Concurs de fotografia “Això és Racisme. Denunciem amb força”', 
'El grup d’activistes d’Això és Racisme de l’organització SOS Racisme Catalunya amb domicili fiscal a Rambla de Santa Mònica, 10, 1a planta, 08002 Barcelona i CIF G58958323, 
organitza aquest primer concurs de fotografia anomenat “Això és Racisme. Denunciem amb força” amb la finalitat de visibilitzar el racisme estructural.');

insert into news(image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2021/04/COMUNICAT-8M-480x270.png', '“L’administració ha de garantir uns Serveis Socials sense racisme”', 
'El passat dia 30 de març la PAHC BAGES vam realitzar una acció davant dels Serveis Socials de Manresa per denunciar situacions discriminatòries que fa anys que duren. Tot i 
les reunions i repetides demandes fetes per tots els canals possibles, les situacions de racisme institucional per part de serveis públics és una de les problemàtiques amb les 
quals ens trobem habitualment.');

insert into news(image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2021/03/EtYOz4uWYAEfTgj-480x270.jpeg', 'Sis anys de presó i dotze d’inhabilitació per als mossos del 
Bages', 'Presentem davant del jutge d’instrucció 5 de Manresa l’escrit d’acusació dels sis mossos d’esquadra involucrats en les agressions a un jove al 
Bages el gener de 2019. Amb aquest escrit es tanca la fase d’instrucció i es dóna pas a l’obertura del judici oral.');

insert into news(image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2021/03/Portada-Informe2020-672x912.png', 'Informe 2020. L’Estat del Racisme a Catalunya', 
'Des de SOS Racisme Catalunya presentem la dotzena edició de l’informe anual “INVisibles. L’estat del racisme a Catalunya”, un document que té com a 
objectiu contribuir a la visibilització del racisme a través de la denúncia pública d’agressions i situacions de racisme, la sensibilització de la 
societat per a que se sumin en la lluita antiracista i la planificació de polítiques públiques eficaces que garanteixin la no-discriminació racial.');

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
values ('https://player.vimeo.com/video/35126513?h=43bc5c4bd4', 'Dibuixa’m Un Xai – Capitol Fronteres', 'Primer capítol de la serie Dibuixa’m Un Xai (DUX) dedicat a una reflexió sobre les fronteres.
DUX és una co-producció d’El Tinter i SOS Racisme.');

insert into multimedia (video, headline, paragraph)
values ('https://www.youtube.com/embed/EbI1uOMgE7Y', '#ParadDePararme. Una història real contra el perfil ètnic', 'Que les identificacions policials 
basades en el color de la pell o l’ètnia siguin una pràctica comuna, no vol dir que siguin legals. En Shan es va sentir discriminat i criminalitzat 
quan un agent de la Policía Nacional li va demanar els papers sense motiu aparent. I convençut que estava vulnerant els seus drets, va denunciar-ho.');

insert into multimedia (video, headline, paragraph)
values ('https://www.youtube.com/embed/slGQD_QcFv4', 'El racisme mata [documental]', '«El racisme mata. Les múltiples cares del racisme institucional» 
analitza les consequències del racisme a partir de reflexions i vivències, per impulsar la construcció d’una realitat alternativa, més justa.');

insert into multimedia (video, headline, paragraph)
values ('https://www.youtube.com/embed/F3x046qKuSs', 'No et quedis en blanc. El 2015 seguim lluitant contra el racisme', 'Curtmetratge “No et 
quedis en blanc. Pensa i actua contra el racisme. El 2015, seguim lluitant contra el racisme” dirigit per Mònica López, idea original de 
SOS Racisme Catalunya, en motiu dels 25 anys de l’associació SOS Racisme Catalunya.');

insert into multimedia (video, headline, paragraph)
values ('https://player.vimeo.com/video/90210064?h=3d9c3778c5', '25 aniversari de SOS Racisme', 'Repàs a la història i reptes de l’associació antiracista, 
en el seu 25è aniversari.');

insert into multimedia (video, headline, paragraph)
values ('https://player.vimeo.com/video/51436281?h=37a9f52201', 'La doble victimització de les víctimes de racisme en el procés judicial', 
'Entrevista amb Josep Granados i Oscar Vicario. Advocats del Servei d’atenció i denúncies per víctimes de recisme i xenofòbia.');

--informes

create table if not exists info_reports(
id serial primary key,
fecha timestamp default current_timestamp,
image text not null,
headline text not null,
paragraph text not null
);

insert into info_reports (image, headline, paragraph)
values ('http://www.sosracisme.org/wp-content/uploads/2021/07/InformeIslamofobia-672x956.png', 'Informe: Islamofòbia institucional i securitització', 
'Des de SOS Racisme Catalunya presentem enguany un nou informe “Islamofòbia institucional i securitització – Anàlisi de l’impacte del paradigma 
securitari antiterrorista en l’àmbit espanyol”, un document que té com a objectiu preguntar-se sobre com han impactat les polítiques de seguretat 
destinades a lluitar contra la radicalització i el terrorisme en les poblacions musulmans en l’estat espanyol i a Catalunya. L’informe és resultat 
d’una recerca qualitativa feta per Salma Amazian, que compta amb relats i narratives tant d’organitzacions de la societat civil com de persones 
expertes en aquest àmbit.');

insert into info_reports (image, headline, paragraph)
values ('http://www.sosracisme.org/wp-content/uploads/2021/03/Portada-Informe2020-672x912.png', 'Informe 2020. L’Estat del Racisme a Catalunya', 
'Des de SOS Racisme Catalunya presentem la dotzena edició de l’informe anual “INVisibles. L’estat del racisme a Catalunya”, un document que 
té com a objectiu contribuir a la visibilització del racisme a través de la denúncia pública d’agressions i situacions de racisme, la sensibilització de 
la societat per a que se sumin en la lluita antiracista i la planificació de polítiques públiques eficaces que garanteixin la no-discriminació racial.');

insert into info_reports (image, headline, paragraph)
values ('http://www.sosracisme.org/wp-content/uploads/2020/04/Portada-informe2019.png', 'Informe 2019 sobre l’estat del racisme a Catalunya', 
'Des de SOS Racisme Catalunya presentem, un any més, l’informe, INVisibles: l’estat del racisme a Catalunya. Aquest document únic a Catalunya 
recull l’estudi dels casos de racisme atesos al Servei d’Atenció i Denúncia per a víctimes de racisme (SAiD) i té com a finalitat fer una 
fotografia de la forma com es manifesta el racisme al país i denunciar aquesta vulneració de drets humans, tot assenyalant, de manera específica, 
la deixadesa per part de les administracions públiques. La d’enguany, que recull dades de 2019, és la 11 a edició.');

insert into info_reports (image, headline, paragraph)
values ('http://www.sosracisme.org/wp-content/uploads/2019/03/Coberta1-219x300.png', '(In)Visibles: Informe 2018 sobre l’estat del racisme a Catalunya', 
'Coincidint amb el Dia Internacional per l’Eradicació de la Discriminació Racial, 21 de març, presentem l’informe sobre l’estat del racisme a Catalunya.

Aquest document que publiquem, busca fer una anàlisi sobre les manifestacions del racisme a Catalunya, denunciar-les i fer propostes per a 
la seva prevenció i eliminació. L’apartat central de l’informe està dedicat a les Identificacions Policials basades en el perfil ètnic. 
I com és habitual, la part final de l’informe recull els casos d’odi i racisme atesos al Servei d’Atenció i Denúncia per a Víctimes de 
Racisme (SAiD).');

insert into info_reports (image, headline, paragraph)
values ('http://www.sosracisme.org/wp-content/uploads/2019/12/Terrassa-672x476.png', 'Terrassa sense racisme. Propostes per avançar en aquest camí', 
'SOS Racisme vam iniciar el març de 2018 una col·laboració amb l’Ajuntament de Terrassa que recull la voluntat d’ambdues parts de treballar plegades 
en la garantia dels Drets Humans a la ciutat, vetllant per la igualtat i l’erradicació del racisme.');

insert into info_reports (image, headline, paragraph)
values ('http://www.sosracisme.org/wp-content/uploads/2018/11/Informeanual18Federacion2.png', 'El racisme a l’Estat espanyol: informe anual 2018', 
'El dia 28 de novembre, les entitats membre de la Federación estatal SOS Racismo hem participat a la presentació de l’edició número 23 de 
l’Informe Anual sobre el racisme a l’estat espanyol. Aquest informe recull diferents casos reals que recorren les polítiques d’estrangeria i asil, 
les discriminacions en relació al treball, a l’accés a l’habitatge i els abusos o agressions racistes per part de les forces policials, 
recollides durant el passat any 2017 a les diferents oficines d’Atenció i Denúncia.');

insert into info_reports (image, headline, paragraph)
values ('http://www.sosracisme.org/wp-content/uploads/2017/03/Informe2017_portada-480x670.png', '(IN)Visibles. L’estat del racisme a Catalunya 2016', 
'Un any més -i en van 8!- publiquem aquest informe analitzant l’estat del racisme a Catalunya. Un document únic que recull l’estudi dels casos 
de discriminació racista atesos al Servei d’Atenció i Denúncia per a víctimes de racisme i xenofòbia, i l’anàlisi de temes que considerem cabdals 
per analitzar la situació del racisme al nostre país. Enguany volem destacar: la criminalització de la venda ambulant no autoritzada, desmuntar els 
tòpics de la persona que pateix racisme, la “burodiscriminació” i la situació dels menors: els “mena” i als CIE.');

insert into info_reports (image, headline, paragraph)
values ('http://www.sosracisme.org/wp-content/uploads/2018/03/portadaInforme2017-480x672.png', 'Informe 2017 sobre l’estat del racisme a Catalunya', 
'El Dia per l’Eradicació de la Discriminació Racial, 21 de març, presentem l’informe sobre l’estat del racisme a Catalunya. Per novè any consecutiu 
publiquem aquest document únic a Catalunya, que recull l’estudi dels casos d’odi i racisme atesos al Servei d’Atenció i Denúncia per a víctimes de 
racisme (SAiD). Enguany també inclou una selecció de 25 casos atesos durant els 25 anys del SAiD. Un petit homenatge a la història del servei.');

insert into info_reports (image, headline, paragraph)
values ('http://www.sosracisme.org/wp-content/uploads/2017/09/informeEstatal17.jpg', 'El racisme a l’Estat espanyol: informe anual 2017', 
'Quina és la situació del racisme a l’Estat espanyol? Quines tipologies de discriminació han estat més freqüents el 2016? Quines eïnes o quina 
resposta es dóna des de les institucions? Com poder frenar l’auge de l’extrema dreta a tota Europa? Aquests són alguns dels temes plantejats a 
l’Informe Anual de la Federación de SOS Racismo.');

insert into info_reports (image, headline, paragraph)
values ('http://www.sosracisme.org/wp-content/uploads/2015/07/Amadou-480x320.gif', '#NOTÍCIA: 4 de cada 10 persones víctimes de racisme no ho denuncien',
'En alguns contextos, com la discriminació en l’accés a serveis privats, el número de persones que no tiren endavant la denúncia augmenta fins el 82%, segons el nostre informe “L’estat del racisme a Catalunya 2015”.

Els casos de discriminació entre particulars i en l’accés a drets socials, són les tipologies que més han incrementat

Les agressions o vulneracions de drets per part de cossos de policia representen el 35% del total i continuen sent els casos més nombrosos');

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
values ('http://www.sosracisme.org/wp-content/uploads/2020/04/justicia-480x269.jpg', 'El fin de la multa por irregularidad migratoria', 'Article d’opinió per Karlos Castilla, membre del Consell de SOS Racisme, publicat a eldiario.es  el 4 de juny del 2021.
En días pasados se dio a conocer una sentencia del Tribunal Supremo (TS) con la que se intenta poner fin a un largo debate respecto al “sistema multa o 
expulsión” que, pese a estar previsto en la Ley de Extranjería (LOEX) española, es considerado contrario a la Directiva de Retorno de la Unión 
Europea. La solución que ha dado el TS es dejar sólo la expulsión.');

insert into info_other_publications (image, headline, paragraph)
values ('http://www.sosracisme.org/wp-content/uploads/2020/06/Padr%C3%B3-480x320.jpg', 'El padró, la porta tancada als drets', 'Article escrit per Alícia 
Rodríguez, Coordinadora del Servei d’Atenció i Denúncia (SAiD) de SOS Racisme, va ser publicat a La Directa el 11 de juny del 2020
Els últims dies, en el marc de l’estat d’alarma i arran d’una nova resolució, hem vist com s’ha posat sobre la taula el tema del padró, focalitzant 
la qüestió en la novetat d’una normativa que fa possible l’empadronament de les persones sense domicili que resideixen en un municipi, i facilitant 
també el padró a les persones immigrades.');

insert into info_other_publications (image, headline, paragraph)
values ('http://www.sosracisme.org/wp-content/uploads/2020/05/Untitled-design-672x428.png', '¿Con qué se encuentran los niños solos y migrados que llegan a España?', 'SOLOS

¿Con qué se encuentran los niños solos y migrados que llegan a España? Con un sistema frío y burocrático que los deshumaniza y discrimina. Este proyecto, que se desarrolla 
entre Melilla, Marruecos y Barcelona, muestra imágenes de los objetos y espacios que dañan sus mentes y sus cuerpos. Para las autoridades, los niños 
son un número de serie.');

insert into info_other_publications (image, headline, paragraph)
values ('http://www.sosracisme.org/wp-content/uploads/2020/05/Rebedor-pis-tutelat-majors-anys.jpg', 'El laberint burocràtic dels joves migrants', 'Aquest 
reportatge escrit per Laura Jiménez forma part del projecte “D’infància en perill a infància perillosa”. L’article va ser publicat al diari Ara el 05 
de març de 2020.
El sistema d’acollida al qual suposadament s’incorporen els menors que arriben de països com el Marroc s’ha convertit en una trampa burocràtica sota el 
paraigua de la llei d’estrangeria espanyola. La consideració d’estrangers i migrants dels nois ha ajudat a crear un circuit paral·lel, diferent del que 
segueixen altres nens atesos pels serveis socials a les comunitats autònomes.');

insert into info_other_publications (image, headline, paragraph)
values ('http://www.sosracisme.org/wp-content/uploads/2020/05/PORTADA-Z1002276-672x448.jpg', 'Les fronteres del sistema d’acollida de menors', 
'Aquest reportatge escrit per Laura Jiménez forma part del projecte “D’infància en perill a infància perillosa”. L’article va ser publicat al diari Ara el 04 de març de 2020.

El port de Melilla és una frontera dins de la ciutat fronterera. Esportistes matiners recorren l’espatllera que s’eleva sobre el dic nord. L’accés està 
fortificat. Una càmera de seguretat enregistra qualsevol moviment al mirador de l’entrada. La zona, abans de pesca i passeig, és un punt calent per 
a les forces de seguretat. La suposada raó és la presència de joves marroquins, molts d’ells menors, que pul·lulen per allà, especialment de nit, amb 
la intenció d’accedir al port i abordar algun dels tràilers amb mercaderia que van cap a la Península');

insert into info_other_publications (image, headline, paragraph)
values ('http://www.sosracisme.org/wp-content/uploads/2019/05/Screenshot_2019-05-09-Discurs_incitacio_odi-pdf1.png', 'Discurs d’incitació a l’odi: Anàlisi des dels drets humans i 
pautes interpretatives', 'Amb la finalitat de contribuir al debat públic sobre el “discurs d’incitació a l’odi”, L’IDHC i SOS Racisme – Catalunya 
promovem aquest estudi divulgatiu, escrit per l’advocada i defensora de drets humans Laia Serra Perelló, Discurs d’incitació a l’odi: Anàlisi des 
dels drets humans i pautes interpretatives, sobre les normatives internacionals i europees en matèria de discurs d’incitació a l’odi i els estàndards 
que es desprenen d’aquestes normatives i de la jurisprudència del Tribunal Europeu de Drets Humans.');

insert into info_other_publications (image, headline, paragraph)
values ('http://www.sosracisme.org/wp-content/uploads/2018/09/decenio-afrodescendiente_logo.png', 'Afrodescendents a l’Estat espanyol, informe del Grup de Treball d’Expertes a les Nacions Unides', 
'L’informe presentat pel Grup de Treball d’Expertes sobre Afrodescents, després de la seva visita a l’Estat espanyol, pot resultar una eina molt útil per conèixer la realitat de les persones 
afrodescendents, les discriminacions racistes o vulneracions de drets que pateixen, i lluitar contra aquestes.');

insert into info_other_publications (image, headline, paragraph)
values ('http://www.sosracisme.org/wp-content/uploads/2017/08/20170828_XarxesSocials-672x527-1-480x376.png', 'Com actuar davant contingut racista a 
les xarxes socials', 'Malauradament, estem rebent moltes denúncies i consultes de persones que, arran de l’atemptat terrorista del darrer 
17 d’agost, veuen publicats missatges d’odi a les xarxes socials. Reportar i denunciar l’odi és la manera més efectiva de frenar-lo. 
Des del Servei d’Atenció i Denúncia (SAiD) oferim assessorament i suport per fer-ho. Compartim alguns aclariments i un petit protocol de com 
actuar quan ens trobem amb missatges que fomenten l’odi i ofenen persones o comunitats senceres. Ja en siguis víctima directa com destinatari 
indirecte, això et pot ser útil.');

insert into info_other_publications (image, headline, paragraph)
values ('http://www.sosracisme.org/wp-content/uploads/2017/11/capitol-daquesta-temporada-apareixer-llatina_1900619993_48416341_651x366.jpg', 
'“Merlí”: de la invisibilització a la criminalització', 'Si parlem de la sèrie de televisió Merlí, no podem obviar que durant els darrers 
anys ha esdevingut en un èxit d’audiència, especialment entre el públic més jove. Aquest èxit rau en l’encert del retrat que 
fa aquesta ficció de l’adolescència i dels problemes i diversitats que se’n deriven, amb la qual es poden identificar un gran nombre de joves d’arreu 
de Catalunya.');

insert into info_other_publications (image, headline, paragraph)
values ('http://www.sosracisme.org/wp-content/uploads/2016/04/LaKlau1-480x295.png', '#NOTÍCIA: Europa i l’acord de la vergonya al programa La Klau', 
'El darrer 22 de març vam participar al programa La Klau, de Público TV. La Beatriu Guarro, presidenta de SOS Racisme i portaveu de l’entitat, va 
participar al debat amb Anna Palou, com a Stop Mare Mortum, Enrique Mosquera, de Papers i Drets per Tothom, i David Bondia, professor de dret 
internacional de la UB i president de l’IDHC.');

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
values('http://www.sosracisme.org/wp-content/uploads/2020/06/Mem%C3%B2ria-2019-212x300.jpg', 'Memòria 2019', 
'Què hem fet durant el 2019? Quines han estat les nostres principals línies d’acció? Quantes persones hem participat i amb quin pressupost 
hem comptat? Ja podeu consultar la Memòria d’activitats de l’entitat, aprovada virtualment per l’Assemblea de sòcies el passat 28 de maig de 2020.');

insert into info_memories (image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2019/06/imatge-menu-per-web-261x300.jpg', 'Memòria 2018', 'Què hem fet durant el 2018? Quines han 
estat les nostres principals línies d’acció? Quantes persones hem participat i amb quin pressupost hem comptat? Ja podeu consultar la Memòria d’activitats de l’entitat, aprovada per l’Assemblea de sòcies el passat 28 de maig de 2019.');

insert into info_memories (image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2018/06/AGO2018_1-480x272.jpg', 'Pla Estratègic 2018-2020', 'El Pla Estratègic és el resultat de la feina que vam iniciar a l’Assemblea Extraordinària del novembre de 2017. Desprès de discutir i prioritzar les línies polítiques i associatives en assemblea,
des de l’equip tècnic i des del consell s’han desenvolupat i concretat les idees que queden recollides
en aquest document.');

insert into info_memories (image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2017/05/memoria2016-237x300.png', 'Memòria 2016', 'Què hem fet durant el 2016? Quin ha estat el 
balanç econòmic de l’entitat?  Ja tenim enllestida (i aprovada a l’Assemblea) la Memòria d’activitats amb tota la informació. Descarrega-te-la!');

insert into info_memories (image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2018/07/memo2017_portada-e1598035314580-480x213.png', 'Memòria 2017', 'Què hem fet durant el 2017? 
Quines han estat les nostres principals línies d’acció? Quantes persones hem participat i amb quin pressupost hem comptat? Ja podeu consultar la 
Memòria d’activitats de l’entitat, aprovada per l’Assemblea de sòcies.');

insert into info_memories (image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2017/01/memo2015_portada-300x232.png', 'Memòria 2015', 'Què hem fet durant el 2015? Quin ha estat 
el balanç econòmic de l’entitat? Fes una ullada a la Memòria d’activitats del 2015.');

insert into info_memories (image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2014/03/manito_mossos-225x300.jpg', 'Memòria 2014', 'Què vam fer el 2014? Ho recollim tot a la Memòria d’activitats.');

insert into info_memories (image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2017/01/memo2013_portada-300x270.png', 'Memòria 2013', 'Què hem fet durant el 2013? Recollim les activitats, campanyes i posicionaments principals a la memòria anual. Descarrega-te-la.');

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
values('https://directa.cat/app/uploads/2020/02/24-2-20-01.jpg', '#RelatsReals: La criminalització sistemàtica de les persones racialitzades', 
'En aquest nou capítol de la sèrie Relats Reals, que publiquem en col·laboració la Directa i SOS Racisme, Gemma Ferreón explica l’experiència 
viscuda per Tinashe que, mentre treballava recollint firmes per a l’Acnur, una agència de cooperació, va patir insults racistes i falses acusacions 
d’haver comès un delicte, tant per part d’una veïna com de la policia. Per Gemma Ferreon.');

insert into info_real_stories (image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2019/12/relats-desembre-01-480x320.jpg', '#RelatsReals: Les xarxes socials, una via per al racisme', 
'La nova entrega de la sèrie Relats Reals, que publiquem en col·laboració amb la Directa, reconstrueix l’episodi viscut per Naima. Juntament amb una 
amiga seva va viure un episodi d’atacs racistes després que una pàgina pengés una foto de les dues durant una de les protestes postsentència. Per 
Alicia Rodríguez.');

insert into info_real_stories (image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2019/10/relats-22-oct-01-672x448.jpg', '#RelatsReals: Les agressions racistes no han de quedar impunes', 
'La nova entrega de la sèrie Relats Reals exposa el cas d’una dona que va patir insults racistes i una agressió amb un esprai sortint de l’estació de 
Ferrocarrils de la Generalitat de Pàdua, a Barcelona, i les dificultats que va tenir a l’hora d’interposar una denúncia a la comissaria policial, 
davant d’uns agents que posaven en dubte la seva versió dels fets. L’episodi il·lustra com la manca de formació i eines adequades fa que les víctimes 
d’agressions racistes no rebin un tracte òptim a les comissaries.');

insert into info_real_stories (image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2019/05/relats-reals-maig-19-01.jpg', '#RELATSREALS: Plantar cara al mobbing laboral en el sector de la seguretat privada', 
'En Ramón ha patit assetjament laboral per part d’alguns treballadors de Prosegur amb una dimensió racista. Tot i el patiment, va decidir posar una 
querella criminal contra tots els implicats per un delicte de calúmnies, injúries i falsedat documental i ha tornat a treballar.');

insert into info_real_stories (image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2019/07/Relats-Reals_Web-1024x683.jpg', '#RELATSREALS: El racisme institucional: un gran obstacle 
per la vida', 'Nou capítol de la sèrie Relats Reals, que en aquesta ocasió recrea el cas d’una estudiant d’infermeria de la Universitat Rovira i 
Virgili a la qual l’Hospital Pius de Valls li va comunicar que no podia fer-hi les pràctiques si duia el hijab cobrint-li el cap. La jove va posar 
el cas en coneixement del Servei d’Atenció i Denúncies, SAiD.');

insert into info_real_stories (image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2019/06/relatsrealsjuny.jpg', '#RELATSREALS: Identificar, humiliar, sotmetre: pura rutina policial', 
'Dos policies nacionals espanyols de Terrassa sotmeten la Maika a una identificació per perfil ètnic i acaba emmanillada i al calabós de comissaria, en el 
que es coneix com una detenció il·legal.');

insert into info_real_stories (image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2019/02/relats-febrer-01.jpg', '#RELATSREALS Identificació per perfil ètnic als trens de Girona', 
'Tornava de treballar a les 6 del matí. Estava cansada i volia arribar a casa, portar el seu fill petit a l’escola i anar-se’n a dormir. Com sempre, 
primer havia agafat un bus i després el tren, de Girona a Sils, i als dos llocs havia picat amb el seu bitllet integrat. Quan la Patri va pujar al 
tren, a l’estació de Girona, el revisor es va adreçar directament cap a ella i li va demanar el bitllet:');

insert into info_real_stories (image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2019/03/Relats-Reals_Article-1024x683.jpg', '#RELATSREALS: Marcada per una mossegada i pel racisme judicial', 
'Una nova entrega de la sèrie que, en col·laboració amb La Directa, reconstrueix casos reals recollits pel Servei d’Atenció i Denúncia de SOS Racisme. 
En aquest cas s’exposa un cas d’una agressió amb component d’odi racista en un parc infantil, entre la propietària d’un gos i la mare de tres fills 
que hi jugaven.');

insert into info_real_stories (image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2019/04/PlantillaRelats_9-4-19-01.jpg', '#RELATSREALS: La violència de viure (a Europa)', 
'En Marley, un senegalès que fa quatre anys que viu a Barcelona i que relata haver patit un mínim de vint situacions discriminatòries per 
l’aspecte de la seva pell, tant en la seva activitat laboral fins a la vida quotidiana i l’esbarjo, que li han causat des de quadres 
d’ansietat fins a ganes de retornar al seu país.');

insert into info_real_stories (image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2019/01/RelatsReals_Luz-672x429.jpg', '#RELATSREALS: “Jo no treballo per racistes”', 
'Es reconstrueix el cas del Jonathan, qui va patir racisme entre particulars mentre feia la seva feina. El cas fou denunciat al Servei d’Atenció i Denúncies de SOS Racisme. ');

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

insert into child_migration_articles (image, headline, paragraph)
values ('http://www.sosracisme.org/wp-content/uploads/2020/05/1.png', 'Enfocament i tractament del projecte “De infancia en peligro a infancia peligrosa”',
'A continuació, reproduïm l’epíleg del projecte de recerca periodística “D’infància en perill a infància perillosa”  que està inclòs en el webdoc.
Los niños y jóvenes migrantes no suelen ser considerados niños ni jóvenes por los países de destino a los que migran en Europa. Si fueran considerados 
de tal manera, la forma en que serían recibidos y tratados sería radicalmente otra.');

insert into child_migration_articles (image, headline, paragraph)
values ('http://www.sosracisme.org/wp-content/uploads/2020/05/Untitled-design.png', '¿Con qué se encuentran los niños solos y migrados que llegan a 
España?', 'SOLOS

¿Con qué se encuentran los niños solos y migrados que llegan a España? Con un sistema frío y burocrático que los deshumaniza y discrimina. 
Este proyecto, que se desarrolla entre Melilla, Marruecos y Barcelona, muestra imágenes de los objetos y espacios que dañan sus mentes y sus cuerpos. 
Para las autoridades, los niños son un número de serie.');

insert into child_migration_articles (image, headline, paragraph)
values ('http://www.sosracisme.org/wp-content/uploads/2020/05/Rebedor-pis-tutelat-majors-anys.jpg', 'El laberint burocràtic dels joves migrants', 
'Aquest reportatge escrit per Laura Jiménez forma part del projecte “D’infància en perill a infància perillosa”. L’article va ser publicat al diari Ara el 05 de març de 2020.
El sistema d’acollida al qual suposadament s’incorporen els menors que arriben de països com el Marroc s’ha convertit en una trampa burocràtica sota 
el paraigua de la llei d’estrangeria espanyola. La consideració d’estrangers i migrants dels nois ha ajudat a crear un circuit paral·lel, diferent 
del que segueixen altres nens atesos pels serveis socials a les comunitats autònomes.');

insert into child_migration_articles (image, headline, paragraph)
values ('http://www.sosracisme.org/wp-content/uploads/2020/05/PORTADA-Z1002276-1024x683.jpg', 'Les fronteres del sistema d’acollida de menors', 
'Aquest reportatge escrit per Laura Jiménez forma part del projecte “D’infància en perill a infància perillosa”. L’article va ser publicat al diari Ara el 04 de març de 2020.

El port de Melilla és una frontera dins de la ciutat fronterera. Esportistes matiners recorren l’espatllera que s’eleva sobre el dic nord. 
L’accés està fortificat. Una càmera de seguretat enregistra qualsevol moviment al mirador de l’entrada. La zona, abans de pesca i passeig, 
és un punt calent per a les forces de seguretat. La suposada raó és la presència de joves marroquins, molts d’ells menors, que pul·lulen per 
allà, especialment de nit, amb la intenció d’accedir al port i abordar algun dels tràilers amb mercaderia que van cap a la Península.');


create table if not exists child_migration_news(
id serial primary key,
fecha timestamp default current_timestamp,
image text not null,
headline text not null,
paragraph text not null
);

insert into child_migration_news (image, headline, paragraph)
values ('http://www.sosracisme.org/wp-content/uploads/2020/05/Imatge-exterior-centre-acollida-Lleida.jpg', 'Les patrulles veïnals són conseqüència 
del sistema opressor contra la infància migrant', 'En els últims dos anys hem vist com veïns i veïnes de diversos municipis de Catalunya surten als 
carrers per protestar, moltes vegades amb agressions verbals i físiques, en contra de la presència de menors migrants, a qui culpen de la criminalitat 
i de la suposada escalada d’inseguretat als seus barris.');

insert into child_migration_news (image, headline, paragraph)
values ('http://www.sosracisme.org/wp-content/uploads/2020/05/1.png', 'Enfocament i tractament del projecte “De infancia en peligro a infancia 
peligrosa”', 'Los niños y jóvenes migrantes no suelen ser considerados niños ni jóvenes por los países de destino a los que migran en Europa. Si 
fueran considerados de tal manera, la forma en que serían recibidos y tratados sería radicalmente otra.');

insert into child_migration_news (image, headline, paragraph)
values ('http://www.sosracisme.org/wp-content/uploads/2020/05/Untitled-design.png', '¿Con qué se encuentran los niños solos y migrados que llegan 
a España?', 'SOLOS

¿Con qué se encuentran los niños solos y migrados que llegan a España? Con un sistema frío y burocrático que los deshumaniza y discrimina. Este 
proyecto, que se desarrolla entre Melilla, Marruecos y Barcelona, muestra imágenes de los objetos y espacios que dañan sus mentes y sus cuerpos. 
Para las autoridades, los niños son un número de serie.');

insert into child_migration_news (image, headline, paragraph)
values ('http://www.sosracisme.org/wp-content/uploads/2020/05/Rebedor-pis-tutelat-majors-anys.jpg', 'El laberint burocràtic dels joves migrants', 
'Aquest reportatge escrit per Laura Jiménez forma part del projecte “D’infància en perill a infància perillosa”. L’article va ser publicat al diari Ara el 05 de març de 2020.
El sistema d’acollida al qual suposadament s’incorporen els menors que arriben de països com el Marroc s’ha convertit en una trampa burocràtica sota 
el paraigua de la llei d’estrangeria espanyola. La consideració d’estrangers i migrants dels nois ha ajudat a crear un circuit paral·lel, diferent 
del que segueixen altres nens atesos pels serveis socials a les comunitats autònomes.');

insert into child_migration_news (image, headline, paragraph)
values ('http://www.sosracisme.org/wp-content/uploads/2019/10/PlacaCineMIgrante-1024x1024.jpg', 'D’infància en perill a infància perillosa: Xerrada 
al Festival CineMigrante', 'El proper dissabte 05 de octubre participarem a la 6a edició de la mostra internacional del festival de CineMigrante, 
presentant un avanç del projecte “D‘infància en perill a infància perillosa“ que actualment s’està desenvolupant gràcies a la Beca DevReporter que 
ens ha atorgat La Fede per mitjà del projecte europeu Frame, Voice, Report!.');

insert into child_migration_news (image, headline, paragraph)
values ('http://www.sosracisme.org/wp-content/uploads/2019/08/mani-Estiu-Venda-al-carrer-1024x682.jpeg', 'COMUNICAT: A Barcelona la “seguretat” 
atempta contra la dignitat de les persones', 'L’impacte de la política municipal de Barcelona a altres espais polítics o socials fa necessari que 
ens centrem amb què està passant a la ciutat en relació a la seguretat. I com ja és habitual a la capital catalana la campanya d’estiu ve 
acompanyada per actuacions que alimenten el racisme institucional i institucionalitzat d’un consistori que defensa un model de seguretat que 
no respecta, ni protegeix ni garanteix els drets de les veïnes i els veïns.');

insert into child_migration_news (image, headline, paragraph)
values ('http://www.sosracisme.org/wp-content/uploads/2020/02/D%E2%80%99inf%C3%A0ncia-en-perill-a-inf%C3%A0ncia-perillosa.png', 'D’infància en perill 
a infància perillosa: Presentació del treball periodístic', 'SOS Racisme Catalunya, l’espai Did L3onf i la cooperativa IACTA,us convidem a l’acte 
“D’nfància en perill a infància perillosa“, on es presentarà un treball periodístic que aborda les polítiques del racisme institucional i 
els seus processos de criminalització que continuen definint de manera vertebral els itineraris de la infància i de l’adolescència migrant. 
El projecte elaborat per la periodista Laura Jiménez, el fotoperiodista José Colón i la documentalista Hajar Boujtat, cerca un canvi de mirada 
mediàtica que entengui el funcionament d’un sistema migratori i de protecció, llarg i articulat, que no sol considerar als menors migrants com a 
nens ni joves.');

insert into child_migration_news (image, headline, paragraph)
values ('http://www.sosracisme.org/wp-content/uploads/2020/05/PORTADA-Z1002276-1024x683.jpg', 'Les fronteres del sistema d’acollida de menors', 
'Aquest reportatge escrit per Laura Jiménez forma part del projecte “D’infància en perill a infància perillosa”. L’article va ser publicat al diari Ara el 04 de març de 2020.

El port de Melilla és una frontera dins de la ciutat fronterera. Esportistes matiners recorren l’espatllera que s’eleva sobre el dic nord. L’accés 
està fortificat. Una càmera de seguretat enregistra qualsevol moviment al mirador de l’entrada. La zona, abans de pesca i passeig, és un punt calent 
per a les forces de seguretat. La suposada raó és la presència de joves marroquins, molts d’ells menors, que pul·lulen per allà, especialment de nit, 
amb la intenció d’accedir al port i abordar algun dels tràilers amb mercaderia que van cap a la Península.');

--perfil racial
create table if not exists racial_profiling_news(
id serial primary key,
fecha timestamp default current_timestamp,
image text not null,
headline text not null,
paragraph text not null
);

insert into racial_profiling_news (image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2021/01/Wubi-e1611735886690.jpeg', '[Actualització] Suspesa la roda de reconeixement als 
Mossos d’Esquadra investigats per una agressió racista', 'La roda de reconeixement dels sis agents de Mossos d’Esquadra investigats per presumptes 
delictes racistes, assenyalada per a demà, dia 28 de gener, ha estat suspesa amb un avís de menys de 24 hores.

Dilluns passat, 25 de gener, havia estat desestimada la petició de la defensa en la qual els agents haurien de realitzar la roda amb la cara 
coberta. No obstant això, avui, sobre les 13h, el Tribunal Superior de Justícia de Catalunya va publicar una nota informant que la defensa havia 
interposat un recurs d’apel·lació. Com a conseqüència, el jutge ha optat per anul·lar la roda a l’espera de la decisió de l’Audiència Provincial.');

insert into racial_profiling_news (image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2021/01/Wubi-e1611735886690.jpeg', 'Els agents identificats per una agressió racista es 
sotmetran a una roda de reconeixement', 'Aquest dijous, 28 de gener a les 10h, al Jutjat de Manresa, es farà la roda de reconeixement dels sis 
agents de l’Àrea de Recursos Operatius (ARRO) investigats per presumptes delictes contra la integritat moral, tortures i lesions amb una motivació 
racista, comesos contra un jove de 20 anys el 19 de gener de 2019 a Sant Feliu de Sassera (Bages).');

insert into racial_profiling_news (image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2020/10/photo_2020-10-13_12-52-34-1024x1024.jpg', 'Mesa-debate: Perfilando a la policía. 
Reflexiones entorno a las identificaciones policiales racistas masivas.', 'En el marco de la 7ª edición de Cinemigrante Barcelona organizamos 
una mesa debate en formato virtual sobre las identificaciones racistas de la policía.

“La perfilación racial es una de las manifestaciones de racismo institucional más silenciadas que existen. Cuando hablamos de perfilación 
racial nos referimos a una conducta cotidiana del organismo policial y no a situaciones aisladas');

insert into racial_profiling_news (image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2020/12/Arro-Mossos-1024x578.jpg', 'Els sis mossos investigats per una agressió racista al 
Bages sol·liciten que se’ls practiqui la roda de reconeixement amb la cara coberta', 'Després de la denúncia interposada el febrer de 2019 per 
un jove contra sis antiavalots de la unitat ARRO de Manresa, per presumptes delictes contra la integritat moral, tortures i lesions amb una 
motivació racista, s’inicià un procediment per investigar els agents que continua obert.');

create table if not exists racial_profiling_stories(
id serial primary key,
fecha timestamp default current_timestamp,
video text not null,
headline text not null,
paragraph text not null
);

insert into racial_profiling_stories (video, headline, paragraph)
values('https://www.youtube.com/embed/HoDEFnsqQNs', '“Van demanar disculpes, però no a mi, sinó al meu pare”', 
'En Marc va ser identificat per la Guàrdia Urbana al centre de Barcelona quan anava acompanyat del seu pare, que és blanc. Quan el pare va 
reclamar als agents el motiu de l’aturada, aquests no van saber què respondre i van acabar demanant disculpes, però no al Marc, sinó al seu 
pare. Per ell, les identificacions racistes provoquen una actitud d’estar a la defensiva. A nivell identitari, poden crear una sensació d’impotència 
i desarrelament. Estar informat sobre la il·legalitat de les identificacions racials és per en Marc la primera eina per evidenciar-les.');

insert into racial_profiling_stories (video, headline, paragraph)
values('https://www.youtube.com/embed/Zb1RiNmXExM', '“Com més preguntava el perquè, més embogien”', 'L’Eduard va ser aturat per la policia nacional 
a l’estació d’autobusos de Castelló. Quatre agents el van arraconar i el van registrar, obligant-lo a treure tot el que tenia a les butxaques, mentre 
li feien preguntes intimidatòries com “què fas aquí” o “on vas”. Va explicar als agents que tenia nacionalitat espanyola, ja que era fill adoptat 
d’origen dominicà i pares catalans. Els agents no van deixar de sospitar d’ell fins que van comprovar la seva identitat.');

insert into racial_profiling_stories (video, headline, paragraph)
values('https://www.youtube.com/embed/IBusevLG_tk', '“Si no tenen motius, que no ens aturin”', 'En Moha ha perdut el compte de les vegades que l’han 
parat al llarg de la seva curta vida. Unes 10, diu, en el que portem de 2018. És incapaç de recordar-les totes perquè que el pari la policia és un 
fet tant habitual com que li demanin quina hora és. El que sí sap és que les aturades per #perfilètnic li han esguerrat el dia en què va aprobar 
el carnet de conduir, li han fet perdre un tren, l’han deixat en evidència davant dels amics del seu pare i han fet que el dependent del supermercat 
desconfiï d’ell perquè “alguna cosa haurà fet” si el paren tant.');

insert into racial_profiling_stories (video, headline, paragraph)
values('https://www.youtube.com/embed/RcHoT-4sSPw', '“Estic fart de viure perseguit”', 'Ngoy Ngoma és coordinador del projecte AfroDiccionario i 
membre de l’equip d’implementació del Decenni Afrodescendent a Espanya. Ha viscut a Madrid pràcticament tota la seva vida, però això no l’eximeix 
de sentir-se controlat, assetjat i perseguit per la policia en base al seu color de pell. En aquest vídeo explica una de les identificacions 
policials que ha patit, en la qual, tot i haver-se identificat correctament, va acabar detingut i acusat de desobediència. Assegura que les 
principals conseqüències de trobades incòmodes i injustes com aquesta amb la policia són la por, la desconfiança i la inseguretat.');

insert into racial_profiling_stories (video, headline, paragraph)
values('https://www.youtube.com/embed/XuL7OqmQXlc', '“Si callem, ningú no ens tindrà en compte”', 'Sara (nom fictici) viatjava a Londres amb 
els seu pare una setmana després d’haver adquirit la nacionalitat espanyola. Estaven molt emocionats fins que, a la cua per embarcar a l’avió, 
després d’haver passat tots els controls de seguretat sense problemes, les hostesses del vol de Ryanair els van aturar i van demanar-los 
documentació més enllà del passaport, com ara l’adreça del seu domicili o el número de compte bancària.');

insert into racial_profiling_stories (video, headline, paragraph)
values('https://www.youtube.com/embed/i0DB8018sZ0', '“Enséñame la mochila. Das con el perfil”', 'En Sergi (nom fictici) explica com es va desenvolupar 
l’última de les moltes identificacions per perfil ètnic que ha patit al llarg de la seva vida. Entre altres coses, ressalta la importància 
d’aprendre a defensar els drets d’un mateix sense posar-se en perill i de denunciar que “donar amb el perfil” no és motiu suficient per estar 
permanentment exposat a ser aturat per la policia a la via pública.');

insert into racial_profiling_stories (video, headline, paragraph)
values('https://www.youtube.com/embed/5hPMcmN9y3o', '“Pel meu color de pell, l’Estat presumeix que sóc delinqüent”', 'Isabelle i Esther Mamadou 
formen part de l’equip d’implementació del Deceni Internacional Afrodescendent a Espanya. Elles han sigut les primeres d’Espanya en denunciar 
un cas de discriminació racista davant el Grup d’Experts sobre Afrodescendents de l’ONU. L’Esther admet estar farta i molesta pel fet que l’Estat 
presumeixi que, pel seu color de pell, és delinqüent o es troba en una situació administrativa irregular i, en conseqüència, la pari constantment 
de forma indiscriminada. L’Isabelle sent por i desconfia de les forces de l’ordre.');

insert into racial_profiling_stories (video, headline, paragraph)
values('https://www.youtube.com/embed/X0QHZAAE82o', '“Poden venir en qualsevol moment a identificar-me”', 'En Toni (nom fictici) estava descansant 
assegut a un banc després d’anar al mercat amb la seva parella, com fa quasi cada divendres. Se li van apropar dos homes de forma intimidant, 
recolzant els peus sobre el banc on ell era. Van començar a parlar amb ell en un to amenaçant: “¿Qué haces aquí sentado?¿Quién te ha dado permiso? 
Negro, si no eres nada ni nadie, así que escúchame: estoy harto de los negros como tú”.');

insert into racial_profiling_stories (video, headline, paragraph)
values('https://www.youtube.com/embed/gCiDlAHYuZU', 'Fins als ous de les parades policials racistes', 'Manu (nom fictici) va ser aturat a l’entrada 
de la parada de metro de Santa Eulàlia, a l’Hospitalet. Malgrat haver-se identificat des del primer moment, els quatre Mossos d’Esquadra que 
estaven efectuant tasques de “prevenció del delicte”, van voler escorcollar-lo. Ell va sol·licitar anar a comissaria però els agents no li ho van 
concedir. Aleshores, va decidir despullar-se i entregar la roba als agents en senyal de protesta.');

insert into racial_profiling_stories (video, headline, paragraph)
values('https://www.youtube.com/embed/EbI1uOMgE7Y', '“¿A ti qué te parece? A un alemán no lo voy a identificar”', 'Que les identificacions 
policials basades en el color de la pell o l’ètnia siguin una pràctica comuna, no vol dir que siguin legals. En Shan es va sentir discriminat 
i criminalitzat quan un agent de la Policía Nacional li va demanar els papers sense motiu aparent. I convençut que estava vulnerant els seus 
drets, va denunciar-ho. En aquests moments el seu cas es troba davant el Tribunal Europeu de Drets Humans.');

--odio racista

create table if not exists racial_hatred_news(
id serial primary key,
fecha timestamp default current_timestamp,
image text not null,
headline text not null,
paragraph text not null
);

insert into racial_hatred_news (image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2021/07/photo_2021-07-01_12-00-03-1024x320.jpg', 'Projecte Babi', 'Construir aliances, fomentar 
xarxes i crear una caixa d’eines que complementin i aportin a la lluita de col·lectives antiracista. Aquests són els objectius que pretenem aconseguir 
amb el projecte Babi, que va començar el novembre de 2020 i tindrà una durada de 24 mesos.');

insert into racial_hatred_news (image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2021/03/Captura-de-pantalla-de-2021-03-25-09-37-30.png', 'Nous recursos per l’acompanyament i la 
reparació del dany', 'En col·laboració amb l’Institut de Drets Humans de Catalunya hem elaborat una guia per a la incorporació dels enfocaments 
psicosocial i restauratiu en els serveis d’acompanyament a víctimes d’incidents i delictes d’odi i discriminació.');

insert into racial_hatred_news (image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2020/10/Pintades1-500x500.png', 'Què fer si trobes una pintada racista al teu municipi?', 
'Les mostres d’odi racista són part de les experiències històriques de despulla, violència i discriminació racial. Avui són mantingudes per un 
sistema de polítiques governamentals, institucionals i lògiques racistes, emparades per la llei. Per tant, el racisme mai es redueix a una 
expressió d’odi, ni el seu origen es troba en una acció individual.');

insert into racial_hatred_news (image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2020/08/cartel2.jpg', '7 idees clau sobre discurs d’odi racista', 'No et marquis gols en pròpia 
porta amb el discurs d’odi! Des dels col·lectius i activistes anti-racistes és imprescindible desmitificar algunes idees sobre els discursos d’odi 
racistes que no ajuden a entendre les dimensions polítiques i estructurals dels discursos/delictes a l’hora de fer-hi front. A continuació se’n 
poden trobar alguns exemples:');

insert into racial_hatred_news (image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2020/04/justicia-1024x575.jpg', 'La invisibilización del racismo en el sistema judicial', 
'En la pràctica del Servei d’Atenció i Denúncia (SAiD), on exercim l’acusació particular davant de casos de racisme, comprovem que no es 
reconeixen com a delictes d’odi situacions que nosaltres sí que identifiquem com a tals. El motiu principal per a no seguir un procés de 
denúncia és la manca de confiança en el sistema: pensen que no servirà per a res i tenen por. Ens preocupa la invisibilització i normalització 
del racisme institucional. A continuació publiquem un article Lorena Antón Garcia, advocada del SAiD, un article que forma part de l’informe 2019: 
InVisibles. L’estat del racisme a Catalunya, sobre la invisibilització del racisme en el sistema judicial.');

insert into racial_hatred_news (image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2020/01/Was.png', '“Words Are Stones”: les narratives del discurs polític racista', 'El concepte 
de “discurs polític racista” s’utilitza per referir-se a narratives discriminatòries, cada cop més instal·lades en la arena política de gairebé 
tots els països europeus.

I en gairebé tots els països europeus, les persones racialitzades son un dels principals objectius (si no el principal) d’aquestes narratives.');

insert into racial_hatred_news (image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2019/12/relats-desembre-01-1024x683.jpg', '#RelatsReals: Les xarxes socials, una via per al 
racisme', 'La nova entrega de la sèrie Relats Reals, que publiquem en col·laboració amb la Directa, reconstrueix l’episodi viscut per Naima. 
Juntament amb una amiga seva va viure un episodi d’atacs racistes després que una pàgina pengés una foto de les dues durant una de les protestes 
postsentència. Per Alicia Rodríguez.');

insert into racial_hatred_news (image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2019/10/MedioMalcolm.jpeg', 'Quin paper juga el periodisme ètic?', 'Marilda Sueiras, 
membre del Consell de SOS Racisme i advocada del Servei d’Atenció i Denúncia de SOS Racisme, reflexiona sobre un periodisme ètic que prengui 
consciència del seu paper en la reproducció del racisme, i en el treball de les institucions que han de garantir-lo. L’article va ser publicat 
al diari El Quinze de Público, publicació quinzenal en paper del diari Público, el 15 de octubre de 2019.');

create table if not exists racial_hatred_stories(
id serial primary key,
fecha timestamp default current_timestamp,
image text not null,
headline text not null,
paragraph text not null
);

insert into racial_hatred_stories (image, headline, paragraph)
values ('https://www.youtube.com/embed/59paJicGGvI', 'Narratives alternatives', 'L’odi als discursos on-line i off-line està creixent exponencialment. 
Com podem contrarestar-ho? Es pot construir un discurs alternatiu des d’un punt de vista constructiu, des dels drets humans? Quina és la força real 
de les narratives alternatives contra l’odi? Al voltant d’aquestes idees van treballar les persones participants a la Jornada #AixòNOésodi. Al vídeo 
recollim la seva experiència, propostes i opinions.');

insert into racial_hatred_stories (image, headline, paragraph)
values('https://www.youtube.com/embed/WrJ7eh1LrUo', 'La història de Mohamed', 'Mohamed va rebre insults racistes i amenaces de mort a través del 
seu compte de Twitter. Tot i les dificultats va decidir denunciar-ho a la policia, conscient de la importància de la denúncia a la lluita contra 
el discurs i els delictes d’odi.');

insert into racial_hatred_stories (image, headline, paragraph)
values('https://www.youtube.com/embed/emiInPq-crk', 'La història de Naima', 'Naima va estar vivint a Lleida 19 anys abans de mudar-se a un altre 
barri amb la seva filla. Des d’aleshores, va començar a patir assetjament per un grup de persones, especialment homes clients d’un bar a prop de 
casa seva. Els insults racistes i sexistes que li proferien li van causar problemes psicològics greus com estrés i depressió. A més a més, les 
agressions verbals afectaven la seva filla, que va patir canvis de comportament a l’escola.');

insert into racial_hatred_stories (image, headline, paragraph)
values('https://www.youtube.com/embed/N-RwMzj-bRo', 'La història de l’Òscar', 'Òscar va estar a punt de perdre el seu ull després de ser 
víctima d’un delicte d’odi. “Ara tinc por, però no sóc negatiu. Tinc l’esperança que la meva vida millori. Vull denunciar-ho i donar a 
conèixer el que va passar pels mitjans que sigui necessari. Amb una mica de sort aquests atacs no es repetiran mai més”.');

-- esto es racismo

create table if not exists this_is_racism_actions(
id serial primary key,
fecha timestamp default current_timestamp,
image text not null,
headline text not null,
paragraph text not null
);

insert into this_is_racism_actions (image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2019/05/IMG-20190512-WA0025-1024x768.jpg', 'Discurs polític racista', 'Concurs: “Quina persona o partit ha dit o ha fet…?”');

insert into this_is_racism_actions (image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2018/05/dRETADMISSIÓ_mansentrada.png', 'El racisme surt de festa', 'Sèrie de microrelats sobre l’aplicació racista del dret d’admissió');

insert into this_is_racism_actions (image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2017/10/SAM_4933-e1533828018559-768x1024.jpg', 'Canvia de pell', 'Descobrim la islamofòbia quotidiana a través de les ulleres de realitat virtual');

insert into this_is_racism_actions (image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2016/01/esclavitudsincomillas-1024x768.jpg', 'Esclavitud sin Comillas', 'Acció fotogràfica per denunciar l’explotació laboral al s. XXI');

insert into this_is_racism_actions (image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2017/06/CapturaVídeo_extraña.png', 'Experiment social amb càmera oculta', 'Vianants reaccionen davant d’una discriminació racista');

create table if not exists this_is_racism_reflexions(
id serial primary key,
fecha timestamp default current_timestamp,
image text not null,
headline text not null,
paragraph text not null
);

insert into this_is_racism_reflexions (image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2021/03/IG-vermell-e1617045514520-1024x576.jpg', 'Concurs de fotografia “Això és Racisme. Denunciem amb força”',
'El grup d’activistes d’Això és Racisme de l’organització SOS Racisme Catalunya amb domicili fiscal a Rambla de Santa Mònica, 10, 1a planta, 08002 Barcelona i CIF G58958323, organitza aquest primer concurs de fotografia anomenat “Això és Racisme. Denunciem amb força” amb la finalitat de visibilitzar el racisme estructural.');

insert into this_is_racism_reflexions (image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2011/11/antirracista-perfil-e1574078979620.jpg', 'Reunió informativa per a noves activistes', 
'Un cop al mes fem reunions informatives amb les persones interessades a donar suport a SOS Racisme per explicar-vos millor qui som, què fem i com es 
pot col·laborar.

Les reunions duren uns 45 minuts i se celebren a la seu de SOS Racisme: Rambla Santa Mònica, 10 1ª planta. Metro: L3 Drassanes. La propera i la 
primera d’aquest any serà aquest dijous 23/01 a les 18.30h.');

insert into this_is_racism_reflexions (image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2019/12/11a-Polifa-Discurs-pol%C3%ADtic-FB-1024x576.png', 'El blackface com a tradició 
cultural racista – 13ª polifacètica', 'El blackface és una pràctica de representació racista que té lloc a diverses “festivitats” i tradicions 
angloeuropees, des del “Black Pete” als Països Baixos, els patges d’Alcoi o el Rei Baltasar. Tot i ser una pràctica denunciada per col·lectius 
i comunitats negres i migrades, encara avui dia no és estrany trobar-se amb persones blanques pintant-se la cara amb tinta negra.');

insert into this_is_racism_reflexions (image, headline, paragraph)
values('http://www.sosracisme.org/wp-content/uploads/2019/05/IMG_20190323_181539-1024x768.jpg', 'Reunió informativa per a noves activistes', 
'Un cop al mes fem reunions informatives amb les persones interessades a donar suport a SOS Racisme per explicar-vos millor qui som, què fem i 
com es pot col·laborar.

Les reunions duren uns 45 minuts i se celebren a la seu de SOS Racisme: Rambla Santa Mònica, 10 1ª planta. Metro: L3 Drassanes. La propera 
serà aquest dijous 28/11 a les 18h.');



create table if not exists this_is_racism_videos(
id serial primary key,
fecha timestamp default current_timestamp,
video text not null,
headline text not null,
paragraph text not null
);

insert into this_is_racism_videos (video, headline, paragraph)
values('https://www.youtube.com/embed/PnLMMHhFb9M', 'Agresión por parte de un vecino a un grupo de jóvenes migrantes. #AixòésRacisme', '¡Visibiliza, 
denuncia, actúa! Ignorar el racismo ayuda a perpertuarlo. Campaña de denuncia elaborado por el grupo de activistas Això és racisme. #ConfinaElracismo 
#DenunciaElRacismo #QueSeVeaElRacismo');

insert into this_is_racism_videos (video, headline, paragraph)
values('https://www.youtube.com/embed/5Wol70nJ5zw', '¿Sabes identificar el discurso político racista? Municipales #26M #AixòésRacisme', '“¿Qué persona 
o partido ha dicho o ha hecho…?” con este concurso, el grupo de trabajo #Aixoesracisme sale a la calle para descubrir si los vecinos y las vecinas 
de Barcelona conocen el discurso político de los partidos, a menudo racista. Tal y como se ve en el vídeo, el discurso racista y la práctica política 
van de la mano, y no incumben sólo a partidos conservadores o “de derechas”, sino que es una realidad transversal.');

insert into this_is_racism_videos (video, headline, paragraph)
values('https://www.youtube.com/embed/vZugFMn7Xd8', 'Tu també tens els mateixos problemes per sortir de festa? #elracismesurtdefesta', 
'Les excuses són diverses, però la causa sempre és la mateixa: criteris racistes a l’hora d’aplicar el dret d’admissió. Les denúncies 
per discriminació en l’accés a locals d’oci no paren de crèixer i ni els jutjats ni les administracions donen solucions. Per aquest motiu, 
el grup d’activistes #AixòésRacisme engeguem la campanya #elracismesurtdefesta, una sèrie de cinc microrelats que mostren discriminacions 
habituals en l’oci nocturn.');

insert into this_is_racism_videos (video, headline, paragraph)
values('https://www.youtube.com/embed/B-2-lhat1CQ', '“El trabajo temporal es una falta de respeto al ser humano” Esclavitud Sin Comillas 
#AixòésRacisme', 'Testimonio en el marco de la acción #EsclavitudSinComillas, que busca visibilizar como en pleno siglo XXI, en España, 
la Ley de Extranjería y el racismo institucional permiten la explotación laboral de personas en beneficio del sistema 
capitalista-colonialista-patriarcal.');

--formación

create table if not exists training_courses(
id serial primary key,
fecha timestamp default current_timestamp,
pdf text not null,
headline text not null,
information text not null
);

insert into training_courses (pdf, headline, information)
values ('http://www.sosracisme.org/wp-content/uploads/2021/05/CAT%C3%81LOGO_CENTROS_ESCOLARES-V2.pdf', 'Tallers i sessions formatives per a joves', 
'Feu clic al botó per descarregar el catàleg. Per ampliar informació escriure a: formacio@sosracisme.org');

insert into training_courses (pdf, headline, information)
values ('http://www.sosracisme.org/wp-content/uploads/2021/05/CAT%C3%81LOGO_INFANTIL-V2.pdf', 'Tallers i sessions formatives per a infants', 'Feu clic al botó per descarregar el catàleg. Per ampliar informació escriure a: formacio@sosracisme.org');

insert into training_courses (pdf, headline, information)
values ('http://www.sosracisme.org/wp-content/uploads/2021/05/CATALOGO_PROFESIONALES-V2.pdf', 'Tallers formatives per a professionals i públic adult', 'Feu clic al botó per descarregar el catàleg. Per ampliar informació escriure a: formacio@sosracisme.org');

insert into training_courses (pdf, headline, information)
values ('http://www.sosracisme.org/tallers-gratuits-per-a-collectius-travessats-pel-racisme-del-servei-datencio-i-denuncia', 'Tallers específics del SAiD per a col·lectius', 'Tallers per a col·lectius travessats pel racisme del SAiD. Per ampliar informació escriure a: formacio@sosracisme.org');

insert into training_courses (pdf, headline, information)
values ('http://www.sosracisme.org/activitats-a-barcelona-gratuites', 'Activitats Antirumors a Barcelona', 'Els centres educatius de Barcelona poden accedir de forma gratuïta a les nostres activitats a través del Catàleg d’Activitats Antirumors.');


--agenda

create table if not exists schedule_activities(
id serial primary key,
fecha timestamp default current_timestamp,
image text not null,
headline text not null,
paragraph text not null,
scheduled_for date not null
);

insert into schedule_activities (image, headline, paragraph, scheduled_for)
values ('http://www.sosracisme.org/wp-content/uploads/2021/06/ISLAMOFOBIA-INSTITUCIONAL-Y-SECURITIZACI%C3%93N4-1024x1024.png', 
'Presentació de l’informe: Islamofòbia institucional i securització', 'Presentació de l’informe “Islamòfobia institucional i securització”. 
Amb les intervencions de:

Salma Amazian – Autora

Aurora Ali – Presidenta de l’Asociació Musulmana de Drets Humans

Ainhoa Nadia Douhaibi – Investigadora

Mohamed Said Badaoui – Activista social

 

La presentació serà en línia, cal una inscripció prèvia a través d’aquest link: www.mub.me/iinstitucional', '2021-06-06');

insert into schedule_activities (image, headline, paragraph, scheduled_for)
values ('http://www.sosracisme.org/wp-content/uploads/2021/01/sin-mano_negro-transparente-1024x469.png', 'Assemblea General Ordinària (AGO) 
de SOS Racisme', 'El proper dijous 15 d’abril celebrem l’Assemblea General Ordinària 2021 (AGO) de SOS Racisme. Com bé sabeu, aquest és un 
espai formal associatiu, per compartir i valorar amb la base social de l’entitat els projectes i iniciatives dutes a terme l’any passat i 
plantejar els reptes dels pròxims mesos i és una oportunitat per trobar-nos i compartir. És molt important poder comptar amb la presència 
dels socis, sòcies i activistes que formeu part de SOS Racisme. A banda de ser un espai de revisió i projecció, es presentarà el Pla 
Estratègic 2021-2023.', '2020-04-15');

insert into schedule_activities (image, headline, paragraph, scheduled_for)
values ('http://www.sosracisme.org/wp-content/uploads/2020/12/noves-activistes-1024x576.png', 'Reunió informativa per a noves activistes', 'Un cop 
al mes fem reunions informatives amb les persones interessades a donar suport a SOS Racisme per explicar-vos millor qui som, què fem i com es 
pot col·laborar. Les reunions duren uns 45 minuts.

Ens reunirem dimarts 30/03 a les 18h.

Si voleu participar, envieu-nos un correu per confirmar a planificacio@sosracisme.org', '2021-03-30');

insert into schedule_activities (image, headline, paragraph, scheduled_for)
values ('http://www.sosracisme.org/wp-content/uploads/2021/03/Presentaci%C3%B3-de-linforme-anual-672x378.png', 'Presentació de l’informe 2020. 
L’Estat del Racisme a Catalunya', 'Des de l’any 2009 publiquem l’informe «L’Estat del Racisme a Catalunya», un document d’anàlisi i denúncia de 
les diverses causes, manifestacions i situacions de racisme que es desenvolupen a Catalunya. Aquest document únic a Catalunya recull l’estudi 
dels casos de racisme atesos al Servei d’Atenció i Denúncia (SAiD) el 2020. No pretenem fer un recull de totes les situacions de racisme que 
succeeixen a Catalunya, ja que malauradament n’hi ha moltes més. La intenció és poder compartir aquestes reflexions i que les nostres dades 
serveixin com a eina de denúncia i incidència als col·lectius, les entitats i les persones que lluiten diàriament contra el racisme.', '2021-03-18');

insert into schedule_activities (image, headline, paragraph, scheduled_for)
values ('http://www.sosracisme.org/wp-content/uploads/2021/02/Webinar-programa-cat-672x950.jpg', 'Estem reparant el dany? Justícia i pràctiques 
restauratives en l’abordatge de 
casos d’odi i discriminació.', 'L’Institut de Drets Humans de Catalunya i SOS Racisme Catalunya organitzem, dues sessions per a reflexionar 
sobre com podem millorar l’acompanyament que estem oferint a les víctimes d’incidents i delictes d’odi i discriminació.

En la primera, parlarem de justícia i pràctiques restauratives, introduint-les com a model de justícia, enfocament de treball i eines 
d’intervenció, així com de les aplicacions pràctiques que hi ha a Europa davant de delictes d’odi i discriminació –especialment, però 
no només, en relació al col·lectiu LGTBQI-, i de l’experiència que tenim a Catalunya.', '2021-03-09');

insert into schedule_activities (image, headline, paragraph, scheduled_for)
values ('http://www.sosracisme.org/wp-content/uploads/2020/12/noves-activistes-1024x576.png', 'Reunió informativa per a noves activistes', 'Un cop al mes fem 
reunions informatives amb les persones interessades a donar suport a SOS Racisme per explicar-vos millor qui som, què fem i com es pot 
col·laborar. Les reunions duren uns 45 minuts.

Ens reunirem dimarts 23/02 a les 18h.

Si voleu participar, envieu-nos un correu per confirmar a planificacio@sosracisme.org', '2021-02-23');

insert into schedule_activities (image, headline, paragraph, scheduled_for)
values ('http://www.sosracisme.org/wp-content/uploads/2020/12/FINALCARTEL-2-1024x724.jpg', 'Teatre: “Pareu de Parar-me” Cía. No es país para negras', 'Presentem l’obra de teatre: Pareu de Parar-me de la Cía. No es país para negras.

Per cada persona blanca i/o amb nacionalitat espanyola se n’aturen més de 7 persones racialitzades i/o amb nacionalitat estrangera a 
Catalunya. Les identificacions per perfil racial són la mostra del racisme institucional i policial més bàsic i quotidià. Quan 
la seguretat és l’excusa per coartar drets i llibertats.', '2021-01-06');

insert into schedule_activities (image, headline, paragraph, scheduled_for)
values ('http://www.sosracisme.org/wp-content/uploads/2021/02/Webinar-programa-cat-672x950.jpg', 'Reunió informativa per a noves activistes', 'Un cop al mes fem reunions informatives 
amb les persones interessades a donar suport a SOS Racisme per explicar-vos 
millor qui som, què fem i com es pot col·laborar. Les reunions duren uns 45 minuts per videoconferència.

Ens reunirem dimarts 19/01 a les 18h.

Si voleu participar, envieu-nos un correu per confirmar a planificacio@sosracisme.org', '2021-01-19');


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


create table if not exists collaborators(
	id serial primary key,
	radio_input real not null,
	name_and_surname text not null,
	person_id text not null,
	city text not null,
	email text not null,
	phone_number text not null
);

select * from collaborators c ;

create table if not exists contacts(
	id serial primary key,
	name text not null,
	email text not null,
	message text not null
);

select * from contacts c ;

create table if not exists denunciations(
	id serial primary key,
	name text not null,
	email text not null,
	subject text not null,
	message text not null
);

select * from denunciations d ;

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

select * from newsletter;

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

select * from associate;