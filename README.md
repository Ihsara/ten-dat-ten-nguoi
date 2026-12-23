# Tên đất, tên người

https://ihsara.github.io/ten-dat-ten-nguoi/

A picture book to leaf through in the browser, in Vietnamese and English. It is about
words from the languages of Vietnam's peoples that stand in place names, such as *ea*
and *đắk*, both "water", and about nine words that begin village names. Every word
linked to a people names its published source. The book does not say who gave a
place its name.

Cuốn sách tranh này kể về những từ trong tiếng của các dân tộc ở Việt Nam có mặt trong
tên đất, chẳng hạn “ea” và “đắk”, đều có nghĩa là nước, và về chín chữ mở đầu tên làng.
Mỗi từ được gắn với một dân tộc đều có ghi nguồn đã công bố. Sách không nói tên nào do
dân tộc nào đặt. Nếu bạn thấy chỗ nào sai hoặc còn thiếu, xin cho chúng tôi biết tại
https://github.com/Ihsara/ten-dat-ten-nguoi/issues, bằng tiếng Việt hoặc tiếng Anh.

Tên làng lấy từ OpenStreetMap (bản trích ngày 29/5/2026) và GeoNames (tệp ngày
21/12/2026); cách chúng tôi chọn và gộp các tên ấy được ghi bằng tiếng Anh ở phần dưới.
Các điểm dân cư khác và ranh giới tỉnh ngày nay cũng lấy từ OpenStreetMap, qua các tệp
chúng tôi làm trước đó, bản ngày 16/6/2026; ngày của bản trích OpenStreetMap dùng cho các
tệp ấy không được ghi lại. Hình các đảo Hoàng Sa và Trường Sa tải từ OpenStreetMap ngày
8/10/2026. Dữ liệu OpenStreetMap: © OpenStreetMap contributors, theo giấy phép
[Open Database License (ODbL)](https://opendatacommons.org/licenses/odbl/1-0/); xem
https://www.openstreetmap.org/copyright. Dữ liệu GeoNames (https://www.geonames.org):
theo giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Corrections

Something wrong or missing? Please write to
https://github.com/Ihsara/ten-dat-ten-nguoi/issues, in Vietnamese or English. A
published source helps us most.

## Data and licences

- **OpenStreetMap:** village names (extract of 2026-05-29); other settlements and
  today's province borders (from files we had made earlier, in their version of 2026-06-16;
  the date of the OpenStreetMap extract behind them was not recorded); and the outlines
  of the Hoàng Sa and Trường Sa islands (fetched on 2026-10-08).
  © OpenStreetMap contributors, under the
  [Open Database License (ODbL)](https://opendatacommons.org/licenses/odbl/1-0/);
  see https://www.openstreetmap.org/copyright.
- **GeoNames** (https://www.geonames.org): names of rivers, streams, lakes and
  settlements, under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
  File of 2026-12-21. We counted them, merged the village names with those of
  OpenStreetMap, and drew the coloured areas and ribbons from them.
- **geoBoundaries** (https://www.geoboundaries.org): province borders before 2025,
  public domain.
- **Natural Earth** (https://www.naturalearthdata.com): the outline of the
  mainland, public domain.
- **Words:** each quoted form names its source in the book, with the licence of
  that source.
- **Font:** Noto Sans, cut down to the signs the book uses, under the SIL Open Font
  License 1.1 (`fonts/OFL.txt`).

## How we changed the OpenStreetMap data

The pictures use village names and two kinds of outline made from OpenStreetMap data.
This is everything we did to them, so that you can make them again.

**Village names** (an extract of Vietnam, `vietnam-latest.osm.pbf`, of 2026-05-29, and
the GeoNames file `VN.zip` of 2026-12-21):

1. Kept from OpenStreetMap: places (`place` = city, town, village, hamlet, suburb,
   quarter, neighbourhood, locality or isolated_dwelling) whose `name` begins with one of
   nine words: *bản, làng, xóm, kon, plei, thôn, buôn, bon, ấp*. Where the `name` does not,
   the first of `official_name`, `alt_name`, `name:vi` and `old_name` that does was
   taken. Administrative borders whose `name` does, of `admin_level` 8, 9, 10 or none,
   were kept too.
2. A way or a relation became one point: its `admin_centre` or `label`, or else the
   middle of its bounding box.
3. Kept from GeoNames: populated places (class P) whose name begins with one of the nine
   words, without the codes PPLW, PPLQ, PPLA and PPLA2.
4. Points outside the land of Natural Earth 1:10m, widened by 0.01 degrees, were dropped.
5. The same name close by was counted once: within 3 km inside OpenStreetMap or between
   OpenStreetMap and GeoNames, within 0.5 km inside GeoNames. Names were compared
   without accents, capitals, punctuation and leading zeros; in names of two words, *một* to *mười* were read as 1 to
   10. OpenStreetMap was taken first: places, then other names, then borders.

18,225 names are left, 4,736 of them from OpenStreetMap and 13,489 from GeoNames. Every
share is a share of these names, not of all villages. For the maps it is taken over the 40
nearest names, weighted by a bell curve with a standard deviation of 14 km; land with fewer
than 5 names within 24 km stays plain. For the ribbons it is taken by latitude, with a
standard deviation of 0.25 degrees; latitudes with fewer than 30 names within 0.25 degrees
are left out.

**Today's Đắk Lắk province** (boundary relation with `admin_level=4`):

1. Simplified with a tolerance of 0.005 degrees, about 550 m, keeping the topology;
   coordinates rounded to 4 decimals.
2. Cut to the land of Natural Earth 1:10m, because the boundary takes in sea.
3. Made smaller and then larger again by 0.01 degrees, which removes slivers thinner
   than about 2 km. The largest part was kept, its holes were filled, and it was cut
   to the same land again.
4. Projected to UTM zone 48N and rounded to 0.1 unit of the drawing, about 110 m.

**Islands of Hoàng Sa and Trường Sa** (all `natural=coastline` ways, fetched
through the Overpass API on 2026-10-08, in two boxes: 111.0 to 113.0 E, 15.6 to 17.2 N,
and 111.4 to 116.8 E, 7.3 to 11.6 N):

1. The ways that begin inside a box joined into polygons. Polygons reaching outside
   the box were dropped.
2. Simplified with a tolerance of 0.0002 degrees, about 20 m.
3. Projected to UTM zone 48N and drawn at one scale for both groups. East-west
   positions are kept; the sea between the groups is shortened.
4. Every outline widened by 0.25 % of the height of the map, about 3.6 km at that
   scale, so that the islands can be seen, then rounded to 0.1 unit of the drawing.
   They are drawn larger than they are.
5. In the nine small maps of the country each outline is widened by 1.5 units of a map 500
   units high instead, about 0.3 %, and simplified with a tolerance of 0.1 unit.

The style sheet adds a line around the islands, which makes them a little larger still.
The numbers of names inside a province were counted in GeoNames data with the
OpenStreetMap border of the province after step 1, not cut to land.
