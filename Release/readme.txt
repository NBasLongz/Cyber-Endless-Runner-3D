CYBER ENDLESS RUNNER 3D - README

1. Yeu cau moi truong
- Trinh duyet ho tro WebGL: Google Chrome, Microsoft Edge, Firefox.
- Nen chay bang local server / Live Server de load duoc model GLB/GLTF va texture.
- Khong mo truc tiep file index.html bang duong dan file:// vi trinh duet co the chan tai nguyen 3D.

2. Cach chay nhanh bang Visual Studio Code
- Mo thu muc Release bang VS Code.
- Cai extension Live Server neu chua co.
- Bam chuot phai vao index.html, chon "Open with Live Server".
- Mo duong dan Live Server hien ra tren trinh duyet.

3. Cach chay bang Python local server
- Mo Command Prompt hoac PowerShell tai thu muc Release.
- Chay lenh:
  python -m http.server 5173 --bind 127.0.0.1
- Mo trinh duyet va truy cap:
  http://127.0.0.1:5173

4. Cach chay che do debug/demo GUI
- Mo:
  http://127.0.0.1:5173/#debug
- Che do nay hien dat.GUI de dieu chinh camera, anh sang, shadow va bien doi Affine trong Demo Gallery.

5. Dieu khien game
- A/D hoac mui ten trai/phai: doi lan.
- Space hoac mui ten len: nhay.
- P hoac Esc: pause/resume.
- H: quay ve man hinh cho.
- C: doi goc camera gan/binh thuong/xa.
- G hoac nut Demo: mo/tat Demo Gallery.
- Tren mobile: vuot trai/phai/len hoac dung nut cam ung.

6. Dieu khien trong Demo Gallery
- Bam chuot vao vat the de chon.
- Keo chuot de tinh tien vat the tren mat phang X/Z.
- Shift + keo chuot de di chuyen theo truc Y.
- Lan chuot de phong to/thu nho.
- Tab hoac [ ]: chon vat the tiep theo/truoc do.
- W/A/S/D: tinh tien vat the.
- Q/E/R: quay vat the.
- Z/X hoac +/-: thay doi ti le.
- Nut "Chon texture bitmap" cho phep nap anh va texture mapping len vat the dang chon.

7. Noi dung do hoa da dap ung
- Ve khoi co ban: hop, cau, non, tru.
- Banh xe: dung TorusGeometry/CylinderGeometry lam vat can lan.
- Am tra: load model teapot GLTF trong Demo Gallery.
- Load model co san: player GLB va obstacle GLB trong thu muc src/models.
- Chieu phoi canh: PerspectiveCamera, co the tang/giam x, y, z, fov, near, far bang GUI.
- Bien doi Affine: tinh tien, quay, ti le bang ban phim, chuot va GUI.
- Chieu sang: AmbientLight, DirectionalLight, PointLight.
- Shadow mapping: renderer.shadowMap, castShadow, receiveShadow.
- Texture mapping: road, sidewalk, building, obstacle, coin va upload bitmap.
- Animation: nhan vat chay/nhay/doi lan, coin xoay, wheel lan, vat can di chuyen, thanh pho lap vo han.

8. Ghi chu
- Release da co san file bundle trong dist/app.bundle.js nen khong can npm install.
- Neu can sua source va build lai, xem thu muc Source trong goi nop bai.
