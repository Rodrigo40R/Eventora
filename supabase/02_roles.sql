-- Crear primero los usuarios en Authentication > Users.
update auth.users set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"rol":"administrador"}'::jsonb where email = 'admin@example.com';
update auth.users set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"rol":"invitado"}'::jsonb where email = 'invitado@example.com';
select email, raw_app_meta_data ->> 'rol' as rol from auth.users where email in ('admin@example.com','invitado@example.com');
