-- Jeux d'exemple avec valeurs en tokens (facultatif, à exécuter une fois).
insert into public.docs(coll,id,data) values
('catalog','548430','{"n":"Deep Rock Galactic","tk":1430}'),('catalog','553850','{"n":"HELLDIVERS 2","tk":2290}'),
('catalog','1091500','{"n":"Cyberpunk 2077","tk":2870}'),('catalog','1145360','{"n":"Hades","tk":1190}'),
('catalog','1245620','{"n":"ELDEN RING","tk":4380}'),('catalog','1086940','{"n":"Baldur''s Gate 3","tk":4870}'),
('catalog','367520','{"n":"Hollow Knight","tk":770}'),('catalog','413150','{"n":"Stardew Valley","tk":640}'),
('catalog','105600','{"n":"Terraria","tk":520}'),('catalog','620','{"n":"Portal 2","tk":460}'),
('catalog','730','{"n":"Counter-Strike 2","tk":0}'),('catalog','570','{"n":"Dota 2","tk":0}'),
('catalog','550','{"n":"Left 4 Dead 2","tk":410}'),('catalog','1966720','{"n":"Lethal Company","tk":560}'),
('catalog','1623730','{"n":"Palworld","tk":1330}'),('catalog','814380','{"n":"Sekiro: Shadows Die Twice","tk":3140}')
on conflict (coll,id) do update set data = docs.data || excluded.data;
