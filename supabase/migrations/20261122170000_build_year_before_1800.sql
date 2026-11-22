-- Tillåt hus och delålder före 1800. 1200 stoppar fortfarande tresiffriga felskrivningar.

alter table public.property_buildings
  drop constraint if exists property_buildings_build_year_check;

alter table public.property_buildings
  add constraint property_buildings_build_year_check
  check (
    build_year is null
    or (build_year >= 1200 and build_year <= 2100)
  );

alter table public.property_parts
  drop constraint if exists property_parts_replaced_year_check;

alter table public.property_parts
  add constraint property_parts_replaced_year_check
  check (
    replaced_year is null
    or (replaced_year >= 1200 and replaced_year <= 2100)
  );
