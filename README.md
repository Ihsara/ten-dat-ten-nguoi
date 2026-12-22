# Tên đất, tên người

https://ihsara.github.io/ten-dat-ten-nguoi/

A page in Vietnamese and English about words from the languages of Vietnam's
peoples that stand in place names, such as *ea* and *đắk*, both "water". Every word
linked to a people names its published source. The page does not say who gave a
place its name.

Trang này kể về những từ trong tiếng của các dân tộc ở Việt Nam có mặt trong tên
đất, chẳng hạn “ea” và “đắk”, đều có nghĩa là nước. Mỗi từ được gắn với một dân tộc
đều có ghi nguồn đã công bố. Trang này không nói tên nào do dân tộc nào đặt. Nếu bạn
thấy chỗ nào sai hoặc còn thiếu, xin cho chúng tôi biết tại
https://github.com/Ihsara/ten-dat-ten-nguoi/issues, bằng tiếng Việt hoặc tiếng Anh.

## Corrections

Something wrong or missing? Please write to
https://github.com/Ihsara/ten-dat-ten-nguoi/issues, in Vietnamese or English. A
published source helps us most.

## Data and licences

- **OpenStreetMap:** settlements, today's province borders and the outlines of the
  Hoàng Sa and Trường Sa islands. © OpenStreetMap contributors, under the
  [Open Database License (ODbL)](https://opendatacommons.org/licenses/odbl/1-0/);
  see https://www.openstreetmap.org/copyright.
- **GeoNames** (https://www.geonames.org): names of rivers, streams, lakes and
  settlements, under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
  We counted them and drew shading from them.
- **geoBoundaries** (https://www.geoboundaries.org): province borders before 2025,
  public domain.
- **Natural Earth** (https://www.naturalearthdata.com): the outline of the
  mainland, public domain.
- **Words:** each quoted form names its source on the page, with the licence of
  that source.
- **Font:** Noto Sans, cut down to the signs the page uses, under the SIL Open Font
  License 1.1 (`fonts/OFL.txt`).

## How we changed the OpenStreetMap outlines

The maps contain two kinds of outline made from OpenStreetMap data. This is
everything we did to them, so that you can make them again.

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

The style sheet adds a line around the islands, which makes them a little larger still.
The numbers of names inside a province were counted in GeoNames data with the
OpenStreetMap border of the province after step 1, not cut to land.
