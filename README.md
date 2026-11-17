# Cấu trúc thư mục
- nodemon.json: để config những đuôi file mà khi có sự thay đổi thì ứng dụng nodejs sẽ dc restart lại server
- package.json: có thể khai báo dc ~ scripts, cài đặt ~ dependences
- package-lock.json: để quản lý ~ sự phụ thuộc detail hơn

- src: sẽ viết mọi code trong này
+ public/: sẽ quản lý ~ file tĩnh (css, js, img, fonts,...)
+ resources/: 
  + views/: render ra view của ứng dụng
  + scss/: tích hợp CSS Preprocessors vào giúp viết css nhanh hơn

# Cách chạy
npm start: mở web server
npm run watch: lắng nghe dc ~ sự thay đổi của file .scss