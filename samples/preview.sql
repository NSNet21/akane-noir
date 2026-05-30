create table themes (
  id integer primary key,
  name text not null,
  publisher text not null,
  accent_hex text default '#ff304d',
  created_at timestamp default current_timestamp
);

insert into themes (name, publisher)
values ('Akane Noir', 'nsnet');

select name, accent_hex
from themes
where publisher = 'nsnet'
order by created_at desc;
