// Kho 1000 câu hỏi Đố vui — mỗi dòng: Chủ đề|Câu hỏi|Đáp án đúng|Sai 1|Sai 2|Sai 3
const QRAW=`Động vật & Thiên nhiên|Con vật nào được gọi là "chúa sơn lâm" ở rừng Việt Nam?|Hổ|Voi|Gấu|Hươu
Động vật & Thiên nhiên|Con vật nào cao nhất thế giới?|Hươu cao cổ|Voi|Đà điểu|Lạc đà
Động vật & Thiên nhiên|Con vật nào đẻ trứng?|Gà|Chó|Mèo|Bò
Động vật & Thiên nhiên|Cá heo thuộc nhóm động vật nào?|Thú (động vật có vú)|Cá|Lưỡng cư|Bò sát
Động vật & Thiên nhiên|Con vật nào có thể đổi màu da để ngụy trang?|Tắc kè hoa|Ốc sên|Giun đất|Nhím
Động vật & Thiên nhiên|Ong làm ra thứ gì ngọt và thơm?|Mật ong|Sữa|Muối|Tơ
Động vật & Thiên nhiên|Con vật nào sống ở Bắc Cực?|Gấu trắng|Chim cánh cụt|Sư tử|Hươu cao cổ
Động vật & Thiên nhiên|Chim cánh cụt sống chủ yếu ở vùng nào?|Nam Cực|Bắc Cực|Sa mạc|Rừng nhiệt đới
Động vật & Thiên nhiên|Loài thú duy nhất biết bay thực sự là con nào?|Dơi|Sóc|Mèo|Thỏ
Động vật & Thiên nhiên|Nòng nọc lớn lên sẽ thành con gì?|Ếch|Cá|Rắn|Rùa
Động vật & Thiên nhiên|Sâu bướm làm kén rồi biến thành con gì?|Bướm|Ong|Muỗi|Ruồi
Động vật & Thiên nhiên|Con vật nào có bướu trên lưng để dự trữ năng lượng?|Lạc đà|Ngựa vằn|Hươu|Tê giác
Động vật & Thiên nhiên|Con vật nào nặng nhất thế giới?|Cá voi xanh|Voi|Cá mập|Hà mã
Động vật & Thiên nhiên|Loài chim nào không biết bay nhưng chạy rất nhanh?|Đà điểu|Đại bàng|Cú mèo|Bồ câu
Động vật & Thiên nhiên|Con vật nào có ngà dài?|Voi|Bò|Ngựa|Dê
Động vật & Thiên nhiên|Con vật nào có 8 chân?|Nhện|Ruồi|Kiến|Bướm
Động vật & Thiên nhiên|Côn trùng có mấy chân?|6 chân|4 chân|8 chân|10 chân
Động vật & Thiên nhiên|Con vật nào thường ngủ đông suốt mùa lạnh?|Gấu|Voi|Cá heo|Ngựa
Động vật & Thiên nhiên|Con vật nào được gọi là "vua thảo nguyên" châu Phi?|Sư tử|Hổ|Gấu|Sói
Động vật & Thiên nhiên|Con thú nào có túi trước bụng để nuôi con?|Căng-gu-ru|Hươu|Thỏ|Sóc
Động vật & Thiên nhiên|Gấu trúc thích ăn món gì nhất?|Tre|Cá|Thịt|Mật ong
Động vật & Thiên nhiên|Con vật nào có sừng trên mũi?|Tê giác|Hà mã|Voi|Lạc đà
Động vật & Thiên nhiên|Mèo kêu như thế nào?|Meo meo|Gâu gâu|Ò ó o|Ụt ịt
Động vật & Thiên nhiên|Gà trống gáy như thế nào?|Ò ó o|Cạp cạp|Be be|Ríu rít
Động vật & Thiên nhiên|Vịt kêu như thế nào?|Cạp cạp|Meo meo|Ò ó o|Ụt ịt
Động vật & Thiên nhiên|Con vật nào xây đập trên sông bằng cành cây?|Hải ly|Cá sấu|Ếch|Hươu
Động vật & Thiên nhiên|Con rùa có gì bảo vệ trên lưng?|Mai|Lông|Cánh|Bướu
Động vật & Thiên nhiên|Nhím có gì trên người để tự vệ?|Gai|Vảy|Mai|Cánh
Động vật & Thiên nhiên|Cá thở bằng gì?|Mang|Phổi|Mũi|Tai
Động vật & Thiên nhiên|Cá voi thở bằng gì?|Phổi|Mang|Da|Vây
Động vật & Thiên nhiên|Cá mập thuộc nhóm động vật nào?|Cá|Thú|Chim|Bò sát
Động vật & Thiên nhiên|Con vật biển nào có 8 cánh tay dài mềm?|Bạch tuộc|Cua|Tôm|Sứa
Động vật & Thiên nhiên|Quả nào có vỏ nhiều gai và mùi rất nồng?|Sầu riêng|Chuối|Cam|Ổi
Động vật & Thiên nhiên|Loài hoa nào luôn hướng về phía Mặt Trời?|Hoa hướng dương|Hoa hồng|Hoa sen|Hoa cúc
Động vật & Thiên nhiên|Cây xanh hấp thụ khí nào để làm thức ăn?|Khí các-bô-níc (CO₂)|Khí ô-xi|Khí ni-tơ|Hơi nước
Động vật & Thiên nhiên|Rễ cây có nhiệm vụ gì?|Hút nước và chất dinh dưỡng|Quang hợp|Tạo ra hoa|Làm rụng lá
Động vật & Thiên nhiên|Cây cần những gì để lớn lên?|Nước, ánh sáng và không khí|Kẹo và nước ngọt|Đá và cát|Chỉ có bóng tối
Động vật & Thiên nhiên|Bộ phận nào của cây làm ra thức ăn nhờ ánh sáng?|Lá|Rễ|Vỏ cây|Thân gỗ
Động vật & Thiên nhiên|Rừng mưa nhiệt đới lớn nhất thế giới là rừng nào?|Rừng Amazon|Rừng Cúc Phương|Rừng Sa-ha-ra|Rừng Sherwood
Động vật & Thiên nhiên|Hoa nào là biểu tượng nổi tiếng của Nhật Bản?|Hoa anh đào|Hoa sen|Hoa mai|Hoa hồng
Động vật & Thiên nhiên|Con vật nào chạy nhanh nhất trên cạn?|Báo săn (gê-pa)|Sư tử|Voi|Ngựa
Động vật & Thiên nhiên|Chim nào là biểu tượng của hòa bình?|Bồ câu|Đại bàng|Quạ|Cú mèo
Động vật & Thiên nhiên|Con vật nào sống được cả dưới nước và trên cạn?|Ếch|Chim sẻ|Mèo|Gà
Động vật & Thiên nhiên|Thức ăn chủ yếu của hươu cao cổ là gì?|Lá cây cao|Cá|Thịt|Mật ong
Động vật & Thiên nhiên|Con vật nào treo ngược mình khi ngủ?|Dơi|Chim sẻ|Mèo|Gà
Động vật & Thiên nhiên|Con vật nào đẻ con chứ không đẻ trứng?|Chó|Gà|Cá sấu|Rùa
Động vật & Thiên nhiên|Con vật nào có chân có màng để bơi và mỏ dẹt?|Vịt|Gà|Chim sẻ|Cú mèo
Động vật & Thiên nhiên|Sư tử đực khác sư tử cái ở điểm nào?|Có bờm|Có sừng|Có cánh|Có vòi
Động vật & Thiên nhiên|Con hươu đực có gì trên đầu?|Gạc|Mào|Vòi|Mỏ
Động vật & Thiên nhiên|Con vật nào thỉnh thoảng lột da để lớn lên?|Rắn|Voi|Chó|Hổ
Động vật & Thiên nhiên|Kiến thường sống như thế nào?|Thành đàn lớn trong tổ|Sống một mình|Chỉ ở biển|Chỉ ở sa mạc
Động vật & Thiên nhiên|Nòng nọc thở bằng gì?|Mang|Phổi|Mũi|Tai
Động vật & Thiên nhiên|Dịp Tết, miền Bắc thường chưng hoa gì?|Hoa đào|Hoa mai|Hoa phượng|Hoa sen
Động vật & Thiên nhiên|Dịp Tết, miền Nam thường chưng hoa gì?|Hoa mai vàng|Hoa đào|Hoa hướng dương|Hoa sen
Động vật & Thiên nhiên|Hoa phượng đỏ thường nở vào mùa nào?|Mùa hè|Mùa đông|Mùa xuân|Mùa thu
Động vật & Thiên nhiên|Cây nào được trồng nhiều ở Tây Nguyên để lấy hạt làm đồ uống?|Cà phê|Cao su|Hồ tiêu|Điều
Động vật & Thiên nhiên|Hạt gạo lấy từ cây nào?|Cây lúa|Cây ngô|Cây mía|Cây khoai
Động vật & Thiên nhiên|Đường được làm từ loại cây nào?|Cây mía|Cây tre|Cây dừa|Cây lúa
Động vật & Thiên nhiên|Tỉnh nào ở miền Tây được gọi là "xứ dừa"?|Bến Tre|Hà Nội|Lạng Sơn|Điện Biên
Động vật & Thiên nhiên|Thức ăn chính của sư tử là gì?|Thịt|Cỏ|Lá cây|Trái cây
Động vật & Thiên nhiên|Con vật nào chỉ ăn cỏ và lá cây?|Hươu cao cổ|Hổ|Cá mập|Cá sấu
Động vật & Thiên nhiên|Con vật nào sau đây là loài ăn tạp (ăn cả thịt và thực vật)?|Gấu nâu|Bò|Hổ|Ngựa
Động vật & Thiên nhiên|Con vật nào có sọc đen trắng trên người?|Ngựa vằn|Hổ|Báo|Sư tử
Động vật & Thiên nhiên|Con vật nào có đốm đen trên bộ lông vàng và chạy rất nhanh?|Báo|Gấu|Voi|Bò
Động vật & Thiên nhiên|Loài chim nào có thể bay lùi?|Chim ruồi|Đại bàng|Cú mèo|Quạ
Động vật & Thiên nhiên|Chim nào đi săn vào ban đêm và có đôi mắt to tròn?|Cú mèo|Chim sẻ|Gà|Bồ câu
Động vật & Thiên nhiên|Loài chim nào nhỏ nhất thế giới?|Chim ruồi|Chim sẻ|Gà|Vịt
Động vật & Thiên nhiên|Con vật nào hay đi ngang?|Cua|Cá|Mèo|Chó
Động vật & Thiên nhiên|Cua và tôm thuộc nhóm nào?|Giáp xác|Côn trùng|Chim|Thú
Động vật & Thiên nhiên|Con vật nào có mai, sống ở biển và có thể sống rất thọ?|Rùa biển|Cá heo|Cua|Cá mập
Động vật & Thiên nhiên|Cây nào khép lá lại khi ta chạm vào?|Cây xấu hổ|Cây bàng|Cây phượng|Cây tre
Động vật & Thiên nhiên|Cây nào mọc thành bụi, thân rỗng, là hình ảnh làng quê Việt Nam?|Tre|Phượng|Xoài|Dừa
Động vật & Thiên nhiên|Cây nào sống ở sa mạc, có gai và trữ nước?|Xương rồng|Lúa|Rau muống|Hoa sen
Động vật & Thiên nhiên|Thân cây có nhiệm vụ gì?|Nâng đỡ cây và vận chuyển nước|Hút ánh sáng|Tạo ra tiếng ồn|Làm rụng lá
Động vật & Thiên nhiên|Ai giúp hoa thụ phấn để tạo quả?|Ong và bướm|Cá và tôm|Đá và cát|Mưa đá
Động vật & Thiên nhiên|Cầu vồng thường xuất hiện khi nào?|Sau mưa có nắng|Khi trời tối|Khi có tuyết|Khi có động đất
Động vật & Thiên nhiên|Núi lửa phun ra thứ gì nóng chảy?|Dung nham|Nước ngọt|Sữa|Cát khô
Động vật & Thiên nhiên|Sét thường xuất hiện cùng với gì?|Sấm|Tuyết|Sương mù|Cầu vồng
Động vật & Thiên nhiên|Đại dương lớn nhất thế giới là đại dương nào?|Thái Bình Dương|Đại Tây Dương|Ấn Độ Dương|Bắc Băng Dương
Động vật & Thiên nhiên|Sa mạc lớn nhất châu Phi là sa mạc nào?|Sa-ha-ra|Gô-bi|Ả Rập|Ca-la-ha-ri
Động vật & Thiên nhiên|Nước biển có vị gì?|Mặn|Ngọt|Chua|Cay
Động vật & Thiên nhiên|Băng tan ra sẽ thành gì?|Nước|Cát|Đá cuội|Khói
Động vật & Thiên nhiên|Nước sôi ở bao nhiêu độ C?|100 độ|50 độ|0 độ|200 độ
Động vật & Thiên nhiên|Nước đóng băng ở bao nhiêu độ C?|0 độ|10 độ|50 độ|100 độ
Động vật & Thiên nhiên|Con vật nào mang nhà trên lưng?|Ốc sên|Cua|Tôm|Cá
Động vật & Thiên nhiên|Mưa được tạo ra từ đâu?|Hơi nước ngưng tụ trong mây|Cát ở biển|Mặt Trăng|Gió núi
Động vật & Thiên nhiên|Con vật nào được gọi là "bác sĩ của cây" vì bắt sâu bọ?|Chim sâu|Cá heo|Hổ|Voi
Động vật & Thiên nhiên|Loài chim nào mỗi năm bay hàng nghìn km để tránh rét?|Chim di cư|Chim sẻ nhà|Gà|Vịt nhà
Động vật & Thiên nhiên|Con nào đào hang sống dưới lòng đất và hầu như không nhìn thấy?|Chuột chũi|Hươu|Sóc|Thỏ rừng
Động vật & Thiên nhiên|Con vật nào có chiếc vòi dài dùng để uống nước và nhặt đồ?|Voi|Ngựa|Hươu|Gấu
Động vật & Thiên nhiên|Con vật nào là loài lớn nhất họ nhà mèo?|Hổ|Mèo nhà|Báo đen|Linh miêu
Động vật & Thiên nhiên|Con vật nào được con người nuôi để canh nhà, rất trung thành?|Chó|Cá|Rắn|Ếch
Động vật & Thiên nhiên|Con vật nào cung cấp cho ta sữa tươi?|Bò|Gà|Cá|Vịt
Động vật & Thiên nhiên|Con vật nào cung cấp len để dệt áo?|Cừu|Gà|Heo|Cá
Động vật & Thiên nhiên|Con tằm nhả ra gì để dệt thành lụa?|Tơ|Len|Sợi bông|Sợi gai
Động vật & Thiên nhiên|Hoa sen thường mọc ở đâu?|Dưới ao, đầm nước|Trên sa mạc|Trên núi tuyết|Trong hang đá
Động vật & Thiên nhiên|Quả nào bên ngoài xanh, bên trong đỏ và rất mát?|Dưa hấu|Cam|Chuối|Xoài
Động vật & Thiên nhiên|Quả nào có tên gọi là "vua của các loại quả" ở Đông Nam Á?|Sầu riêng|Chuối|Táo|Nho
Động vật & Thiên nhiên|Loại củ nào thường dùng làm món khoai tây chiên?|Khoai tây|Cà rốt|Hành tây|Củ cải
Động vật & Thiên nhiên|Củ cà rốt có màu gì?|Màu cam|Màu tím|Màu xanh|Màu trắng
Động vật & Thiên nhiên|Cây nào cho ta bông để làm vải?|Cây bông|Cây tre|Cây sen|Cây lúa
Động vật & Thiên nhiên|Loại rau nào hay được trồng thủy canh trong nước?|Rau muống|Cây thông|Cây cau|Cây đa
Động vật & Thiên nhiên|Cây nào lá kim, thường dùng làm cây thông Noel?|Cây thông|Cây bàng|Cây xoài|Cây chuối
Vũ trụ & Khoa học|Hành tinh nào gần Mặt Trời nhất?|Sao Thủy|Sao Kim|Trái Đất|Sao Hỏa
Vũ trụ & Khoa học|Hành tinh nào lớn nhất Hệ Mặt Trời?|Sao Mộc|Sao Thổ|Trái Đất|Sao Hải Vương
Vũ trụ & Khoa học|Hành tinh nào nổi tiếng với những vành đai rực rỡ?|Sao Thổ|Sao Hỏa|Sao Kim|Sao Thủy
Vũ trụ & Khoa học|Hành tinh nào được gọi là "Hành tinh Đỏ"?|Sao Hỏa|Sao Kim|Sao Thủy|Sao Thiên Vương
Vũ trụ & Khoa học|Hệ Mặt Trời có bao nhiêu hành tinh?|8|7|9|10
Vũ trụ & Khoa học|Ngôi sao gần Trái Đất nhất là gì?|Mặt Trời|Sao Bắc Đẩu|Mặt Trăng|Sao Hôm
Vũ trụ & Khoa học|Mặt Trăng quay quanh gì?|Trái Đất|Mặt Trời|Sao Hỏa|Sao Kim
Vũ trụ & Khoa học|Trái Đất quay quanh Mặt Trời hết khoảng bao lâu?|1 năm|1 ngày|1 tháng|1 tuần
Vũ trụ & Khoa học|Trái Đất tự quay quanh mình một vòng hết khoảng bao lâu?|24 giờ|12 giờ|1 tuần|1 năm
Vũ trụ & Khoa học|Người đầu tiên bay vào vũ trụ là ai?|Y-u-ri Ga-ga-rin|Neil Armstrong|Buzz Aldrin|Phạm Tuân
Vũ trụ & Khoa học|Người Việt Nam đầu tiên bay vào vũ trụ là ai?|Phạm Tuân|Ngô Bảo Châu|Trần Đại Nghĩa|Lương Thế Vinh
Vũ trụ & Khoa học|Người đầu tiên đặt chân lên Mặt Trăng là ai?|Neil Armstrong|Y-u-ri Ga-ga-rin|Phạm Tuân|Albert Einstein
Vũ trụ & Khoa học|Con vật nào được đưa vào quỹ đạo Trái Đất đầu tiên năm 1957?|Chó Laika|Mèo|Khỉ|Thỏ
Vũ trụ & Khoa học|Khi trời có giông, ta thấy gì trước?|Ánh chớp|Tiếng sấm|Cùng lúc|Không thấy gì
Vũ trụ & Khoa học|Bầu trời ban ngày có màu xanh vì sao?|Ánh sáng Mặt Trời tán xạ trong không khí|Biển phản chiếu lên|Do mây xanh|Do cây cỏ
Vũ trụ & Khoa học|Mặt Trời là gì?|Một ngôi sao|Một hành tinh|Một vệ tinh|Một thiên thạch
Vũ trụ & Khoa học|Nhật thực xảy ra khi nào?|Mặt Trăng che khuất Mặt Trời|Trái Đất ngừng quay|Có sao băng|Mây che kín trời
Vũ trụ & Khoa học|Mặt Trăng tròn rồi khuyết lặp lại khoảng bao lâu?|Khoảng 1 tháng|1 tuần|1 năm|1 ngày
Vũ trụ & Khoa học|Lực nào kéo mọi vật rơi xuống đất?|Trọng lực (lực hấp dẫn)|Lực từ|Lực gió|Lực nổi
Vũ trụ & Khoa học|Nhà khoa học nào nổi tiếng với chuyện quả táo rơi và lực hấp dẫn?|Isaac Newton|Albert Einstein|Thomas Edison|Marie Curie
Vũ trụ & Khoa học|Ai là người nổi tiếng với việc cải tiến bóng đèn điện?|Thomas Edison|Isaac Newton|Marie Curie|Galileo
Vũ trụ & Khoa học|Ai phát minh ra điện thoại?|Alexander Graham Bell|Thomas Edison|Isaac Newton|Albert Einstein
Vũ trụ & Khoa học|Nam châm hút được vật nào?|Sắt|Gỗ|Nhựa|Giấy
Vũ trụ & Khoa học|Vật nào dẫn điện tốt?|Đồng|Cao su|Nhựa|Gỗ khô
Vũ trụ & Khoa học|Vật nào cách điện (không cho điện chạy qua)?|Cao su|Đồng|Sắt|Nhôm
Vũ trụ & Khoa học|Âm thanh không thể truyền qua môi trường nào?|Chân không|Nước|Không khí|Sắt
Vũ trụ & Khoa học|Nước ở thể rắn gọi là gì?|Băng (đá)|Hơi nước|Mây|Sương
Vũ trụ & Khoa học|Nước ở thể khí gọi là gì?|Hơi nước|Băng|Mưa|Sông
Vũ trụ & Khoa học|Vật nào nổi trên mặt nước?|Khúc gỗ|Hòn đá|Cục sắt|Chìa khóa
Vũ trụ & Khoa học|Kim loại nào ở thể lỏng trong nhiệt kế cũ?|Thủy ngân|Sắt|Đồng|Vàng
Vũ trụ & Khoa học|Khí nào chúng ta cần để thở?|Ô-xi|Khí ga|Khói|Bụi
Vũ trụ & Khoa học|Khí nào chiếm nhiều nhất trong không khí?|Ni-tơ|Ô-xi|Khí các-bô-níc|Hy-đrô
Vũ trụ & Khoa học|Thủy triều lên xuống chủ yếu do đâu?|Sức hút của Mặt Trăng|Sao Hỏa|Gió|Cá voi
Vũ trụ & Khoa học|Nhờ điều gì mà Trái Đất có ngày và đêm?|Trái Đất tự quay quanh mình|Mặt Trời quay quanh Trái Đất|Mặt Trăng lớn lên|Do mây che
Vũ trụ & Khoa học|Màu nào được pha từ xanh dương và vàng?|Xanh lá|Tím|Cam|Nâu
Vũ trụ & Khoa học|Màu nào được pha từ đỏ và vàng?|Cam|Xanh lá|Tím|Hồng
Vũ trụ & Khoa học|Màu nào được pha từ xanh dương và đỏ?|Tím|Cam|Xanh lá|Nâu
Vũ trụ & Khoa học|Máy bay đầu tiên do ai chế tạo thành công?|Anh em nhà Wright|Isaac Newton|Thomas Edison|Galileo
Vũ trụ & Khoa học|Kính viễn vọng giúp ta làm gì?|Nhìn các vì sao ở xa|Nghe nhạc|Đo cân nặng|Nấu ăn
Vũ trụ & Khoa học|Kính hiển vi giúp ta làm gì?|Nhìn vật rất nhỏ|Nhìn sao xa|Nghe tiếng động|Đo nhiệt độ
Vũ trụ & Khoa học|Nhiệt kế dùng để làm gì?|Đo nhiệt độ|Đo cân nặng|Đo chiều dài|Đo thời gian
Vũ trụ & Khoa học|Cái cân dùng để làm gì?|Đo khối lượng|Đo nhiệt độ|Đo thời gian|Đo âm thanh
Vũ trụ & Khoa học|Thước kẻ dùng để làm gì?|Đo chiều dài|Đo khối lượng|Đo nhiệt độ|Đo âm thanh
Vũ trụ & Khoa học|1 mét bằng bao nhiêu xăng-ti-mét?|100|10|1000|50
Vũ trụ & Khoa học|1 ki-lô-gam bằng bao nhiêu gam?|1000|100|10|10000
Vũ trụ & Khoa học|1 giờ bằng bao nhiêu phút?|60|100|30|24
Vũ trụ & Khoa học|1 phút bằng bao nhiêu giây?|60|100|30|24
Vũ trụ & Khoa học|1 ngày có bao nhiêu giờ?|24|12|48|60
Vũ trụ & Khoa học|Mặt Trăng sáng là nhờ đâu?|Phản chiếu ánh sáng Mặt Trời|Tự phát sáng|Do đèn đường|Do mây
Vũ trụ & Khoa học|Lớp không khí bao quanh Trái Đất gọi là gì?|Khí quyển|Đại dương|Lớp đá|Lớp lửa
Vũ trụ & Khoa học|Thiên thạch cháy sáng khi vào khí quyển gọi là gì?|Sao băng|Sao chổi|Nhật thực|Cầu vồng
Vũ trụ & Khoa học|Sao nào giúp ta tìm hướng Bắc ngoài trời đêm?|Sao Bắc Đẩu|Sao Hôm|Sao Thủy|Sao Mộc
Vũ trụ & Khoa học|Rô-bốt là gì?|Máy móc do con người lập trình|Một loài chim|Một loại cây|Một con sông
Vũ trụ & Khoa học|Mùa trên Trái Đất thay đổi vì sao?|Trục Trái Đất nghiêng khi quay quanh Mặt Trời|Mặt Trăng đổi hình|Sao đổi chỗ|Mây thay đổi
Vũ trụ & Khoa học|Sao chổi có đuôi sáng dài vì sao?|Băng bị Mặt Trời làm nóng và bay hơi|Gió trên Trái Đất thổi|Có đuôi ngựa|Do nước biển
Vũ trụ & Khoa học|Chiếc la bàn giúp ta làm gì?|Biết phương hướng|Biết giờ|Biết nhiệt độ|Biết cân nặng
Vũ trụ & Khoa học|Nam châm có mấy cực?|2 cực|1 cực|3 cực|4 cực
Vũ trụ & Khoa học|Bóng đèn tỏa sáng nhờ năng lượng gì?|Điện|Gió|Nước|Đất
Vũ trụ & Khoa học|Năng lượng nào lấy từ Mặt Trời?|Năng lượng mặt trời|Năng lượng than đá|Năng lượng muối|Năng lượng kẹo
Vũ trụ & Khoa học|Pin dùng để làm gì?|Cung cấp điện cho đồ vật|Tạo ra mưa|Làm đồ ăn|Giữ nhiệt độ
Vũ trụ & Khoa học|Gương phản chiếu thứ gì?|Ánh sáng và hình ảnh|Âm thanh|Mùi hương|Vị ngọt
Vũ trụ & Khoa học|Chiếc dù giúp người nhảy xuống chậm lại nhờ gì?|Sức cản của không khí|Sức hút nam châm|Sức nước|Sức nóng
Vũ trụ & Khoa học|Con tàu nào đưa người lên Mặt Trăng năm 1969?|A-pô-lô 11|Titanic|Sputnik|Cánh Buồm
Vũ trụ & Khoa học|Trạm vũ trụ quốc tế nằm ở đâu?|Trên quỹ đạo quanh Trái Đất|Trên Mặt Trăng|Dưới biển|Trên núi Everest
Vũ trụ & Khoa học|Vệ tinh nhân tạo dùng để làm gì?|Truyền tín hiệu, chụp ảnh Trái Đất|Nấu ăn|Chở cá|Làm mưa
Vũ trụ & Khoa học|Đơn vị đo nhiệt độ thường dùng ở Việt Nam là gì?|Độ C|Mét|Ki-lô-gam|Lít
Vũ trụ & Khoa học|Lít là đơn vị đo gì?|Lượng chất lỏng|Chiều dài|Cân nặng|Thời gian
Vũ trụ & Khoa học|Mét là đơn vị đo gì?|Chiều dài|Cân nặng|Thể tích|Nhiệt độ
Vũ trụ & Khoa học|Hòn đá khi thả xuống nước sẽ như thế nào?|Chìm|Nổi|Bay lên|Tan ra
Vũ trụ & Khoa học|Kim chỉ giờ ngắn hay dài hơn kim chỉ phút?|Ngắn hơn|Dài hơn|Bằng nhau|Không có kim
Vũ trụ & Khoa học|Đồng hồ treo tường có mấy số chính?|12|10|24|60
Vũ trụ & Khoa học|Ai đã nghĩ ra thuyết tương đối nổi tiếng?|Albert Einstein|Isaac Newton|Thomas Edison|Galileo
Vũ trụ & Khoa học|Nhà bác học Việt Nam nào nổi tiếng với việc chế tạo vũ khí cho kháng chiến?|Trần Đại Nghĩa|Lương Thế Vinh|Lê Quý Đôn|Trương Vĩnh Ký
Vũ trụ & Khoa học|Giáo sư Ngô Bảo Châu nổi tiếng trong lĩnh vực nào?|Toán học|Âm nhạc|Hội họa|Thể thao
Cơ thể & Sức khỏe|Bộ phận nào giúp ta nhìn thấy mọi vật?|Đôi mắt|Đôi tai|Cái mũi|Bàn tay
Cơ thể & Sức khỏe|Bộ phận nào giúp ta nghe âm thanh?|Đôi tai|Đôi mắt|Cái lưỡi|Bàn chân
Cơ thể & Sức khỏe|Bộ phận nào giúp ta nếm vị ngọt, mặn?|Cái lưỡi|Cái mũi|Đôi tai|Ngón tay
Cơ thể & Sức khỏe|Bộ phận nào giúp ta ngửi mùi hương?|Cái mũi|Đôi mắt|Đầu gối|Khuỷu tay
Cơ thể & Sức khỏe|Cơ thể người có bao nhiêu ngón tay (cả hai bàn tay)?|10|8|12|5
Cơ thể & Sức khỏe|Trái tim có nhiệm vụ gì?|Bơm máu đi khắp cơ thể|Tiêu hóa thức ăn|Giúp ta nhìn|Giúp ta nghe
Cơ thể & Sức khỏe|Bộ phận nào giúp ta hít thở không khí?|Phổi|Dạ dày|Gan|Thận
Cơ thể & Sức khỏe|Thức ăn được tiêu hóa chủ yếu ở đâu?|Dạ dày và ruột|Phổi|Tim|Não
Cơ thể & Sức khỏe|Bộ phận nào điều khiển suy nghĩ và hành động của ta?|Bộ não|Cái bụng|Bàn tay|Mái tóc
Cơ thể & Sức khỏe|Người lớn có khoảng bao nhiêu chiếc răng?|32|20|10|50
Cơ thể & Sức khỏe|Trẻ em có bao nhiêu chiếc răng sữa?|20|32|10|40
Cơ thể & Sức khỏe|Nên đánh răng ít nhất mấy lần mỗi ngày?|2 lần|0 lần|5 lần|10 lần
Cơ thể & Sức khỏe|Thức ăn nào giúp xương chắc khỏe?|Sữa|Kẹo|Nước ngọt|Bánh quy
Cơ thể & Sức khỏe|Ăn nhiều rau xanh giúp ta thế nào?|Khỏe mạnh, đủ vitamin|Dễ ốm|Mất răng|Buồn ngủ
Cơ thể & Sức khỏe|Nên rửa tay khi nào?|Trước khi ăn và sau khi đi vệ sinh|Chỉ khi thấy rất bẩn|Chỉ vào ngày chủ nhật|Không cần rửa
Cơ thể & Sức khỏe|Trẻ em nên ngủ khoảng bao nhiêu giờ mỗi đêm?|Khoảng 9–11 giờ|2–3 giờ|Không cần ngủ|20 giờ
Cơ thể & Sức khỏe|Uống đủ nước giúp ta thế nào?|Cơ thể khỏe, da dẻ tươi|Mệt mỏi hơn|Đau bụng|Mất trí nhớ
Cơ thể & Sức khỏe|Đồ uống nào tốt nhất cho cơ thể?|Nước lọc|Nước ngọt có ga|Trà sữa|Nước tăng lực
Cơ thể & Sức khỏe|Ăn quá nhiều kẹo ngọt dễ gây ra bệnh gì ở răng?|Sâu răng|Đau mắt|Gãy xương|Ho
Cơ thể & Sức khỏe|Khi bị ho, hắt hơi nên làm gì?|Che miệng bằng khăn hoặc khuỷu tay|Ho thẳng vào bạn|Nhổ xuống đất|Chạy đi chơi
Cơ thể & Sức khỏe|Vận động mỗi ngày giúp ta thế nào?|Cơ thể dẻo dai, khỏe mạnh|Dễ mệt hơn|Thấp đi|Hay buồn ngủ
Cơ thể & Sức khỏe|Xem tivi, điện thoại quá lâu hại cho bộ phận nào?|Đôi mắt|Mái tóc|Móng tay|Đầu gối
Cơ thể & Sức khỏe|Khi tay bị đứt chảy máu, ta nên làm gì đầu tiên?|Rửa sạch và báo người lớn|Giấu đi|Bôi kem đánh răng|Cắn vào tay
Cơ thể & Sức khỏe|Bộ xương giúp cơ thể làm gì?|Nâng đỡ và bảo vệ các bộ phận|Nấu thức ăn|Phát ra ánh sáng|Tạo ra mưa
Cơ thể & Sức khỏe|Cơ thể người có bao nhiêu giác quan chính?|5|3|7|10
Cơ thể & Sức khỏe|Khớp khuỷu tay nằm ở đâu?|Giữa cánh tay và cẳng tay|Ở cổ|Ở bàn chân|Ở đầu
Cơ thể & Sức khỏe|Máu của chúng ta có màu gì?|Màu đỏ|Màu xanh|Màu vàng|Màu trắng
Cơ thể & Sức khỏe|Bộ phận nào giúp ta đi, chạy, nhảy?|Đôi chân|Đôi tai|Cái miệng|Đôi mắt
Cơ thể & Sức khỏe|Cơ thể cần chất gì để có năng lượng hoạt động?|Thức ăn|Chỉ có nước|Chỉ có gió|Bóng tối
Cơ thể & Sức khỏe|Ăn nhiều loại thức ăn khác nhau gọi là ăn thế nào?|Ăn đa dạng, cân bằng|Ăn kiêng khem|Ăn bỏ bữa|Chỉ ăn kẹo
Cơ thể & Sức khỏe|Bữa ăn quan trọng nhất giúp ta có năng lượng cho cả ngày là?|Bữa sáng|Bữa đêm|Bữa vặt|Bữa kẹo
Cơ thể & Sức khỏe|Quả nào giàu vitamin C giúp tăng sức đề kháng?|Cam|Chuối|Dưa hấu|Nho
Cơ thể & Sức khỏe|Cà rốt tốt cho bộ phận nào?|Đôi mắt|Đôi chân|Mái tóc|Móng tay
Cơ thể & Sức khỏe|Chất nào giúp xương và răng chắc khỏe?|Canxi|Muối|Đường|Dầu
Cơ thể & Sức khỏe|Khi sốt cao, ta nên làm gì?|Báo bố mẹ và đi khám|Tự uống thuốc lạ|Ra nắng chơi|Nhịn uống nước
Cơ thể & Sức khỏe|Khi thấy buồn nôn, chóng mặt, ta nên làm gì?|Nói ngay với người lớn|Giấu đi|Tiếp tục chơi|Ăn thêm kẹo
Cơ thể & Sức khỏe|Số điện thoại gọi cấp cứu y tế ở Việt Nam là?|115|113|114|111
Cơ thể & Sức khỏe|Bác sĩ khám tai, mũi, họng thuộc chuyên khoa nào?|Tai Mũi Họng|Răng Hàm Mặt|Mắt|Da liễu
Cơ thể & Sức khỏe|Người chữa bệnh về răng gọi là?|Nha sĩ|Thú y|Kiến trúc sư|Thợ mộc
Cơ thể & Sức khỏe|Khi đi xe máy, em phải làm gì để an toàn?|Đội mũ bảo hiểm|Đeo mặt nạ|Đội mũ len|Không cần gì
Cơ thể & Sức khỏe|Khi ngồi ô tô, em nên làm gì để an toàn?|Thắt dây an toàn|Thò đầu ra ngoài|Đứng trên ghế|Chạy trong xe
Cơ thể & Sức khỏe|Tư thế ngồi học đúng là gì?|Lưng thẳng, mắt cách vở một gang tay|Nằm sấp|Cúi sát vào vở|Ngồi vắt chân
Cơ thể & Sức khỏe|Cặp sách quá nặng sẽ ảnh hưởng đến gì?|Cột sống|Mái tóc|Đôi tai|Móng tay
Cơ thể & Sức khỏe|Nên cắt móng tay thế nào để sạch sẽ?|Cắt gọn, giữ sạch|Để dài thật dài|Cắn bằng răng|Không bao giờ cắt
Cơ thể & Sức khỏe|Tắm gội thường xuyên giúp ta thế nào?|Sạch sẽ, thơm tho, ít bệnh|Dễ ốm|Ngứa hơn|Mệt hơn
Cơ thể & Sức khỏe|Vì sao không nên ăn đồ ăn đã ôi thiu?|Có thể bị đau bụng, ngộ độc|Rất bổ|Giúp cao lên|Giúp ngủ ngon
Cơ thể & Sức khỏe|Chất nào trong bột đường cho ta năng lượng, có nhiều trong cơm, bánh mì?|Tinh bột|Muối|Nhựa|Xà phòng
Cơ thể & Sức khỏe|Thịt, cá, trứng, sữa cung cấp chất gì giúp cơ thể lớn lên?|Chất đạm|Chất xơ|Muối|Nước đá
Việt Nam|Thủ đô của Việt Nam là gì?|Hà Nội|TP. Hồ Chí Minh|Huế|Đà Nẵng
Việt Nam|Thành phố nào là trung tâm kinh tế lớn nhất cả nước?|TP. Hồ Chí Minh|Hà Nội|Huế|Cần Thơ
Việt Nam|Cố đô của Việt Nam thời nhà Nguyễn là thành phố nào?|Huế|Hà Nội|Hải Phòng|Nha Trang
Việt Nam|Phố cổ nào ở miền Trung nổi tiếng với những chiếc đèn lồng?|Hội An|Hà Giang|Hải Phòng|Cà Mau
Việt Nam|Đỉnh núi cao nhất Việt Nam là đỉnh nào?|Phan-xi-păng|Bà Nà|Tam Đảo|Yên Tử
Việt Nam|Phan-xi-păng nằm ở dãy núi nào?|Hoàng Liên Sơn|Trường Sơn|Tam Điệp|Bạch Mã
Việt Nam|Vịnh Hạ Long thuộc tỉnh nào?|Quảng Ninh|Hải Phòng|Nghệ An|Khánh Hòa
Việt Nam|Hang động lớn nhất thế giới ở Việt Nam là hang nào?|Sơn Đoòng|Thiên Cung|Hương Tích|Tam Cốc
Việt Nam|Hang Sơn Đoòng thuộc khu vực nào?|Phong Nha – Kẻ Bàng|Tam Cốc|Ba Bể|Cát Bà
Việt Nam|Đảo lớn nhất Việt Nam là đảo nào?|Phú Quốc|Cát Bà|Lý Sơn|Côn Đảo
Việt Nam|Cực Nam của Tổ quốc nằm ở đâu?|Mũi Cà Mau|Hà Giang|Đà Nẵng|Phú Quốc
Việt Nam|Điểm cực Bắc nổi tiếng với cột cờ Lũng Cú thuộc tỉnh nào?|Hà Giang|Cao Bằng|Lạng Sơn|Lào Cai
Việt Nam|Đất nước Việt Nam có hình dáng giống chữ gì?|Chữ S|Chữ O|Chữ Z|Chữ L
Việt Nam|Sông nào chảy qua Hà Nội?|Sông Hồng|Sông Hương|Sông Hàn|Sông Đà Rằng
Việt Nam|Dòng sông thơ mộng chảy qua thành phố Huế là sông nào?|Sông Hương|Sông Hồng|Sông Cửu Long|Sông Mã
Việt Nam|Đồng bằng nào ở miền Nam là vựa lúa lớn nhất cả nước?|Đồng bằng sông Cửu Long|Đồng bằng sông Hồng|Tây Nguyên|Tây Bắc
Việt Nam|Chợ nổi Cái Răng nổi tiếng ở thành phố nào?|Cần Thơ|Hà Nội|Hải Phòng|Huế
Việt Nam|Thành phố nào được mệnh danh là "thành phố ngàn hoa"?|Đà Lạt|Hà Nội|Cần Thơ|Huế
Việt Nam|Ruộng bậc thang đẹp nổi tiếng ở nơi nào?|Sa Pa|Cà Mau|Vũng Tàu|Phan Thiết
Việt Nam|Cây cầu có tên rồng phun lửa ở Đà Nẵng là cầu gì?|Cầu Rồng|Cầu Long Biên|Cầu Thê Húc|Cầu Mỹ Thuận
Việt Nam|Quốc kỳ Việt Nam có màu gì?|Nền đỏ, sao vàng năm cánh|Nền xanh, sao trắng|Nền vàng, sao đỏ|Nền trắng, hình tròn đỏ
Việt Nam|Quốc ca của Việt Nam có tên là gì?|Tiến quân ca|Quốc tế ca|Hành khúc ca|Bài ca Việt Nam
Việt Nam|Ngày Quốc khánh của Việt Nam là ngày nào?|2 tháng 9|30 tháng 4|1 tháng 5|19 tháng 5
Việt Nam|Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập năm nào?|1945|1954|1975|1930
Việt Nam|Bác Hồ đọc Tuyên ngôn Độc lập ở đâu?|Quảng trường Ba Đình|Chợ Bến Thành|Hồ Gươm|Phố cổ Hội An
Việt Nam|Ngày sinh của Bác Hồ là ngày nào?|19 tháng 5|2 tháng 9|20 tháng 11|1 tháng 6
Việt Nam|Ngày Giải phóng miền Nam, thống nhất đất nước là ngày nào?|30 tháng 4|2 tháng 9|1 tháng 5|19 tháng 8
Việt Nam|Chiến thắng nào năm 1954 kết thúc cuộc kháng chiến chống thực dân Pháp?|Điện Biên Phủ|Bạch Đằng|Chi Lăng|Đống Đa
Việt Nam|Vị tướng chỉ huy chiến dịch Điện Biên Phủ là ai?|Đại tướng Võ Nguyên Giáp|Trần Hưng Đạo|Lê Lợi|Quang Trung
Việt Nam|Ai là vị vua đã dời đô từ Hoa Lư về Thăng Long năm 1010?|Lý Thái Tổ|Lê Lợi|Quang Trung|Gia Long
Việt Nam|Tên cũ của Hà Nội thời xưa là gì?|Thăng Long|Phú Xuân|Gia Định|Hoa Lư
Việt Nam|Ai là vị anh hùng đánh tan quân Mông – Nguyên và có câu "Hịch tướng sĩ"?|Trần Hưng Đạo|Ngô Quyền|Lê Lợi|Nguyễn Huệ
Việt Nam|Ai là người lãnh đạo khởi nghĩa Lam Sơn, đánh đuổi quân Minh?|Lê Lợi|Quang Trung|Ngô Quyền|Hai Bà Trưng
Việt Nam|Hai Bà Trưng là ai?|Trưng Trắc và Trưng Nhị|Bà Triệu và Hai Bà|Mỵ Châu và Mỵ Nương|Âu Cơ và Lạc Long Quân
Việt Nam|Ai là người đánh tan quân Nam Hán trên sông Bạch Đằng năm 938?|Ngô Quyền|Lý Thường Kiệt|Trần Quốc Tuấn|Nguyễn Trãi
Việt Nam|Hoàng đế Quang Trung còn có tên là gì?|Nguyễn Huệ|Nguyễn Ánh|Lê Lợi|Lý Công Uẩn
Việt Nam|Danh nhân nào là tác giả "Bình Ngô đại cáo"?|Nguyễn Trãi|Nguyễn Du|Nguyễn Bỉnh Khiêm|Chu Văn An
Việt Nam|Đại thi hào Nguyễn Du là tác giả tác phẩm nổi tiếng nào?|Truyện Kiều|Lục Vân Tiên|Chinh phụ ngâm|Cung oán ngâm khúc
Việt Nam|Chùa nào ở Hà Nội có kiến trúc giống một bông sen nở trên cột?|Chùa Một Cột|Chùa Hương|Chùa Bái Đính|Chùa Thiên Mụ
Việt Nam|Trường đại học đầu tiên của Việt Nam là trường nào?|Quốc Tử Giám|Bách khoa|Y Hà Nội|Sư phạm
Việt Nam|Hồ nổi tiếng với truyền thuyết rùa vàng và thanh gươm ở Hà Nội là hồ nào?|Hồ Gươm (Hoàn Kiếm)|Hồ Tây|Hồ Ba Bể|Hồ Thác Bà
Việt Nam|Truyền thuyết "Con Rồng cháu Tiên" kể về hai vị nào?|Lạc Long Quân và Âu Cơ|Sơn Tinh và Thủy Tinh|Thánh Gióng và Mỵ Châu|Tấm và Cám
Việt Nam|Theo truyền thuyết, Âu Cơ sinh ra bao nhiêu người con?|100 người con|10 người con|50 người con|1000 người con
Việt Nam|Ai là vua đầu tiên của nhà nước Văn Lang?|Hùng Vương|An Dương Vương|Lý Nam Đế|Ngô Quyền
Việt Nam|Ngày Giỗ Tổ Hùng Vương là ngày nào âm lịch?|10 tháng 3|15 tháng 8|1 tháng 1|5 tháng 5
Việt Nam|Ai đã làm ra bánh chưng, bánh giầy để dâng Vua Hùng?|Lang Liêu|Sơn Tinh|Thạch Sanh|Cuội
Việt Nam|Chàng trai nào trong truyện cổ tích có cây đàn thần và niêu cơm ăn mãi không hết?|Thạch Sanh|Cuội|Lang Liêu|Chử Đồng Tử
Việt Nam|Cậu bé làng Gióng nhổ tre đánh giặc là ai?|Thánh Gióng|Sơn Tinh|Lang Liêu|Thạch Sanh
Việt Nam|Truyện cổ tích nào có cô Tấm hiền lành và bà dì ghẻ?|Tấm Cám|Cây khế|Sọ Dừa|Thạch Sanh
Việt Nam|Truyện cổ tích nào kể về cây khế ra quả vàng và con chim thần?|Cây khế|Tấm Cám|Sọ Dừa|Cóc kiện Trời
Việt Nam|Nhân vật nào trong truyện cổ tích bị chị em ghen ghét và có chiếc giày thần?|Tấm|Cám|Sọ Dừa|Thạch Sanh
Việt Nam|Truyền thuyết nào giải thích vì sao có lũ lụt hằng năm ở đồng bằng Bắc Bộ?|Sơn Tinh – Thủy Tinh|Thánh Gióng|Sự tích Hồ Gươm|Mỵ Châu – Trọng Thủy
Việt Nam|Món ăn nổi tiếng của Hà Nội, có nước dùng thơm và bánh mềm là gì?|Phở|Cơm tấm|Hủ tiếu|Bún mắm
Việt Nam|Món ăn nổi tiếng của Sài Gòn, làm từ gạo tấm là gì?|Cơm tấm|Phở|Bún chả|Cao lầu
Việt Nam|Món bún nổi tiếng của Huế là món gì?|Bún bò Huế|Bún riêu|Bún chả|Bún ốc
Việt Nam|Món bánh gói lá dong, ăn vào dịp Tết miền Bắc là bánh gì?|Bánh chưng|Bánh bao|Bánh xèo|Bánh mì
Việt Nam|Món ăn dịp Tết ở miền Nam, gói bằng lá chuối là bánh gì?|Bánh tét|Bánh cuốn|Bánh xèo|Bánh bò
Việt Nam|Bánh mì Việt Nam nổi tiếng thế giới vì có gì?|Giòn rụm cùng nhiều loại nhân|Chỉ có đường|Rất cay|Làm bằng nhựa
Việt Nam|Loại cà phê nổi tiếng ở Hà Nội làm từ trứng gọi là gì?|Cà phê trứng|Cà phê muối|Cà phê dừa|Cà phê sữa đá
Việt Nam|Áo truyền thống của phụ nữ Việt Nam là gì?|Áo dài|Kimono|Sari|Hanbok
Việt Nam|Chiếc mũ nón truyền thống của Việt Nam làm từ lá là gì?|Nón lá|Mũ len|Mũ lưỡi trai|Mũ bảo hiểm
Việt Nam|Dịp Tết cổ truyền của Việt Nam còn gọi là gì?|Tết Nguyên Đán|Tết Trung thu|Tết Đoan Ngọ|Tết Hàn thực
Việt Nam|Tết Trung thu vào ngày nào âm lịch?|Rằm tháng 8|Mùng 1 tháng 1|Mùng 5 tháng 5|Mùng 10 tháng 3
Việt Nam|Trẻ em thường làm gì vào đêm Trung thu?|Rước đèn, phá cỗ|Đốt pháo lớn|Đi trượt tuyết|Thả diều trên biển
Việt Nam|Trẻ em được nhận lì xì vào dịp nào?|Tết Nguyên Đán|Tết Trung thu|Ngày Quốc khánh|Ngày Nhà giáo
Việt Nam|Ngày Quốc tế Thiếu nhi là ngày nào?|1 tháng 6|8 tháng 3|20 tháng 10|20 tháng 11
Việt Nam|Ngày Nhà giáo Việt Nam là ngày nào?|20 tháng 11|8 tháng 3|1 tháng 6|2 tháng 9
Việt Nam|Ngày Quốc tế Phụ nữ là ngày nào?|8 tháng 3|20 tháng 11|1 tháng 5|1 tháng 6
Việt Nam|Ngày Phụ nữ Việt Nam là ngày nào?|20 tháng 10|8 tháng 3|20 tháng 11|1 tháng 6
Việt Nam|Ngày Quốc tế Lao động là ngày nào?|1 tháng 5|2 tháng 9|30 tháng 4|1 tháng 6
Việt Nam|Môn nghệ thuật dùng con rối biểu diễn trên mặt nước là gì?|Múa rối nước|Hát chèo|Cải lương|Ca trù
Việt Nam|Loại đàn một dây độc đáo của Việt Nam là đàn gì?|Đàn bầu|Đàn tranh|Đàn nhị|Đàn ghi-ta
Việt Nam|Dân ca quan họ nổi tiếng ở tỉnh nào?|Bắc Ninh|Cà Mau|Quảng Nam|Lâm Đồng
Việt Nam|Cồng chiêng nổi tiếng của vùng nào?|Tây Nguyên|Đồng bằng sông Cửu Long|Hà Nội|Biển miền Trung
Việt Nam|Nước ta có bao nhiêu dân tộc anh em?|54|45|64|100
Việt Nam|Dân tộc nào có số dân đông nhất ở Việt Nam?|Kinh|Tày|Mông|Thái
Việt Nam|Đơn vị tiền tệ của Việt Nam là gì?|Đồng|Đô la|Yên|Bạt
Việt Nam|Sân bay quốc tế lớn nhất của Hà Nội là sân bay nào?|Nội Bài|Tân Sơn Nhất|Cam Ranh|Phú Bài
Việt Nam|Sân bay lớn nhất TP. Hồ Chí Minh là sân bay nào?|Tân Sơn Nhất|Nội Bài|Đà Nẵng|Vân Đồn
Việt Nam|Chợ nổi tiếng nhất trung tâm TP. Hồ Chí Minh là chợ nào?|Chợ Bến Thành|Chợ Đồng Xuân|Chợ Cồn|Chợ Hàn
Việt Nam|Nhà thờ nổi tiếng ở TP. Hồ Chí Minh có tên là gì?|Nhà thờ Đức Bà|Nhà thờ Lớn Hà Nội|Chùa Một Cột|Chùa Hương
Việt Nam|Chợ nổi tiếng ở Hà Nội có nhiều hàng lụa, đồ gia dụng là chợ nào?|Chợ Đồng Xuân|Chợ Bến Thành|Chợ Hàn|Chợ Cồn
Việt Nam|Nghề làm gốm nổi tiếng ở Hà Nội là làng nào?|Bát Tràng|Đông Hồ|Vạn Phúc|Phù Lãng
Việt Nam|Tranh dân gian nổi tiếng làm từ giấy dó ở Bắc Ninh là tranh nào?|Tranh Đông Hồ|Tranh sơn dầu|Tranh Hàng Trống|Tranh thủy mặc
Việt Nam|Làng nghề nào nổi tiếng với nghề dệt lụa ở Hà Đông?|Vạn Phúc|Bát Tràng|Đông Hồ|Chuông
Việt Nam|Lễ hội xuống đồng đầu xuân của người Tày, Nùng ở miền núi phía Bắc là hội nào?|Hội Lồng Tồng|Hội Gióng|Hội Chùa Hương|Hội Đua thuyền
Việt Nam|Danh thắng nổi tiếng ở Ninh Bình thường gọi là "Hạ Long trên cạn" là nơi nào?|Tràng An – Tam Cốc|Cát Bà|Mũi Né|Đà Lạt
Việt Nam|Bãi biển nổi tiếng ở Nha Trang thuộc tỉnh nào?|Khánh Hòa|Quảng Ninh|Hà Nam|Điện Biên
Việt Nam|Đồi cát bay nổi tiếng nằm ở thành phố nào?|Phan Thiết|Hà Nội|Cần Thơ|Hải Phòng
Việt Nam|Hồ lớn nhất Hà Nội là hồ nào?|Hồ Tây|Hồ Gươm|Hồ Bảy Mẫu|Hồ Ba Bể
Việt Nam|Cầu nổi tiếng bắc qua sông Hồng, được xây từ thời Pháp, ở Hà Nội là cầu nào?|Cầu Long Biên|Cầu Rồng|Cầu Cần Thơ|Cầu Hàm Rồng
Việt Nam|Hầm đường bộ dài nổi tiếng nối Huế – Đà Nẵng là hầm nào?|Hầm Hải Vân|Hầm Thủ Thiêm|Hầm Kim Liên|Hầm Đèo Ngang
Việt Nam|Đèo nào nổi tiếng ở Tây Bắc, được gọi là "Vua của các đèo"?|Đèo Ô Quy Hồ|Đèo Hải Vân|Đèo Ngoạn Mục|Đèo Cả
Việt Nam|Tỉnh Điện Biên nổi tiếng với chiến thắng nào?|Điện Biên Phủ|Đống Đa|Chi Lăng|Bạch Đằng
Việt Nam|Cố đô Hoa Lư thuộc tỉnh nào?|Ninh Bình|Thanh Hóa|Hà Nam|Hải Dương
Việt Nam|Quần đảo nào là của Việt Nam ở biển Đông?|Hoàng Sa và Trường Sa|Bahamas|Hawaii|Maldives
Việt Nam|Biển bao quanh phía Đông Việt Nam được gọi là gì?|Biển Đông|Biển Chết|Biển Bắc|Biển Đỏ
Việt Nam|Mùa nào ở Hà Nội có thời tiết se lạnh, lá vàng rơi?|Mùa thu|Mùa hè|Mùa xuân|Mùa mưa
Việt Nam|Thức uống truyền thống từ lá, uống nóng ở Việt Nam là gì?|Trà (chè)|Nước ngọt|Sữa đậu nành|Nước mía
Việt Nam|Món rau muống thường được chế biến thế nào?|Xào hoặc luộc|Làm bánh kem|Nướng chocolate|Pha nước ép
Việt Nam|Thành phố Hải Phòng được gọi là thành phố gì?|Thành phố Hoa phượng đỏ|Thành phố ngàn hoa|Thành phố biển xanh|Thành phố sương mù
Việt Nam|Ai là tác giả bài thơ "Nam quốc sơn hà" theo truyền thuyết?|Lý Thường Kiệt|Trần Hưng Đạo|Nguyễn Trãi|Lê Lợi
Việt Nam|Vị tướng nào có câu "Nếu bệ hạ muốn hàng, xin hãy chém đầu thần trước"?|Trần Hưng Đạo|Lê Lợi|Quang Trung|Ngô Quyền
Việt Nam|Bà Triệu nổi tiếng với lời nói nào về chí khí?|Cưỡi cơn gió mạnh, đạp luồng sóng dữ|Có chí thì nên|Ăn quả nhớ kẻ trồng cây|Thương người như thể thương thân
Thế giới|Thủ đô của nước Pháp là thành phố nào?|Pa-ri|Luân Đôn|Rô-ma|Béc-lin
Thế giới|Thủ đô của nước Anh là thành phố nào?|Luân Đôn|Pa-ri|Mát-xcơ-va|Rô-ma
Thế giới|Thủ đô của Nhật Bản là thành phố nào?|Tô-ky-ô|Bắc Kinh|Xê-un|Băng Cốc
Thế giới|Thủ đô của Trung Quốc là thành phố nào?|Bắc Kinh|Tô-ky-ô|Xê-un|Hồng Kông
Thế giới|Thủ đô của Hàn Quốc là thành phố nào?|Xê-un|Tô-ky-ô|Bắc Kinh|Hà Nội
Thế giới|Thủ đô của Thái Lan là thành phố nào?|Băng Cốc|Viêng Chăn|Phnôm Pênh|Kuala Lumpur
Thế giới|Thủ đô của Lào là thành phố nào?|Viêng Chăn|Băng Cốc|Phnôm Pênh|Hà Nội
Thế giới|Thủ đô của Campuchia là thành phố nào?|Phnôm Pênh|Viêng Chăn|Băng Cốc|Gia-các-ta
Thế giới|Thủ đô của nước Mỹ là thành phố nào?|Oa-sinh-tơn|Niu Y-oóc|Lốt An-giơ-lét|Xan Phran-xít-cô
Thế giới|Thủ đô của nước Ý là thành phố nào?|Rô-ma|Mi-lan|Vơ-ni-xơ|Pa-ri
Thế giới|Thủ đô của nước Đức là thành phố nào?|Béc-lin|Mu-ních|Pa-ri|Viên
Thế giới|Thủ đô của nước Nga là thành phố nào?|Mát-xcơ-va|Xanh Pê-téc-bua|Kiev|Béc-lin
Thế giới|Thủ đô của nước Úc là thành phố nào?|Can-be-ra|Xít-ni|Men-bơn|Pơ-thơ
Thế giới|Thủ đô của Ai Cập là thành phố nào?|Cai-rô|A-lếch-xan-đri-a|Lúc-xo|A-xu-an
Thế giới|Thủ đô của Ấn Độ là thành phố nào?|Niu Đê-li|Mum-bai|Ca-ra-chi|Đắc-ca
Thế giới|Thủ đô của Ca-na-đa là thành phố nào?|Ốt-ta-oa|Tô-rôn-tô|Van-cu-vơ|Mông-rê-an
Thế giới|Thủ đô của Singapore là thành phố nào?|Singapore|Kuala Lumpur|Gia-các-ta|Manila
Thế giới|Thế giới có mấy châu lục?|Bảy|Năm|Sáu|Chín
Thế giới|Châu lục nào lớn nhất thế giới?|Châu Á|Châu Phi|Châu Âu|Châu Mỹ
Thế giới|Việt Nam thuộc châu lục nào?|Châu Á|Châu Âu|Châu Phi|Châu Mỹ
Thế giới|Châu lục nào lạnh nhất, phủ băng quanh năm?|Châu Nam Cực|Châu Phi|Châu Á|Châu Úc
Thế giới|Đỉnh núi cao nhất thế giới là đỉnh nào?|Ê-vơ-rét|Phan-xi-păng|Alps|Kilimanjaro
Thế giới|Con sông nào chảy qua Ai Cập, nổi tiếng thế giới cổ đại?|Sông Nin|Sông Hồng|Sông Hằng|Sông Mê Công
Thế giới|Công trình nào là biểu tượng của nước Pháp?|Tháp Eiffel|Tượng Nữ thần Tự do|Đấu trường La Mã|Taj Mahal
Thế giới|Công trình biểu tượng của nước Mỹ ở New York là gì?|Tượng Nữ thần Tự do|Tháp Eiffel|Tháp Nghiêng Pi-sa|Cầu Cổng Vàng Nhật
Thế giới|Công trình dài nhất thế giới ở Trung Quốc là gì?|Vạn Lý Trường Thành|Tử Cấm Thành|Cố Cung|Kim tự tháp
Thế giới|Kim tự tháp nổi tiếng nhất nằm ở nước nào?|Ai Cập|Trung Quốc|Ấn Độ|Hy Lạp
Thế giới|Đền Taj Mahal nổi tiếng nằm ở nước nào?|Ấn Độ|Thái Lan|Nhật Bản|Ai Cập
Thế giới|Đấu trường La Mã cổ nổi tiếng nằm ở nước nào?|Ý|Hy Lạp|Anh|Tây Ban Nha
Thế giới|Tháp nghiêng nổi tiếng thế giới nằm ở thành phố Pi-sa thuộc nước nào?|Ý|Pháp|Anh|Đức
Thế giới|Đồng hồ Big Ben nổi tiếng nằm ở nước nào?|Anh|Pháp|Đức|Mỹ
Thế giới|Nhà hát Con sò nổi tiếng nằm ở nước nào?|Úc|Nhật Bản|Canada|Brazil
Thế giới|Nước nào nổi tiếng với những cối xay gió và hoa tulip?|Hà Lan|Thụy Điển|Ai Cập|Mông Cổ
Thế giới|Nước nào nổi tiếng với sô-cô-la, đồng hồ và núi Alps?|Thụy Sĩ|Nhật Bản|Mông Cổ|Ấn Độ
Thế giới|Đất nước nào nổi tiếng với hoa anh đào và tàu cao tốc?|Nhật Bản|Việt Nam|Brazil|Ai Cập
Thế giới|Đất nước nào có loài thú căng-gu-ru và koala?|Úc|Ấn Độ|Mỹ|Nga
Thế giới|Quốc gia nào được gọi là xứ sở Kim chi?|Hàn Quốc|Nhật Bản|Thái Lan|Trung Quốc
Thế giới|Món ăn nổi tiếng của nước Ý là món nào?|Pizza|Sushi|Kim chi|Tacos
Thế giới|Món ăn nổi tiếng của Nhật Bản gồm cơm và cá sống là món nào?|Sushi|Pizza|Hamburger|Pad Thai
Thế giới|Quốc gia nào có loài gấu trúc đặc hữu?|Trung Quốc|Nhật Bản|Hàn Quốc|Ấn Độ
Thế giới|Lễ hội nào diễn ra vào ngày 25 tháng 12?|Giáng sinh|Tết Nguyên Đán|Trung thu|Halloween
Thế giới|Ông già Noel thường tặng gì cho trẻ em?|Quà|Tiền thật|Đất|Sách giáo khoa
Thế giới|Lễ hội Halloween là vào ngày nào?|31 tháng 10|25 tháng 12|1 tháng 1|14 tháng 2
Thế giới|Ngày Tình yêu Valentine là ngày nào?|14 tháng 2|1 tháng 4|25 tháng 12|8 tháng 3
Thế giới|Đại hội Thể thao Olympic tổ chức mấy năm một lần?|4 năm|1 năm|2 năm|10 năm
Thế giới|Biểu tượng của Olympic có mấy vòng tròn?|5 vòng|3 vòng|4 vòng|10 vòng
Thế giới|World Cup bóng đá tổ chức mấy năm một lần?|4 năm|2 năm|1 năm|10 năm
Thế giới|Một đội bóng đá thi đấu trên sân có bao nhiêu cầu thủ?|11|9|7|15
Thế giới|Môn thể thao nào được gọi là "môn thể thao vua"?|Bóng đá|Cờ vua|Bơi lội|Cầu lông
Thế giới|Cờ vua được chơi trên bàn cờ có bao nhiêu ô?|64|32|100|81
Thế giới|Mỗi bên trong ván cờ vua có bao nhiêu quân?|16|8|10|32
Thế giới|Quốc gia nào là chủ nhân World Cup 2022?|Ác-hen-ti-na|Pháp|Brazil|Đức
Thế giới|Ngôn ngữ chính ở nước Anh và Mỹ là tiếng gì?|Tiếng Anh|Tiếng Pháp|Tiếng Đức|Tiếng Ý
Thế giới|Người dân Trung Quốc chủ yếu nói tiếng gì?|Tiếng Trung|Tiếng Nhật|Tiếng Hàn|Tiếng Việt
Thế giới|Bộ phim hoạt hình chuột Mickey do hãng nào tạo ra?|Walt Disney|Pixar|DreamWorks|Ghibli
Thế giới|Nhà hoạt hình Nhật nổi tiếng với "Hàng xóm của tôi là Totoro" là hãng nào?|Ghibli|Disney|Marvel|DC
Thế giới|Nhân vật Doraemon đến từ nước nào?|Nhật Bản|Hàn Quốc|Trung Quốc|Mỹ
Thế giới|Đồ chơi lắp ráp Lego xuất xứ từ nước nào?|Đan Mạch|Việt Nam|Nga|Ấn Độ
Thế giới|Nước nào có lá cờ với hình tròn đỏ trên nền trắng?|Nhật Bản|Mỹ|Pháp|Nga
Thế giới|Cờ nước Mỹ có đặc điểm gì?|Nhiều ngôi sao và sọc|Một mặt trời|Một chữ thập đỏ|Một hình tròn
Thế giới|Biển nào nổi bật vì nước rất mặn, người nằm trên mặt nước không chìm?|Biển Chết|Biển Đông|Biển Bắc|Biển Đen
Thế giới|Thác nước nổi tiếng nằm giữa Mỹ và Canada là thác nào?|Thác Niagara|Thác Bản Giốc|Thác Victoria|Thác Iguazu
Thế giới|Thác Bản Giốc nằm ở tỉnh nào của Việt Nam?|Cao Bằng|Điện Biên|Lâm Đồng|Cà Mau
Thế giới|Sa mạc Sa-ha-ra nằm ở châu lục nào?|Châu Phi|Châu Á|Châu Âu|Châu Úc
Thế giới|Rừng Amazon nằm chủ yếu ở nước nào?|Brazil|Việt Nam|Ai Cập|Nhật Bản
Thế giới|Nước nào rộng nhất thế giới?|Nga|Canada|Mỹ|Việt Nam
Thế giới|Nước nào nhỏ nhất thế giới?|Va-ti-căng|Singapore|Nhật Bản|Úc
Thế giới|Đảo quốc lớn nhất ở Đông Nam Á nổi tiếng với đảo Bali là nước nào?|In-đô-nê-xi-a|Thái Lan|Lào|Myanmar
Thế giới|Biểu tượng "đền Ăng-co Vát" nổi tiếng là của nước nào?|Cam-pu-chia|Lào|Thái Lan|Việt Nam
Thế giới|Đồng tiền của Nhật Bản là gì?|Yên|Đô la|Won|Bạt
Thế giới|Đồng tiền của nước Mỹ là gì?|Đô la|Yên|Euro|Bảng Anh
Thế giới|Đồng tiền chung của nhiều nước châu Âu là gì?|Euro|Đô la|Yên|Rúp
Thế giới|Nhà bác học nào được gọi là "nữ hoàng khoa học" hai lần đạt Nobel?|Ma-ri Quy-ri|Ma-ri Cu-ri-ốc|Mai Thanh|Ôn Hà?
Tiếng Việt & Tiếng Anh|Bảng chữ cái tiếng Việt có bao nhiêu chữ cái?|29|24|26|30
Tiếng Việt & Tiếng Anh|Tiếng Việt có bao nhiêu thanh điệu?|6|3|5|8
Tiếng Việt & Tiếng Anh|Từ "học sinh" có mấy tiếng?|2|1|3|4
Tiếng Việt & Tiếng Anh|Cuối câu hỏi ta dùng dấu gì?|Dấu chấm hỏi|Dấu chấm|Dấu phẩy|Dấu chấm than
Tiếng Việt & Tiếng Anh|Cuối câu cảm xúc, ngạc nhiên ta thường dùng dấu gì?|Dấu chấm than|Dấu chấm|Dấu phẩy|Dấu hai chấm
Tiếng Việt & Tiếng Anh|Cuối câu kể ta dùng dấu gì?|Dấu chấm|Dấu chấm hỏi|Dấu chấm than|Dấu ngoặc kép
Tiếng Việt & Tiếng Anh|Từ trái nghĩa với "cao" là gì?|Thấp|To|Dài|Rộng
Tiếng Việt & Tiếng Anh|Từ trái nghĩa với "nóng" là gì?|Lạnh|Ấm|Bỏng|Cháy
Tiếng Việt & Tiếng Anh|Từ trái nghĩa với "sáng" là gì?|Tối|Trắng|Nhanh|Vui
Tiếng Việt & Tiếng Anh|Từ trái nghĩa với "buồn" là gì?|Vui|Khóc|Giận|Sợ
Tiếng Việt & Tiếng Anh|Từ trái nghĩa với "chăm chỉ" là gì?|Lười biếng|Siêng năng|Cần cù|Chịu khó
Tiếng Việt & Tiếng Anh|Từ trái nghĩa với "giỏi" là gì?|Kém|Khá|Tốt|Xuất sắc
Tiếng Việt & Tiếng Anh|Từ trái nghĩa với "nhanh" là gì?|Chậm|Mạnh|Lớn|Sáng
Tiếng Việt & Tiếng Anh|Từ trái nghĩa với "to" là gì?|Nhỏ|Dài|Cao|Rộng
Tiếng Việt & Tiếng Anh|Từ trái nghĩa với "ngày" là gì?|Đêm|Sáng|Chiều|Trưa
Tiếng Việt & Tiếng Anh|Từ trái nghĩa với "yêu thương" là gì?|Ghét bỏ|Quý mến|Nhớ nhung|Thân thiết
Tiếng Việt & Tiếng Anh|Từ đồng nghĩa với "to lớn" là gì?|Khổng lồ|Bé nhỏ|Thấp bé|Nhỏ xíu
Tiếng Việt & Tiếng Anh|Từ đồng nghĩa với "chăm chỉ" là gì?|Siêng năng|Lười biếng|Bỏ bê|Cẩu thả
Tiếng Việt & Tiếng Anh|Từ đồng nghĩa với "xinh đẹp" là gì?|Xinh xắn|Xấu xí|Tầm thường|Hung dữ
Tiếng Việt & Tiếng Anh|Từ đồng nghĩa với "học sinh" là gì?|Học trò|Thầy giáo|Công nhân|Bác sĩ
Tiếng Việt & Tiếng Anh|Từ nào là từ láy?|Lấp lánh|Bàn ghế|Quần áo|Sách vở
Tiếng Việt & Tiếng Anh|Từ nào sau đây cũng là từ láy?|Xinh xắn|Cây cối|Hoa lá|Nhà cửa
Tiếng Việt & Tiếng Anh|Từ nào là từ ghép?|Bàn ghế|Lấp lánh|Xanh xanh|Đỏ đỏ
Tiếng Việt & Tiếng Anh|Từ nào chỉ một con vật?|Con mèo|Quyển sách|Cái bút|Đám mây
Tiếng Việt & Tiếng Anh|Từ nào chỉ một đồ vật?|Cái bàn|Con chó|Bác sĩ|Mùa xuân
Tiếng Việt & Tiếng Anh|Từ nào chỉ hoạt động?|Chạy|Đẹp|Xanh|Cao
Tiếng Việt & Tiếng Anh|Từ nào chỉ đặc điểm, màu sắc?|Xanh|Chạy|Ăn|Ngủ
Tiếng Việt & Tiếng Anh|Từ nào chỉ người?|Cô giáo|Con mèo|Quả táo|Cây bàng
Tiếng Việt & Tiếng Anh|Tiếng nào có vần "ang" trong các tiếng sau?|Sáng|Sách|Súng|Sống
Tiếng Việt & Tiếng Anh|Tiếng nào viết đúng chính tả?|Sáng sủa|Xáng xủa|Sáng xủa|Xáng sủa
Tiếng Việt & Tiếng Anh|Chữ nào viết đúng chính tả?|Chăm chỉ|Trăm chỉ|Chăm trỉ|Trăm trỉ
Tiếng Việt & Tiếng Anh|Điền vào chỗ trống: "Uống nước nhớ ...."|Nguồn|Mưa|Sông|Biển
Tiếng Việt & Tiếng Anh|Điền vào chỗ trống: "Ăn quả nhớ kẻ trồng ...."|Cây|Hoa|Rau|Nước
Tiếng Việt & Tiếng Anh|Điền vào chỗ trống: "Có công mài sắt có ngày nên ...."|Kim|Đao|Búa|Dao
Tiếng Việt & Tiếng Anh|Điền vào chỗ trống: "Một cây làm chẳng nên non, ba cây chụm lại nên hòn núi ...."|Cao|Thấp|To|Nhỏ
Tiếng Việt & Tiếng Anh|Điền vào chỗ trống: "Lá lành đùm lá ...."|Rách|Xanh|Vàng|Khô
Tiếng Việt & Tiếng Anh|Điền vào chỗ trống: "Thương người như thể thương ...."|Thân|Mình|Con|Bạn
Tiếng Việt & Tiếng Anh|Điền vào chỗ trống: "Anh em như thể tay ...."|Chân|Mắt|Tai|Mũi
Tiếng Việt & Tiếng Anh|Điền vào chỗ trống: "Chị ngã em ...."|Nâng|Cười|Chạy|Trốn
Tiếng Việt & Tiếng Anh|Điền vào chỗ trống: "Đi một ngày đàng, học một sàng ...."|Khôn|Đẹp|Vàng|Bạc
Tiếng Việt & Tiếng Anh|Điền vào chỗ trống: "Gần mực thì đen, gần đèn thì ...."|Rạng|Tối|Mờ|Cháy
Tiếng Việt & Tiếng Anh|Điền vào chỗ trống: "Học ăn, học nói, học gói, học ...."|Mở|Chạy|Hát|Ngủ
Tiếng Việt & Tiếng Anh|Điền vào chỗ trống: "Tốt gỗ hơn tốt nước ...."|Sơn|Mưa|Biển|Sông
Tiếng Việt & Tiếng Anh|Điền vào chỗ trống: "Công cha như núi Thái Sơn, nghĩa mẹ như nước trong ... chảy ra."|Nguồn|Sông|Mưa|Biển
Tiếng Việt & Tiếng Anh|Điền vào chỗ trống: "Bầu ơi thương lấy bí cùng, tuy rằng khác giống nhưng chung một ...."|Giàn|Nhà|Nước|Vườn
Tiếng Việt & Tiếng Anh|Điền vào chỗ trống: "Có chí thì ...."|Nên|Mệt|Buồn|Sợ
Tiếng Việt & Tiếng Anh|Điền vào chỗ trống: "Lời nói chẳng mất tiền mua, lựa lời mà nói cho ... lòng nhau."|Vừa|Đẹp|Buồn|Mệt
Tiếng Việt & Tiếng Anh|Thành ngữ "Nhanh như sóc" muốn nói điều gì?|Rất nhanh nhẹn|Rất chậm|Rất to|Rất buồn
Tiếng Việt & Tiếng Anh|Thành ngữ "Chậm như rùa" muốn nói điều gì?|Rất chậm chạp|Rất nhanh|Rất cao|Rất sáng
Tiếng Việt & Tiếng Anh|Thành ngữ "Khỏe như voi" muốn nói điều gì?|Rất khỏe mạnh|Rất nhỏ|Rất chậm|Rất ồn
Tiếng Việt & Tiếng Anh|Thành ngữ "Ngọt như đường" muốn nói điều gì?|Rất ngọt|Rất đắng|Rất mặn|Rất chua
Tiếng Việt & Tiếng Anh|Thành ngữ "Nhẹ như bông" muốn nói điều gì?|Rất nhẹ|Rất nặng|Rất to|Rất đắt
Tiếng Việt & Tiếng Anh|Thành ngữ "Đen như than" muốn nói điều gì?|Rất đen|Rất trắng|Rất xanh|Rất vàng
Tiếng Việt & Tiếng Anh|Tên một loài hoa trong các từ sau là gì?|Hoa sen|Con mèo|Bút chì|Mặt trời
Tiếng Việt & Tiếng Anh|Hello có nghĩa là gì trong tiếng Việt?|Xin chào|Tạm biệt|Cảm ơn|Xin lỗi
Tiếng Việt & Tiếng Anh|Goodbye có nghĩa là gì?|Tạm biệt|Xin chào|Cảm ơn|Xin lỗi
Tiếng Việt & Tiếng Anh|Thank you có nghĩa là gì?|Cảm ơn|Xin lỗi|Xin chào|Tạm biệt
Tiếng Việt & Tiếng Anh|Sorry có nghĩa là gì?|Xin lỗi|Cảm ơn|Xin chào|Tạm biệt
Tiếng Việt & Tiếng Anh|Please có nghĩa là gì?|Làm ơn|Cảm ơn|Tạm biệt|Xin lỗi
Tiếng Việt & Tiếng Anh|Dog là con vật nào?|Con chó|Con mèo|Con gà|Con cá
Tiếng Việt & Tiếng Anh|Cat là con vật nào?|Con mèo|Con chó|Con chim|Con vịt
Tiếng Việt & Tiếng Anh|Bird là con vật nào?|Con chim|Con cá|Con chó|Con mèo
Tiếng Việt & Tiếng Anh|Fish là con vật nào?|Con cá|Con chim|Con mèo|Con gà
Tiếng Việt & Tiếng Anh|Elephant là con vật nào?|Con voi|Con hổ|Con khỉ|Con nai
Tiếng Việt & Tiếng Anh|Tiger là con vật nào?|Con hổ|Con sư tử|Con mèo|Con chó
Tiếng Việt & Tiếng Anh|Monkey là con vật nào?|Con khỉ|Con voi|Con cá|Con chuột
Tiếng Việt & Tiếng Anh|Rabbit là con vật nào?|Con thỏ|Con chuột|Con mèo|Con heo
Tiếng Việt & Tiếng Anh|Apple là quả gì?|Quả táo|Quả chuối|Quả cam|Quả nho
Tiếng Việt & Tiếng Anh|Banana là quả gì?|Quả chuối|Quả táo|Quả cam|Quả xoài
Tiếng Việt & Tiếng Anh|Orange là quả gì?|Quả cam|Quả chuối|Quả dưa hấu|Quả nho
Tiếng Việt & Tiếng Anh|Red là màu gì?|Màu đỏ|Màu xanh|Màu vàng|Màu đen
Tiếng Việt & Tiếng Anh|Blue là màu gì?|Màu xanh dương|Màu đỏ|Màu vàng|Màu trắng
Tiếng Việt & Tiếng Anh|Yellow là màu gì?|Màu vàng|Màu đỏ|Màu tím|Màu đen
Tiếng Việt & Tiếng Anh|Green là màu gì?|Màu xanh lá|Màu vàng|Màu hồng|Màu cam
Tiếng Việt & Tiếng Anh|Black là màu gì?|Màu đen|Màu trắng|Màu đỏ|Màu xanh
Tiếng Việt & Tiếng Anh|White là màu gì?|Màu trắng|Màu đen|Màu vàng|Màu tím
Tiếng Việt & Tiếng Anh|Pink là màu gì?|Màu hồng|Màu đỏ|Màu cam|Màu nâu
Tiếng Việt & Tiếng Anh|One là số mấy?|Số 1|Số 2|Số 3|Số 10
Tiếng Việt & Tiếng Anh|Two là số mấy?|Số 2|Số 1|Số 3|Số 12
Tiếng Việt & Tiếng Anh|Three là số mấy?|Số 3|Số 2|Số 4|Số 13
Tiếng Việt & Tiếng Anh|Five là số mấy?|Số 5|Số 4|Số 6|Số 15
Tiếng Việt & Tiếng Anh|Ten là số mấy?|Số 10|Số 1|Số 100|Số 20
Tiếng Việt & Tiếng Anh|Mother có nghĩa là gì?|Mẹ|Bố|Chị|Anh
Tiếng Việt & Tiếng Anh|Father có nghĩa là gì?|Bố|Mẹ|Ông|Cô
Tiếng Việt & Tiếng Anh|Sister có nghĩa là gì?|Chị hoặc em gái|Anh hoặc em trai|Bà|Chú
Tiếng Việt & Tiếng Anh|Brother có nghĩa là gì?|Anh hoặc em trai|Chị hoặc em gái|Mẹ|Cô
Tiếng Việt & Tiếng Anh|Book có nghĩa là gì?|Quyển sách|Cái bút|Cái bàn|Cái ghế
Tiếng Việt & Tiếng Anh|School có nghĩa là gì?|Trường học|Bệnh viện|Công viên|Nhà hàng
Tiếng Việt & Tiếng Anh|Water có nghĩa là gì?|Nước|Lửa|Gió|Đất
Tiếng Việt & Tiếng Anh|Milk có nghĩa là gì?|Sữa|Nước|Trà|Cà phê
Tiếng Việt & Tiếng Anh|Sun có nghĩa là gì?|Mặt Trời|Mặt Trăng|Ngôi sao|Đám mây
Tiếng Việt & Tiếng Anh|Moon có nghĩa là gì?|Mặt Trăng|Mặt Trời|Ngôi sao|Đám mây
Tiếng Việt & Tiếng Anh|Star có nghĩa là gì?|Ngôi sao|Mặt Trăng|Đám mây|Cơn mưa
Tiếng Việt & Tiếng Anh|House có nghĩa là gì?|Ngôi nhà|Con đường|Cái cây|Con sông
Tiếng Việt & Tiếng Anh|Tree có nghĩa là gì?|Cái cây|Ngôi nhà|Con sông|Bông hoa
Tiếng Việt & Tiếng Anh|Flower có nghĩa là gì?|Bông hoa|Cái cây|Con chim|Quả táo
Tiếng Việt & Tiếng Anh|Eye có nghĩa là gì?|Mắt|Tai|Mũi|Miệng
Tiếng Việt & Tiếng Anh|Nose có nghĩa là gì?|Mũi|Mắt|Tai|Miệng
Tiếng Việt & Tiếng Anh|Hand có nghĩa là gì?|Bàn tay|Bàn chân|Cái đầu|Cái mũi
Tiếng Việt & Tiếng Anh|Monday là thứ mấy trong tuần?|Thứ Hai|Thứ Ba|Chủ nhật|Thứ Sáu
Tiếng Việt & Tiếng Anh|Sunday là ngày nào trong tuần?|Chủ nhật|Thứ Hai|Thứ Bảy|Thứ Tư
Tiếng Việt & Tiếng Anh|How are you? có nghĩa là gì?|Bạn khỏe không?|Bạn tên là gì?|Bạn bao nhiêu tuổi?|Bạn ở đâu?
Tiếng Việt & Tiếng Anh|What is your name? có nghĩa là gì?|Bạn tên là gì?|Bạn khỏe không?|Bạn bao nhiêu tuổi?|Bạn thích gì?
Tiếng Việt & Tiếng Anh|Good morning có nghĩa là gì?|Chào buổi sáng|Chào buổi tối|Chúc ngủ ngon|Tạm biệt
Tiếng Việt & Tiếng Anh|Good night có nghĩa là gì?|Chúc ngủ ngon|Chào buổi sáng|Xin chào|Cảm ơn
Đạo đức & Kỹ năng sống|Khi nhặt được của rơi, em nên làm gì?|Trả lại cho người mất hoặc nhờ cô, chú công an|Giữ lại cho mình|Vứt đi|Đem khoe với bạn
Đạo đức & Kỹ năng sống|Khi thấy cụ già lên xe buýt mà không có chỗ ngồi, em nên làm gì?|Nhường chỗ cho cụ|Giả vờ không thấy|Chạy ra chỗ khác|Giành chỗ ngồi
Đạo đức & Kỹ năng sống|Khi bạn bị ngã, em nên làm gì?|Đỡ bạn dậy, hỏi thăm bạn|Cười bạn|Bỏ đi|Chụp ảnh đăng mạng
Đạo đức & Kỹ năng sống|Khi được người khác giúp đỡ, em nên nói gì?|Cảm ơn|Không nói gì|Xin lỗi|Tạm biệt
Đạo đức & Kỹ năng sống|Khi em làm sai điều gì, em nên nói gì?|Xin lỗi|Đổ lỗi cho bạn|Giấu đi|Giận dỗi
Đạo đức & Kỹ năng sống|Khi muốn xin cái gì, em nên nói thế nào?|Xin ạ / làm ơn|Đưa đây|Cho tôi ngay|Không nói gì
Đạo đức & Kỹ năng sống|Số điện thoại gọi công an ở Việt Nam là gì?|113|114|115|111
Đạo đức & Kỹ năng sống|Số điện thoại gọi cứu hỏa ở Việt Nam là gì?|114|113|115|111
Đạo đức & Kỹ năng sống|Số điện thoại gọi cấp cứu y tế ở Việt Nam là gì?|115|113|114|111
Đạo đức & Kỹ năng sống|Tổng đài quốc gia bảo vệ trẻ em ở Việt Nam là số nào?|111|113|114|115
Đạo đức & Kỹ năng sống|Khi thấy đám cháy, em cần làm gì đầu tiên?|Chạy ra nơi an toàn và gọi người lớn, gọi 114|Đứng xem|Chạy vào cứu đồ chơi|Tự dập bằng tay
Đạo đức & Kỹ năng sống|Khi qua đường, đèn đỏ có nghĩa là gì?|Dừng lại|Đi nhanh|Đi chậm|Chạy qua
Đạo đức & Kỹ năng sống|Khi qua đường, đèn xanh dành cho người đi bộ có nghĩa là gì?|Được đi (nhìn kỹ hai bên)|Phải dừng|Phải chạy|Phải quay lại
Đạo đức & Kỹ năng sống|Em nên đi bộ qua đường ở đâu?|Vạch kẻ đường dành cho người đi bộ|Giữa đường|Sau xe tải|Trên cầu vượt chơi đùa
Đạo đức & Kỹ năng sống|Nếu người lạ cho kẹo và rủ đi cùng, em nên làm gì?|Từ chối, rời đi và báo người lớn|Đi theo|Nhận kẹo ăn ngay|Cho địa chỉ nhà
Đạo đức & Kỹ năng sống|Nếu em bị lạc ở nơi đông người, em nên làm gì?|Tìm cô chú công an hoặc nhân viên cửa hàng nhờ giúp|Đi theo người lạ|Khóc và chạy lung tung|Trốn vào góc
Đạo đức & Kỹ năng sống|Em nên nhớ thông tin nào để lỡ lạc có thể báo người giúp?|Tên bố mẹ và số điện thoại|Màu sắc yêu thích|Món đồ chơi|Tên con vật yêu thích
Đạo đức & Kỹ năng sống|Khi ở nhà một mình, có người lạ gõ cửa, em nên làm gì?|Không mở cửa, gọi cho bố mẹ|Mở cửa ngay|Mời vào nhà|Mở cửa sổ nhìn xuống
Đạo đức & Kỹ năng sống|Em có được chạm vào ổ điện, dây điện hở không?|Không, rất nguy hiểm|Có, nếu tay ướt|Có, để thử xem|Có, khi bố mẹ không biết
Đạo đức & Kỹ năng sống|Em có được chơi diêm, bật lửa không?|Không, rất nguy hiểm|Có, nếu thích|Có, nơi vắng người|Có, trong phòng ngủ
Đạo đức & Kỹ năng sống|Khi đi xe máy cùng bố mẹ, em phải làm gì?|Đội mũ bảo hiểm|Đứng trên yên|Buông hai tay|Xoay người nhìn quanh
Đạo đức & Kỹ năng sống|Khi ngồi trên xe ô tô, em nên làm gì?|Thắt dây an toàn|Ngồi lên ghế|Thò tay ra ngoài|Đứng nhảy nhót
Đạo đức & Kỹ năng sống|Khi bơi, em nên bơi ở đâu để an toàn?|Nơi có người lớn trông và có phao|Một mình ở sông|Chỗ nước sâu|Chỗ không ai biết
Đạo đức & Kỹ năng sống|Khi bạn bị bạn khác trêu chọc, bắt nạt, em nên làm gì?|Bênh vực bạn và báo thầy cô|Cười theo|Bỏ mặc|Đánh lại
Đạo đức & Kỹ năng sống|Khi em bị bắt nạt, em nên làm gì?|Nói với bố mẹ, thầy cô|Giấu kín|Trả thù|Nghỉ học
Đạo đức & Kỹ năng sống|Khi có người chạm vào cơ thể em mà em không thích, em nên làm gì?|Nói "không", bỏ đi và kể với bố mẹ|Im lặng|Cho phép|Giấu kín
Đạo đức & Kỹ năng sống|Khi em giận dữ, cách nào tốt nhất?|Hít thở sâu, đếm đến 10|Đập đồ|La hét|Đánh bạn
Đạo đức & Kỹ năng sống|Khi em buồn, em nên làm gì?|Nói chuyện với người thân|Giấu trong lòng|Làm đau mình|Không ăn
Đạo đức & Kỹ năng sống|Khi em sợ hãi, em nên làm gì?|Nói với người lớn em tin tưởng|Giấu kín|Chạy trốn mãi|Làm đau bạn
Đạo đức & Kỹ năng sống|Nói dối là điều như thế nào?|Không tốt|Rất tốt|Giỏi giang|Đáng khen
Đạo đức & Kỹ năng sống|Giữ lời hứa là điều như thế nào?|Đáng quý|Không cần thiết|Đáng chê|Vô ích
Đạo đức & Kỹ năng sống|Chia sẻ đồ chơi với bạn là điều như thế nào?|Tốt, được mọi người yêu quý|Xấu|Ngốc|Không nên
Đạo đức & Kỹ năng sống|Xếp hàng khi chờ đợi là điều như thế nào?|Văn minh, lịch sự|Mất thời gian|Không cần|Ngốc nghếch
Đạo đức & Kỹ năng sống|Em nên xưng hô với người lớn như thế nào?|Lễ phép, có "ạ"|Gọi tên trống không|Quát to|Bỏ qua
Đạo đức & Kỹ năng sống|Khi người lớn đang nói, em nên làm gì?|Lắng nghe, không ngắt lời|Cắt ngang|Chạy đi|Hét to
Đạo đức & Kỹ năng sống|Khi chào hỏi người lớn, em nên làm gì?|Khoanh tay, chào "ạ"|Quay mặt đi|Lẩm bẩm|Cười chê
Đạo đức & Kỹ năng sống|Khi đến nhà bạn chơi, em nên làm gì?|Xin phép trước khi dùng đồ|Tự ý lục đồ|Làm bừa bộn|Không chào ai
Đạo đức & Kỹ năng sống|Khi ăn cơm, em nên làm gì?|Mời người lớn trước|Ăn trước|Vừa ăn vừa chạy|Ăn một mình
Đạo đức & Kỹ năng sống|Khi ăn xong, em nên làm gì?|Dọn bát đũa giúp mẹ|Bỏ đó đi chơi|Ném đồ ăn|Chê món ăn
Đạo đức & Kỹ năng sống|Khi bố mẹ đi làm về, em nên làm gì?|Chào hỏi, giúp bố mẹ|Mặc kệ|Đòi quà|Trốn trong phòng
Đạo đức & Kỹ năng sống|Khi bạn gặp khó khăn trong học tập, em nên làm gì?|Giúp đỡ bạn|Cười chê|Bỏ mặc|Không chơi cùng
Đạo đức & Kỹ năng sống|Học bài đúng giờ giúp em điều gì?|Giỏi hơn và có thời gian chơi|Mệt hơn|Buồn ngủ hơn|Mất bạn
Đạo đức & Kỹ năng sống|Đi ngủ sớm giúp em điều gì?|Khỏe mạnh, học tốt hơn|Mệt mỏi|Hay quên|Bị ốm
Đạo đức & Kỹ năng sống|Vì sao em nên chăm sóc em nhỏ?|Em yêu thương và giúp đỡ gia đình|Để được quà|Để khoe|Vì bị ép
Đạo đức & Kỹ năng sống|Việc nào là việc nhà em có thể giúp bố mẹ?|Quét nhà, gấp quần áo|Đập đồ|Nấu ăn một mình bằng bếp|Leo trèo
Đạo đức & Kỹ năng sống|Tự dọn đồ chơi sau khi chơi là điều gì?|Biết tự lập, ngăn nắp|Mất thời gian|Không cần|Lười biếng
Đạo đức & Kỹ năng sống|Em nên làm gì khi đồ chơi bị hỏng?|Nhờ người lớn giúp sửa|Quăng đi|Đổ lỗi|Khóc mãi
Đạo đức & Kỹ năng sống|Em nên làm gì khi cô giáo giao bài tập khó?|Cố gắng, hỏi lại thầy cô nếu cần|Bỏ qua|Chép bài bạn|Giận dỗi
Đạo đức & Kỹ năng sống|Chép bài của bạn khi kiểm tra là điều như thế nào?|Không trung thực|Thông minh|Đáng khen|Bình thường
Đạo đức & Kỹ năng sống|Trung thực là gì?|Nói thật, làm thật|Nói dối khéo|Nói thầm|Nói nhỏ
Đạo đức & Kỹ năng sống|Kiên trì là gì?|Cố gắng đến cùng, không bỏ cuộc|Bỏ cuộc nhanh|Làm cho xong|Nhờ người làm hộ
Đạo đức & Kỹ năng sống|Biết ơn là gì?|Nhớ và cảm kích người đã giúp mình|Quên đi|Đòi trả ơn|Làm ngơ
Đạo đức & Kỹ năng sống|Cảm xúc nào xuất hiện khi em làm điều tốt?|Vui và tự hào|Buồn|Giận|Sợ
Đạo đức & Kỹ năng sống|Điều nào thể hiện tình yêu thương gia đình?|Ôm bố mẹ, nói lời yêu thương|Cãi lại|Giấu giếm|Bỏ nhà đi
Đạo đức & Kỹ năng sống|Điều nào thể hiện sự tôn trọng thầy cô?|Chào hỏi, lắng nghe, nghe lời|Nói leo|Làm ồn|Ném giấy
Đạo đức & Kỹ năng sống|Thái độ nào đúng khi bạn có điểm cao hơn em?|Chúc mừng bạn và cố gắng hơn|Ghen ghét|Chê bai|Giận dỗi
Đạo đức & Kỹ năng sống|Khi em thắng trò chơi, em nên làm gì?|Vui vẻ, không chê người thua|Chê bạn|Khoe quá mức|Quay mặt đi
Đạo đức & Kỹ năng sống|Khi em thua trò chơi, em nên làm gì?|Chúc mừng người thắng, rút kinh nghiệm|Giận dỗi|Đập đồ|Bỏ chơi
Đạo đức & Kỹ năng sống|Khi bạn nhờ em giúp, em nên làm gì?|Giúp nếu em có thể|Từ chối thô lỗ|Cười bạn|Bỏ đi
Đạo đức & Kỹ năng sống|Khi bạn nói điều em không đồng ý, em nên làm gì?|Lịch sự nêu ý kiến của em|La hét|Chửi bạn|Bỏ đi
Đạo đức & Kỹ năng sống|Khi em không biết điều gì, em nên làm gì?|Hỏi người lớn hoặc tra sách|Đoán bừa|Giả vờ biết|Bỏ qua
Đạo đức & Kỹ năng sống|Sử dụng điện thoại, tivi nên như thế nào?|Có thời gian, nghỉ mắt|Cả ngày|Thâu đêm|Không cần nghỉ
Môi trường|Rác thải nhựa gây hại cho điều gì?|Biển và động vật|Chỉ cho đồ chơi|Chỉ cho cây|Chỉ cho gió
Môi trường|Chai nhựa, giấy cũ nên bỏ vào thùng rác nào?|Thùng rác tái chế|Thùng rác thải độc|Vứt xuống sông|Chôn trong sân
Môi trường|Vỏ chuối, rau củ thừa thuộc loại rác nào?|Rác hữu cơ|Rác nhựa|Rác thủy tinh|Rác kim loại
Môi trường|Pin cũ nên làm gì?|Bỏ vào nơi thu gom riêng|Vứt vào thùng rác thường|Đốt|Chôn trong vườn
Môi trường|Quy tắc 3R là gì?|Giảm thiểu, tái sử dụng, tái chế|Chạy, nhảy, bơi|Đọc, viết, vẽ|Ăn, ngủ, chơi
Môi trường|Tái chế là gì?|Biến đồ cũ thành đồ mới|Vứt đồ|Đốt đồ|Chôn đồ
Môi trường|Tái sử dụng là gì?|Dùng lại đồ nhiều lần|Vứt ngay|Mua mới liên tục|Giấu đồ
Môi trường|Khi đánh răng, em nên làm gì để tiết kiệm nước?|Tắt vòi khi không dùng|Mở vòi chảy suốt|Rửa chân|Xả nước đầy chậu
Môi trường|Khi ra khỏi phòng, em nên làm gì để tiết kiệm điện?|Tắt đèn, quạt|Bật hết|Mở cửa|Gọi điện
Môi trường|Ngày Trái Đất được tổ chức vào ngày nào?|22 tháng 4|1 tháng 6|5 tháng 6|2 tháng 9
Môi trường|Ngày Môi trường thế giới là ngày nào?|5 tháng 6|22 tháng 4|1 tháng 5|8 tháng 3
Môi trường|Trồng cây xanh giúp ích gì cho chúng ta?|Cho bóng mát, không khí trong lành|Làm nóng hơn|Gây ô nhiễm|Làm đất cứng
Môi trường|Rừng có vai trò gì quan trọng?|Cho khí ô-xi và nơi ở của động vật|Chỉ để chơi|Gây lũ|Làm bẩn không khí
Môi trường|Chặt phá rừng bừa bãi gây ra điều gì?|Lũ lụt, mất nơi ở của động vật|Mưa kẹo|Ít bão|Nhiều cá
Môi trường|Khói bụi từ xe cộ gây ô nhiễm gì?|Không khí|Đất nuôi cây|Nước biển ngọt|Âm nhạc
Môi trường|Phương tiện nào ít gây ô nhiễm nhất?|Xe đạp|Xe tải|Xe máy cũ|Máy bay
Môi trường|Năng lượng nào sạch, không gây khói?|Năng lượng mặt trời|Than đá|Dầu mỏ|Củi đốt
Môi trường|Gió có thể tạo ra điện qua thiết bị nào?|Tua-bin gió|Máy bơm|Ti vi|Nồi cơm
Môi trường|Biến đổi khí hậu khiến Trái Đất như thế nào?|Nóng lên|Lạnh đi mãi|Ngừng quay|Nhỏ lại
Môi trường|Băng ở Bắc Cực tan chảy khiến điều gì xảy ra?|Mực nước biển dâng lên|Biển cạn|Trời lạnh hơn|Cây mọc nhiều
Môi trường|Động vật có nguy cơ tuyệt chủng là gì?|Sắp biến mất nếu không được bảo vệ|Rất nhiều|Rất nhanh|Rất to
Môi trường|Loài vật nào ở Việt Nam đang rất ít, cần bảo vệ?|Voọc, tê giác, hổ|Chó nhà|Gà nhà|Bò sữa
Môi trường|Vì sao không nên vứt rác ra biển?|Hại cho rùa, cá và các sinh vật biển|Làm biển đẹp|Giúp cá béo|Làm nước ngọt
Môi trường|Tại sao không nên đốt rác thải nhựa?|Tạo khói độc|Giúp ấm hơn|Làm mát|Thơm ngát
Môi trường|Dùng túi vải thay túi ni-lông có lợi gì?|Giảm rác thải nhựa|Tốn tiền|Dễ rách|Làm bẩn
Môi trường|Giấy làm từ nguyên liệu nào?|Gỗ|Sắt|Đá|Nhựa
Môi trường|Tiết kiệm giấy sẽ giúp ích gì?|Giảm chặt cây|Chặt nhiều cây|Làm đất cứng|Làm nóng hơn
Môi trường|Bình nước dùng nhiều lần có lợi gì?|Giảm rác nhựa|Tốn tiền|Gây bẩn|Gây đau bụng
Môi trường|Ô nhiễm nguồn nước ảnh hưởng đến ai?|Con người, cá, cây cối|Chỉ cá|Chỉ cây|Không ai
Môi trường|Nên làm gì khi thấy rác ở sân trường?|Nhặt bỏ vào thùng|Đá đi|Bỏ qua|Cười chê
Môi trường|Con vật nào bị ảnh hưởng nặng bởi túi nhựa ở biển?|Rùa biển|Hổ|Voi|Khỉ
Môi trường|Nước sạch dùng để làm gì?|Uống, nấu ăn, tắm rửa|Làm bẩn|Đổ xuống đất|Ném đi
Môi trường|Nên đun sôi nước trước khi uống để làm gì?|Diệt vi khuẩn|Làm ngọt|Làm mặn|Làm đặc
Môi trường|Cây xanh trong thành phố giúp gì?|Làm không khí mát, sạch|Làm tối đường|Chặn gió|Làm ồn
Môi trường|Những loại rác nào có thể làm phân bón?|Rác hữu cơ như vỏ rau củ|Pin|Nhựa|Kim loại
Môi trường|Hố rác ngoài trời gây hại thế nào?|Mùi hôi, ruồi muỗi, bệnh tật|Rất thơm|Giúp mát|Giúp đẹp
Môi trường|Bảo vệ môi trường là trách nhiệm của ai?|Mọi người|Chỉ người lớn|Chỉ trẻ em|Chỉ thầy cô
Môi trường|Tại sao nên mang theo bình nước cá nhân?|Giảm chai nhựa dùng một lần|Tốn kém|Nặng nề|Phiền phức
Môi trường|Nên làm gì với quần áo cũ còn tốt?|Tặng bạn bè, người cần|Vứt đi|Đốt đi|Chôn đi
Môi trường|Nên làm gì khi thấy vòi nước hỏng chảy mãi?|Báo người lớn sửa|Kệ nó|Chơi nghịch|Uống cho hết
Công nghệ & Tư duy|Thuật toán là gì?|Các bước làm một việc theo thứ tự|Một loại cây|Một món ăn|Một trò chơi bóng
Công nghệ & Tư duy|Lập trình là gì?|Viết lệnh để máy tính làm việc|Vẽ tranh|Trồng cây|Chơi thể thao
Công nghệ & Tư duy|Trong lập trình, "vòng lặp" có nghĩa là gì?|Lặp lại một việc nhiều lần|Dừng lại ngay|Xóa hết|Tắt máy
Công nghệ & Tư duy|Lỗi trong chương trình máy tính thường được gọi là gì?|Bug (con bọ)|Cây|Sao|Mưa
Công nghệ & Tư duy|Máy tính hiểu ngôn ngữ nào ở mức thấp nhất?|Số 0 và 1|Tiếng Việt|Tiếng Anh|Tiếng Pháp
Công nghệ & Tư duy|Rô-bốt làm việc dựa vào gì?|Chương trình do con người viết|Phép màu|Con vật|Gió
Công nghệ & Tư duy|Bộ phận nào của máy tính dùng để gõ chữ?|Bàn phím|Màn hình|Loa|Máy in
Công nghệ & Tư duy|Bộ phận nào của máy tính dùng để hiển thị hình ảnh?|Màn hình|Bàn phím|Chuột|Loa
Công nghệ & Tư duy|Bộ phận nào của máy tính dùng để di chuyển con trỏ?|Chuột|Màn hình|Loa|Micro
Công nghệ & Tư duy|Bộ phận nào của máy tính phát ra âm thanh?|Loa|Chuột|Bàn phím|Ổ cứng
Công nghệ & Tư duy|Mạng Internet giúp ta làm gì?|Tìm thông tin, kết nối mọi người|Nấu ăn|Giặt quần áo|Trồng cây
Công nghệ & Tư duy|Wi-Fi dùng để làm gì?|Kết nối Internet không dây|Nấu cơm|Nghe radio|Chiếu sáng
Công nghệ & Tư duy|Mật khẩu tốt nên như thế nào?|Dài, khó đoán và không chia sẻ|Ngày sinh của em|Tên em|Số 123
Công nghệ & Tư duy|Em có nên chia sẻ mật khẩu với bạn không?|Không|Có|Có, nếu bạn thân|Có, khi vui
Công nghệ & Tư duy|Khi người lạ nhắn tin làm quen trên mạng, em nên làm gì?|Báo bố mẹ, không trả lời|Trả lời ngay|Cho số điện thoại|Cho địa chỉ nhà
Công nghệ & Tư duy|Em có nên đăng ảnh, địa chỉ nhà lên mạng không?|Không|Có|Có, cho bạn thân|Có, cho mọi người
Công nghệ & Tư duy|Khi thấy nội dung đáng sợ trên mạng, em nên làm gì?|Tắt đi và báo người lớn|Xem tiếp|Chia sẻ cho bạn|Giấu kín
Công nghệ & Tư duy|Thời gian xem điện thoại hợp lý của trẻ em là gì?|Có giới hạn, nghỉ mắt thường xuyên|Cả ngày|Thâu đêm|Không giới hạn
Công nghệ & Tư duy|Điện thoại thông minh có thể làm gì ngoài gọi điện?|Chụp ảnh, xem bản đồ, học bài|Nấu ăn|Giặt đồ|Quét nhà
Công nghệ & Tư duy|Email là gì?|Thư điện tử|Món ăn|Cây cảnh|Con vật
Công nghệ & Tư duy|Trí tuệ nhân tạo (AI) là gì?|Máy tính học và làm việc giống người|Một con vật|Một loại quả|Một thể thao
Công nghệ & Tư duy|Cảm biến trong rô-bốt dùng để làm gì?|Nhận biết môi trường xung quanh|Nấu ăn|Làm mát|Hát
Công nghệ & Tư duy|Khi chơi game, em nên làm gì?|Chơi có giờ giấc, nghỉ ngơi|Chơi suốt đêm|Bỏ bữa|Không ngủ
Công nghệ & Tư duy|Chiếc điều khiển từ xa gửi tín hiệu để làm gì?|Điều khiển thiết bị từ xa|Nấu cơm|Gọi điện|Giặt đồ
Công nghệ & Tư duy|Máy in dùng để làm gì?|In chữ và hình ra giấy|Nấu ăn|Nghe nhạc|Tưới cây
Công nghệ & Tư duy|Máy ảnh dùng để làm gì?|Chụp ảnh|Làm bánh|Đo nhiệt|Nghe nhạc
Công nghệ & Tư duy|USB dùng để làm gì?|Lưu trữ và chuyển dữ liệu|Nấu ăn|Giặt đồ|Làm mát
Công nghệ & Tư duy|Nếu sắp xếp các bước đánh răng, bước nào đầu tiên?|Cầm bàn chải, lấy kem|Súc miệng|Cất bàn chải|Lau miệng
Công nghệ & Tư duy|Nếu trời mưa thì em mang gì khi ra đường?|Áo mưa hoặc ô|Kính râm|Nón len|Ủng đi tuyết
Công nghệ & Tư duy|Trong lập trình, "nếu... thì..." dùng để làm gì?|Đưa ra quyết định|Lặp lại|Xóa|Tắt máy
Công nghệ & Tư duy|Thứ tự đúng để pha trà là gì?|Đun nước – cho trà – rót nước – uống|Uống – rót – đun|Rót – uống – đun|Uống – đun – rót
Công nghệ & Tư duy|Dãy số 2, 4, 6, 8, ... số tiếp theo là gì?|10|9|12|7
Công nghệ & Tư duy|Dãy số 5, 10, 15, 20, ... số tiếp theo là gì?|25|30|35|22
Công nghệ & Tư duy|Dãy số 1, 3, 5, 7, ... số tiếp theo là gì?|9|8|10|11
Công nghệ & Tư duy|Dãy số 10, 20, 30, ... số tiếp theo là gì?|40|35|50|45
Công nghệ & Tư duy|Dãy hình ○ △ ○ △ ○ ... hình tiếp theo là gì?|△|○|□|☆
Công nghệ & Tư duy|Dãy hình ● ● ○ ● ● ○ ● ● ... hình tiếp theo là gì?|○|●|△|□
Công nghệ & Tư duy|Dãy chữ A, B, C, D, ... chữ tiếp theo là gì?|E|F|G|H
Công nghệ & Tư duy|Dãy chữ A, C, E, G, ... chữ tiếp theo là gì?|I|H|J|K
Công nghệ & Tư duy|Nếu hôm nay là thứ Ba, thì ngày kia là thứ mấy?|Thứ Năm|Thứ Tư|Thứ Sáu|Thứ Bảy
Công nghệ & Tư duy|Nếu hôm nay là thứ Sáu, thì ngày mai là thứ mấy?|Thứ Bảy|Chủ nhật|Thứ Năm|Thứ Hai
Công nghệ & Tư duy|Một tuần có mấy ngày?|7|5|6|10
Công nghệ & Tư duy|Một năm có mấy tháng?|12|10|11|13
Công nghệ & Tư duy|Có bao nhiêu mùa trong một năm?|4|2|3|5
Công nghệ & Tư duy|Bốn mùa trong năm là gì?|Xuân, hạ, thu, đông|Sáng, trưa, chiều, tối|Đỏ, vàng, xanh, tím|Mưa, nắng, gió, bão
Nghề nghiệp|Ai là người chữa bệnh cho chúng ta?|Bác sĩ|Giáo viên|Kỹ sư|Phi công
Nghề nghiệp|Ai là người dạy học cho chúng ta ở trường?|Giáo viên|Bác sĩ|Thợ xây|Ca sĩ
Nghề nghiệp|Ai là người lái máy bay?|Phi công|Thủy thủ|Tài xế|Kiểm lâm
Nghề nghiệp|Ai là người dập tắt đám cháy?|Lính cứu hỏa|Bác sĩ|Giáo viên|Nhà báo
Nghề nghiệp|Ai là người giữ gìn trật tự an toàn cho mọi người?|Công an|Họa sĩ|Ca sĩ|Thợ may
Nghề nghiệp|Ai là người trồng lúa, rau, củ cho chúng ta?|Nông dân|Bác sĩ|Thủy thủ|Họa sĩ
Nghề nghiệp|Ai là người nấu những món ăn ngon trong nhà hàng?|Đầu bếp|Phi công|Thợ may|Thợ xây
Nghề nghiệp|Ai là người thiết kế và vẽ bản vẽ ngôi nhà?|Kiến trúc sư|Họa sĩ|Nhạc sĩ|Nhà thiên văn
Nghề nghiệp|Ai là người xây nhà?|Thợ xây|Ca sĩ|Họa sĩ|Giáo viên
Nghề nghiệp|Ai là người khám phá các vì sao?|Nhà thiên văn|Thủy thủ|Thợ may|Thợ cắt tóc
Nghề nghiệp|Ai là người chăm sóc, chữa bệnh cho thú cưng?|Bác sĩ thú y|Thợ mộc|Phi công|Đầu bếp
Nghề nghiệp|Ai là người chăm sóc răng miệng cho chúng ta?|Nha sĩ|Thợ cắt tóc|Họa sĩ|Nhà báo
Nghề nghiệp|Ai là người lái tàu thủy ra khơi?|Thủy thủ|Tài xế|Phi công|Kiến trúc sư
Nghề nghiệp|Ai là người sáng tác nhạc, bài hát?|Nhạc sĩ|Họa sĩ|Thợ may|Nông dân
Nghề nghiệp|Ai là người vẽ tranh?|Họa sĩ|Nhà báo|Ca sĩ|Thủy thủ
Nghề nghiệp|Ai là người viết tin tức, báo cáo sự kiện?|Nhà báo|Thợ xây|Nông dân|Thủy thủ
Nghề nghiệp|Ai là người sáng chế máy móc, cầu đường?|Kỹ sư|Ca sĩ|Họa sĩ|Nhà báo
Nghề nghiệp|Ai là người nghiên cứu, làm thí nghiệm khoa học?|Nhà khoa học|Thợ may|Đầu bếp|Tài xế
Nghề nghiệp|Ai là người may quần áo?|Thợ may|Thợ mộc|Thợ xây|Nông dân
Nghề nghiệp|Ai là người đóng bàn, ghế bằng gỗ?|Thợ mộc|Thợ may|Nông dân|Ca sĩ
Nghề nghiệp|Ai là người đưa thư, bưu phẩm đến từng nhà?|Bưu tá|Bác sĩ|Giáo viên|Thợ xây
Nghề nghiệp|Ai là người chăm sóc, hộ lý cho người bệnh ở bệnh viện?|Y tá|Thợ may|Họa sĩ|Nông dân
Nghề nghiệp|Ai là người lái xe buýt chở khách?|Tài xế|Phi công|Thủy thủ|Kiến trúc sư
Nghề nghiệp|Ai là người bảo vệ rừng và động vật hoang dã?|Kiểm lâm|Thợ may|Họa sĩ|Nhà báo
Nghề nghiệp|Ai là người biểu diễn và hát trên sân khấu?|Ca sĩ|Thợ mộc|Bác sĩ|Nông dân
Nghề nghiệp|Ai là người đi vào vũ trụ?|Phi hành gia|Thợ xây|Đầu bếp|Họa sĩ
Nghề nghiệp|Ai là người giúp bạn chọn quần áo đẹp, thời trang?|Nhà thiết kế thời trang|Thợ hàn|Thủy thủ|Phi công
Nghề nghiệp|Ai là người viết sách cho thiếu nhi?|Nhà văn|Thợ mộc|Tài xế|Thợ xây
Nghề nghiệp|Ai là người dạy cách chơi thể thao cho đội bóng?|Huấn luyện viên|Kiến trúc sư|Nhà báo|Thợ may
Nghề nghiệp|Ai là người cắt tóc cho chúng ta?|Thợ cắt tóc|Họa sĩ|Nhà báo|Thợ mộc
Nghề nghiệp|Ai là người sửa ô tô, xe máy?|Thợ cơ khí|Ca sĩ|Họa sĩ|Nhà văn
Nghề nghiệp|Ai là người làm bánh ngọt ở tiệm bánh?|Thợ làm bánh|Thợ may|Kiến trúc sư|Nhà báo
Nghề nghiệp|Ai là người điều khiển giao thông ngoài đường?|Cảnh sát giao thông|Ca sĩ|Họa sĩ|Nhà báo
Nghề nghiệp|Công việc nào cần học nhiều nhất về cơ thể người?|Bác sĩ|Thợ may|Họa sĩ|Ca sĩ
Nghề nghiệp|Khi lớn lên, em mơ ước làm nghề gì để giúp ích cho xã hội?|Bất cứ nghề nào chăm chỉ, tử tế|Nghề lười|Nghề nói dối|Nghề không làm gì
Nghệ thuật & Thể thao|Có bao nhiêu nốt nhạc cơ bản?|7|5|8|10
Nghệ thuật & Thể thao|Các nốt nhạc cơ bản là gì?|Đô, Rê, Mi, Fa, Sol, La, Si|A, B, C, D, E|Một, hai, ba|Xanh, đỏ, vàng
Nghệ thuật & Thể thao|Đàn ghi-ta thường có bao nhiêu dây?|6|4|10|2
Nghệ thuật & Thể thao|Đàn piano có những phím màu gì?|Trắng và đen|Đỏ và xanh|Vàng và tím|Xanh và cam
Nghệ thuật & Thể thao|Nhạc cụ nào được thổi bằng miệng?|Sáo|Đàn piano|Trống|Đàn ghi-ta
Nghệ thuật & Thể thao|Nhạc cụ nào gõ vào để tạo nhịp?|Trống|Sáo|Đàn tranh|Đàn bầu
Nghệ thuật & Thể thao|Nhạc cụ nào có kéo cung và tiếng rất trầm bổng?|Vi-ô-lông|Trống|Sáo|Kèn
Nghệ thuật & Thể thao|Bài hát chính thức của quốc gia, hát khi chào cờ là gì?|Quốc ca|Bài ru|Dân ca|Nhạc đỏ
Nghệ thuật & Thể thao|Họa sĩ nào nổi tiếng với bức tranh Mô-na Li-da?|Leonardo da Vinci|Picasso|Van Gogh|Monet
Nghệ thuật & Thể thao|Họa sĩ nào nổi tiếng với tranh "Đêm đầy sao"?|Van Gogh|Leonardo da Vinci|Picasso|Michelangelo
Nghệ thuật & Thể thao|Nhạc sĩ thiên tài nào đã sáng tác nhạc khi bị điếc?|Beethoven|Mozart|Bach|Chopin
Nghệ thuật & Thể thao|Ba màu cơ bản để pha ra nhiều màu khác là gì?|Đỏ, vàng, xanh dương|Đen, trắng, xám|Xanh lá, tím, cam|Hồng, nâu, xám
Nghệ thuật & Thể thao|Trộn hết các màu nước với nhau thường ra màu gì?|Màu nâu đen|Màu trắng|Màu vàng|Màu hồng
Nghệ thuật & Thể thao|Bút chì dùng để làm gì?|Viết và vẽ|Nấu ăn|Lau nhà|Cắt giấy
Nghệ thuật & Thể thao|Kéo dùng để làm gì?|Cắt giấy, vải|Viết|Đo|Quét nhà
Nghệ thuật & Thể thao|Môn bóng nào dùng rổ để ném bóng vào?|Bóng rổ|Bóng đá|Bóng bàn|Cầu lông
Nghệ thuật & Thể thao|Môn thể thao nào đánh quả cầu qua lưới bằng vợt?|Cầu lông|Bóng đá|Bơi lội|Võ thuật
Nghệ thuật & Thể thao|Môn thể thao nào chơi dưới nước?|Bơi lội|Cờ vua|Chạy bộ|Nhảy cao
Nghệ thuật & Thể thao|Môn thể thao nào chạy 42 km gọi là gì?|Ma-ra-tông|Nhảy xa|Cầu lông|Bơi lội
Nghệ thuật & Thể thao|Môn thể thao nào dùng quả bóng nhỏ trắng đánh qua bàn có lưới?|Bóng bàn|Bóng đá|Bóng rổ|Cầu lông
Nghệ thuật & Thể thao|Môn thể thao rèn luyện trí tuệ, chơi trên bàn 64 ô là gì?|Cờ vua|Bóng chuyền|Bơi lội|Võ thuật
Nghệ thuật & Thể thao|Vận động viên nhảy cao thi đấu về điều gì?|Nhảy qua xà ngang cao nhất|Chạy nhanh nhất|Bơi xa nhất|Ném xa nhất
Nghệ thuật & Thể thao|Môn thể thao nào dùng vợt đánh bóng nỉ vàng trên sân có lưới?|Quần vợt (ten-nít)|Cầu lông|Bóng rổ|Bóng đá
Nghệ thuật & Thể thao|Một đội bóng chuyền có bao nhiêu người trên sân?|6|11|5|9
Nghệ thuật & Thể thao|Một đội bóng rổ có bao nhiêu người trên sân?|5|11|7|9
Nghệ thuật & Thể thao|Trong bóng đá, ai là người được dùng tay bắt bóng trong khu vực của mình?|Thủ môn|Tiền đạo|Trung vệ|Hậu vệ
Nghệ thuật & Thể thao|Võ thuật truyền thống của Việt Nam là gì?|Vovinam|Judo|Karate|Taekwondo
Nghệ thuật & Thể thao|Võ thuật nổi tiếng của Nhật Bản là gì?|Karate (Judo)|Vovinam|Taekwondo|Muay Thái
Nghệ thuật & Thể thao|Võ thuật nổi tiếng của Hàn Quốc là gì?|Taekwondo|Vovinam|Karate|Muay Thái
Nghệ thuật & Thể thao|Thể thao giúp ta điều gì?|Khỏe mạnh, dẻo dai|Dễ ốm|Mệt hơn|Buồn hơn
Nghệ thuật & Thể thao|Tinh thần thể thao đúng nghĩa là gì?|Công bằng, tôn trọng đối thủ|Hơn thua bằng mọi giá|Gian lận|Chê bai người khác
Nghệ thuật & Thể thao|Khi chơi cùng đội, em nên làm gì?|Phối hợp, giúp đồng đội|Tranh bóng một mình|Quát tháo|Bỏ đội
Nghệ thuật & Thể thao|Khi nghe một bản nhạc buồn, ta thường cảm thấy thế nào?|Trầm lặng, xúc động|Rất sôi nổi|Rất giận dữ|Rất buồn ngủ
Nghệ thuật & Thể thao|Múa là gì?|Biểu diễn bằng động tác cơ thể theo nhạc|Nấu ăn|Đọc sách|Trồng cây
Nghệ thuật & Thể thao|Điêu khắc là nghệ thuật gì?|Tạc, đẽo thành tượng|Hát|Múa|Nấu ăn
Nghệ thuật & Thể thao|Nhiếp ảnh là nghệ thuật gì?|Chụp ảnh|Vẽ tranh|Làm thơ|Làm gốm
Nghệ thuật & Thể thao|Thơ là gì?|Lời văn có vần điệu, giàu cảm xúc|Một loại cây|Một con vật|Một món ăn
Nghệ thuật & Thể thao|Truyện cổ tích thường có điều gì?|Điều thiện thắng điều ác|Chỉ có kẻ xấu|Không có nhân vật|Toàn đánh nhau
Nghệ thuật & Thể thao|Phim hoạt hình là gì?|Phim làm từ các bức vẽ chuyển động|Phim về con người thật|Phim quảng cáo thuốc|Phim chỉ có âm thanh
Đố mẹo & Logic|Cái gì càng rửa càng bẩn?|Nước|Xà phòng|Cái bát|Cái áo
Đố mẹo & Logic|Cái gì có nhiều chìa khóa nhưng không mở được cửa?|Đàn piano|Chùm chìa khóa hỏng|Quyển sách|Con mèo
Đố mẹo & Logic|Cái gì ướt khi lau khô?|Cái khăn|Cái bàn|Quyển sách|Cái ghế
Đố mẹo & Logic|Cái gì đi lên mà không bao giờ đi xuống?|Tuổi tác|Cái thang|Khinh khí cầu|Thang cuốn
Đố mẹo & Logic|Một ki-lô-gam bông và một ki-lô-gam sắt, cái nào nặng hơn?|Bằng nhau|Sắt|Bông|Không biết
Đố mẹo & Logic|Tháng nào trong năm có 28 ngày?|Tất cả các tháng|Chỉ tháng 2|Chỉ tháng 12|Không tháng nào
Đố mẹo & Logic|Cái gì của bạn nhưng người khác dùng nhiều hơn bạn?|Tên của bạn|Cái bàn|Cặp sách|Chiếc áo
Đố mẹo & Logic|Ở đâu có đường mà không có xe, có sông mà không có nước?|Trên bản đồ|Trong mơ|Trên Mặt Trăng|Trong sách tranh
Đố mẹo & Logic|Mặt Trời mọc ở hướng Đông, vậy buổi sáng bóng của bạn ngả về hướng nào?|Hướng Tây|Hướng Đông|Hướng Bắc|Hướng Nam
Đố mẹo & Logic|Có 3 quả táo, em lấy đi 2 quả. Em có mấy quả táo?|2 quả|1 quả|3 quả|0 quả
Đố mẹo & Logic|Cái gì có tay nhưng không thể vỗ tay?|Đồng hồ|Con mèo|Cái ghế|Quả bóng
Đố mẹo & Logic|Cái gì có mặt nhưng không có mắt?|Đồng hồ|Con mèo|Cái bàn|Quả cam
Đố mẹo & Logic|Con gì càng lớn càng nhỏ đi?|Cây nến|Con voi|Con mèo|Cái cây
Đố mẹo & Logic|Cái gì bay không có cánh, khóc không có mắt?|Đám mây|Con chim|Con bướm|Con ong
Đố mẹo & Logic|Một ngày nào đó có 25 giờ không?|Không|Có|Có, vào mùa đông|Có, vào mùa hè
Đố mẹo & Logic|Nếu một chiếc áo phơi 1 giờ thì khô, vậy 5 chiếc áo phơi cùng lúc cần mấy giờ?|1 giờ|5 giờ|2 giờ|10 giờ
Đố mẹo & Logic|Số nào đọc xuôi hay ngược đều giống nhau?|121|123|132|120
Đố mẹo & Logic|Nếu hôm qua là thứ Hai thì ngày mai là thứ mấy?|Thứ Tư|Thứ Ba|Thứ Năm|Thứ Sáu
Đố mẹo & Logic|Cái gì luôn đi tới mà không bao giờ quay lại?|Thời gian|Con kiến|Xe đạp|Con thỏ
Đố mẹo & Logic|Con gì có 4 chân buổi sáng, 2 chân buổi trưa, 3 chân buổi tối (theo câu đố cổ)?|Con người|Con mèo|Con chó|Con bò
Đố mẹo & Logic|Hai cha con cùng đi câu cá, mỗi người câu được 1 con. Ít nhất mấy người đi câu?|3 người (ông, cha, con)|2 người|4 người|1 người
Đố mẹo & Logic|Có 2 đồng xu, tổng 30 đồng, một đồng không phải 10 đồng. Vậy hai đồng là?|10 đồng và 20 đồng|15 và 15|5 và 25|1 và 29
Đố mẹo & Logic|Bạn có 1 que diêm, vào phòng tối có đèn cầy, đèn dầu, bếp củi. Châm cái nào đầu tiên?|Que diêm|Đèn cầy|Đèn dầu|Bếp củi
Đố mẹo & Logic|Một người có 5 chiếc bánh, ăn hết 2 chiếc. Còn lại mấy chiếc?|3 chiếc|2 chiếc|5 chiếc|0 chiếc
Đố mẹo & Logic|Có 10 con chim đậu trên cành, bắn rơi 1 con. Còn bao nhiêu con trên cành?|0 con (các con còn lại bay đi)|9 con|10 con|1 con
Đố mẹo & Logic|Con gì sáng nào cũng gáy "ò ó o"?|Gà trống|Vịt|Chó|Mèo
Đố mẹo & Logic|Cái gì ta nhìn thấy trong gương nhưng không thể chạm vào?|Hình ảnh của mình|Cái gương|Cái khung|Bức tường
Đố mẹo & Logic|Cái gì càng chia sẻ càng nhiều?|Niềm vui|Cái bánh|Tiền|Đồ chơi
Đố mẹo & Logic|Cái gì khi cần thì thả xuống nước, xong việc lại kéo lên?|Cái neo|Quả bóng|Cuốn sách|Hòn đá
Toán vui|Một giờ có 60 phút. 5 giờ có bao nhiêu phút?|300|288|323|272
Toán vui|54 ÷ 9 = ?|6|13|9|1
Toán vui|Hình chữ nhật có chiều dài 4 cm, chiều rộng 3 cm. Chu vi là bao nhiêu xăng-ti-mét?|14|22|17|19
Toán vui|Gấp đôi số 67 là bao nhiêu?|134|137|132|133
Toán vui|Số nào cộng với 40 bằng 77?|37|41|44|32
Toán vui|Gấp đôi số 70 là bao nhiêu?|140|132|134|148
Toán vui|7 ki-lô-gam bằng bao nhiêu gam?|7000|6894|7268|7517
Toán vui|Một cây bút giá 6000 đồng. Mua 5 cây bút hết bao nhiêu đồng?|30000|30162|28087|32553
Toán vui|Hình vuông có cạnh 8 cm. Chu vi hình vuông là bao nhiêu xăng-ti-mét?|32|36|26|35
Toán vui|Hình vuông có cạnh 3 cm. Chu vi hình vuông là bao nhiêu xăng-ti-mét?|12|7|14|19
Toán vui|Bình có 2 hộp, mỗi hộp có 2 bông hoa. Hỏi Bình có tất cả bao nhiêu bông hoa?|4|10|11|2
Toán vui|Gấp đôi số 78 là bao nhiêu?|156|153|152|148
Toán vui|9 + 5 − 5 = ?|9|1|8|4
Toán vui|Một cây bút giá 2000 đồng. Mua 5 cây bút hết bao nhiêu đồng?|10000|10238|10862|10642
Toán vui|Hình vuông có cạnh 6 cm. Chu vi hình vuông là bao nhiêu xăng-ti-mét?|24|17|29|19
Toán vui|Hà có 20 bông hoa, được tặng thêm 7 bông hoa. Hỏi Hà có tất cả bao nhiêu bông hoa?|27|20|35|25
Toán vui|2 ki-lô-gam bằng bao nhiêu gam?|2000|2192|2007|2152
Toán vui|75 − 34 = ?|41|45|37|49
Toán vui|Hình chữ nhật có chiều dài 3 cm, chiều rộng 2 cm. Chu vi là bao nhiêu xăng-ti-mét?|10|11|14|18
Toán vui|Chi có 38 quả táo, đã cho bạn 36 quả táo. Hỏi Chi còn lại bao nhiêu quả táo?|2|5|3|7
Toán vui|Hà có 40 con tem, được tặng thêm 4 con tem. Hỏi Hà có tất cả bao nhiêu con tem?|44|50|47|48
Toán vui|Số nào cộng với 5 bằng 33?|28|21|22|32
Toán vui|6 × 2 = ?|12|5|8|19
Toán vui|5 + 3 − 2 = ?|6|10|3|5
Toán vui|30 ÷ 6 = ?|5|7|3|13
Toán vui|3 mét bằng bao nhiêu xăng-ti-mét?|300|314|323|296
Toán vui|Hình chữ nhật có chiều dài 15 cm, chiều rộng 11 cm. Chu vi là bao nhiêu xăng-ti-mét?|52|49|44|47
Toán vui|7 mét bằng bao nhiêu xăng-ti-mét?|700|704|706|728
Toán vui|Bây giờ là 8 giờ. Sau 4 giờ nữa là mấy giờ?|12|5|8|15
Toán vui|Chữ số hàng chục của số 721 là chữ số nào?|2|8|3|7
Toán vui|Dãy số 5, 13, 21, 29, ... số tiếp theo là số nào?|37|35|39|29
Toán vui|79 − 51 = ?|28|21|24|27
Toán vui|Hoa có 4 hộp, mỗi hộp có 2 bông hoa. Hỏi Hoa có tất cả bao nhiêu bông hoa?|8|0|1|4
Toán vui|Một giờ có 60 phút. 3 giờ có bao nhiêu phút?|180|181|188|174
Toán vui|40 ÷ 5 = ?|8|6|13|15
Toán vui|29 − 20 = ?|9|1|16|12
Toán vui|Mai chia đều 32 bông hoa cho 4 bạn. Mỗi bạn được bao nhiêu bông hoa?|8|13|16|10
Toán vui|Chữ số hàng chục của số 742 là chữ số nào?|4|5|8|0
Toán vui|16 ÷ 4 = ?|4|8|7|1
Toán vui|Sơn có 60 cái kẹo, đã cho bạn 56 cái kẹo. Hỏi Sơn còn lại bao nhiêu cái kẹo?|4|11|5|10
Toán vui|7 × 2 = ?|14|9|21|10
Toán vui|Chữ số hàng chục của số 839 là chữ số nào?|3|7|8|4
Toán vui|Một giờ có 60 phút. 1 giờ có bao nhiêu phút?|60|66|64|58
Toán vui|9 mét bằng bao nhiêu xăng-ti-mét?|900|815|818|893
Toán vui|Số nào cộng với 25 bằng 51?|26|20|28|24
Toán vui|Khôi chia đều 42 quả cam cho 6 bạn. Mỗi bạn được bao nhiêu quả cam?|7|14|15|3
Toán vui|Số liền sau của 85 là số nào?|86|90|91|79
Toán vui|27 ÷ 9 = ?|3|11|7|10
Toán vui|Hình vuông có cạnh 9 cm. Chu vi hình vuông là bao nhiêu xăng-ti-mét?|36|29|30|32
Toán vui|Gấp đôi số 64 là bao nhiêu?|128|136|121|135
Toán vui|Bây giờ là 7 giờ. Sau 1 giờ nữa là mấy giờ?|8|9|16|15
Toán vui|Hình vuông có cạnh 15 cm. Chu vi hình vuông là bao nhiêu xăng-ti-mét?|60|58|61|65
Toán vui|Dãy số 2, 5, 8, 11, ... số tiếp theo là số nào?|14|18|8|6
Toán vui|Hình chữ nhật có chiều dài 11 cm, chiều rộng 6 cm. Chu vi là bao nhiêu xăng-ti-mét?|34|31|30|26
Toán vui|Số liền trước của 58 là số nào?|57|63|53|64
Toán vui|Số liền sau của 49 là số nào?|50|43|48|55
Toán vui|Nam có 10 hình dán, được tặng thêm 13 hình dán. Hỏi Nam có tất cả bao nhiêu hình dán?|23|24|21|27
Toán vui|Mai có 36 quả cam, được tặng thêm 14 quả cam. Hỏi Mai có tất cả bao nhiêu quả cam?|50|54|58|57
Toán vui|Gấp đôi số 73 là bao nhiêu?|146|144|140|151
Toán vui|Lan có 5 hộp, mỗi hộp có 5 quả cam. Hỏi Lan có tất cả bao nhiêu quả cam?|25|22|28|24
Toán vui|Hình vuông có cạnh 5 cm. Chu vi hình vuông là bao nhiêu xăng-ti-mét?|20|28|17|26
Toán vui|Hoa có 9 quả cam, được tặng thêm 10 quả cam. Hỏi Hoa có tất cả bao nhiêu quả cam?|19|15|22|26
Toán vui|Gấp đôi số 54 là bao nhiêu?|108|110|114|105
Toán vui|Gấp đôi số 34 là bao nhiêu?|68|73|75|76
Toán vui|61 + 48 = ?|109|112|117|105
Toán vui|Một nửa của 30 là bao nhiêu?|15|17|7|12
Toán vui|7 + 6 − 6 = ?|7|4|15|8
Toán vui|9 × 6 = ?|54|58|56|49
Toán vui|Mai chia đều 16 viên bi cho 2 bạn. Mỗi bạn được bao nhiêu viên bi?|8|15|16|7
Toán vui|Một tuần có 7 ngày. 6 tuần có bao nhiêu ngày?|42|49|40|50
Toán vui|20 ÷ 5 = ?|4|9|8|10
Toán vui|Khôi có 59 quả táo, đã cho bạn 41 quả táo. Hỏi Khôi còn lại bao nhiêu quả táo?|18|13|14|22
Toán vui|Gấp đôi số 49 là bao nhiêu?|98|97|96|90
Toán vui|Chữ số hàng trăm của số 251 là chữ số nào?|2|10|7|4
Toán vui|Số nào cộng với 28 bằng 58?|30|25|34|27
Toán vui|11 + 8 − 9 = ?|10|2|9|8
Toán vui|Hình vuông có cạnh 14 cm. Chu vi hình vuông là bao nhiêu xăng-ti-mét?|56|51|60|64
Toán vui|Chữ số hàng trăm của số 424 là chữ số nào?|4|7|2|11
Toán vui|17 − 5 = ?|12|15|11|19
Toán vui|9 ki-lô-gam bằng bao nhiêu gam?|9000|8368|8854|8486
Toán vui|Linh có 4 hộp, mỗi hộp có 6 chiếc bánh. Hỏi Linh có tất cả bao nhiêu chiếc bánh?|24|32|27|19
Toán vui|Lan chia đều 6 hình dán cho 2 bạn. Mỗi bạn được bao nhiêu hình dán?|3|5|1|10
Toán vui|Bây giờ là 7 giờ. Sau 3 giờ nữa là mấy giờ?|10|11|14|7
Toán vui|5 mét bằng bao nhiêu xăng-ti-mét?|500|547|479|472
Toán vui|Bây giờ là 7 giờ. Sau 4 giờ nữa là mấy giờ?|11|7|18|12
Toán vui|Số nào cộng với 40 bằng 50?|10|12|18|16
Toán vui|Số liền trước của 57 là số nào?|56|52|54|49
Toán vui|14 ÷ 2 = ?|7|12|14|4
Toán vui|Một cây bút giá 5000 đồng. Mua 5 cây bút hết bao nhiêu đồng?|25000|25019|24631|23325
Toán vui|12 ÷ 4 = ?|3|0|9|10
Toán vui|Chữ số hàng chục của số 876 là chữ số nào?|7|10|5|6
Toán vui|Một nửa của 38 là bao nhiêu?|19|21|11|25
Toán vui|45 − 23 = ?|22|21|29|30
Toán vui|85 − 16 = ?|69|65|70|64
Toán vui|24 ÷ 3 = ?|8|1|7|15
Toán vui|Gấp đôi số 53 là bao nhiêu?|106|104|113|112
Toán vui|Số nào cộng với 16 bằng 46?|30|35|22|31
Toán vui|5 ki-lô-gam bằng bao nhiêu gam?|5000|4691|5186|4928
Toán vui|9 + 7 − 9 = ?|7|1|11|8
Toán vui|Sơn có 34 viên bi, được tặng thêm 14 viên bi. Hỏi Sơn có tất cả bao nhiêu viên bi?|48|42|53|54
Toán vui|Hình chữ nhật có chiều dài 8 cm, chiều rộng 6 cm. Chu vi là bao nhiêu xăng-ti-mét?|28|26|23|33
Toán vui|Nam có 39 quả cam, được tặng thêm 13 quả cam. Hỏi Nam có tất cả bao nhiêu quả cam?|52|53|51|55
Toán vui|6 × 9 = ?|54|61|55|48
Toán vui|Số nào cộng với 6 bằng 32?|26|24|18|34
Toán vui|Một nửa của 26 là bao nhiêu?|13|21|17|8
Toán vui|Bình có 5 hộp, mỗi hộp có 6 cái kẹo. Hỏi Bình có tất cả bao nhiêu cái kẹo?|30|23|36|25
Toán vui|Gấp đôi số 39 là bao nhiêu?|78|79|70|81
Toán vui|Tú có 39 quyển truyện, đã cho bạn 19 quyển truyện. Hỏi Tú còn lại bao nhiêu quyển truyện?|20|23|22|24
Toán vui|Linh có 35 quả táo, đã cho bạn 33 quả táo. Hỏi Linh còn lại bao nhiêu quả táo?|2|8|6|4
Toán vui|4 mét bằng bao nhiêu xăng-ti-mét?|400|421|366|440
Toán vui|Linh có 7 quả táo, được tặng thêm 30 quả táo. Hỏi Linh có tất cả bao nhiêu quả táo?|37|35|29|45
Toán vui|Chữ số hàng trăm của số 495 là chữ số nào?|4|2|9|0
Toán vui|7 + 9 − 3 = ?|13|10|9|7
Toán vui|Bây giờ là 3 giờ. Sau 3 giờ nữa là mấy giờ?|6|0|1|8
Toán vui|Chữ số hàng chục của số 678 là chữ số nào?|7|5|1|9
Toán vui|12 + 12 − 7 = ?|17|12|20|24
Toán vui|Hình chữ nhật có chiều dài 12 cm, chiều rộng 8 cm. Chu vi là bao nhiêu xăng-ti-mét?|40|34|42|36
Toán vui|Một nửa của 22 là bao nhiêu?|11|6|15|5
Toán vui|Số nào cộng với 16 bằng 45?|29|26|36|23
Toán vui|38 − 14 = ?|24|32|16|27
Toán vui|4 + 4 − 7 = ?|1|0|7|8
Toán vui|Một cây bút giá 8000 đồng. Mua 6 cây bút hết bao nhiêu đồng?|48000|49721|45689|44675
Toán vui|85 − 55 = ?|30|37|32|34
Toán vui|Chữ số hàng chục của số 294 là chữ số nào?|9|7|16|11
Toán vui|Số liền sau của 63 là số nào?|64|68|69|60
Toán vui|Chữ số hàng chục của số 810 là chữ số nào?|1|9|5|6
Toán vui|Gấp đôi số 69 là bao nhiêu?|138|131|133|139
Toán vui|Một cây bút giá 9000 đồng. Mua 5 cây bút hết bao nhiêu đồng?|45000|44373|47466|45876
Toán vui|Chữ số hàng trăm của số 748 là chữ số nào?|7|13|12|8
Toán vui|21 ÷ 7 = ?|3|10|5|2
Toán vui|80 − 57 = ?|23|25|27|19
Toán vui|Hình chữ nhật có chiều dài 10 cm, chiều rộng 7 cm. Chu vi là bao nhiêu xăng-ti-mét?|34|42|31|38
Toán vui|Số liền sau của 41 là số nào?|42|39|38|41
Toán vui|Một cây bút giá 4000 đồng. Mua 6 cây bút hết bao nhiêu đồng?|24000|26238|23432|22438
Toán vui|Linh có 14 quyển truyện, được tặng thêm 21 quyển truyện. Hỏi Linh có tất cả bao nhiêu quyển truyện?|35|33|29|30
Toán vui|70 − 32 = ?|38|44|32|42
Toán vui|Hình chữ nhật có chiều dài 9 cm, chiều rộng 5 cm. Chu vi là bao nhiêu xăng-ti-mét?|28|24|36|21
Toán vui|Số liền trước của 47 là số nào?|46|38|51|39
Toán vui|Chữ số hàng chục của số 139 là chữ số nào?|3|0|4|8
Toán vui|Bây giờ là 5 giờ. Sau 4 giờ nữa là mấy giờ?|9|13|8|5
Toán vui|Gấp đôi số 56 là bao nhiêu?|112|116|108|119
Toán vui|31 + 14 = ?|45|53|43|39
Toán vui|15 ÷ 5 = ?|3|6|9|0
Toán vui|Chữ số hàng chục của số 141 là chữ số nào?|4|0|2|7
Toán vui|Một tuần có 7 ngày. 4 tuần có bao nhiêu ngày?|28|35|21|33
Toán vui|Bây giờ là 8 giờ. Sau 1 giờ nữa là mấy giờ?|9|10|12|1
Toán vui|An chia đều 12 quả táo cho 3 bạn. Mỗi bạn được bao nhiêu quả táo?|4|9|11|1
Toán vui|Hình vuông có cạnh 10 cm. Chu vi hình vuông là bao nhiêu xăng-ti-mét?|40|37|45|43
Toán vui|Số liền sau của 45 là số nào?|46|44|38|39
Toán vui|Số liền trước của 16 là số nào?|15|18|23|11
Toán vui|Một tuần có 7 ngày. 2 tuần có bao nhiêu ngày?|14|18|22|17
Toán vui|Dãy số 8, 13, 18, 23, ... số tiếp theo là số nào?|28|25|32|36
Toán vui|72 − 57 = ?|15|22|14|18
Toán vui|36 + 15 = ?|51|47|52|46
Toán vui|Bây giờ là 2 giờ. Sau 1 giờ nữa là mấy giờ?|3|8|6|7
Toán vui|Số liền trước của 70 là số nào?|69|71|67|68
Toán vui|Hà chia đều 42 chiếc bút cho 6 bạn. Mỗi bạn được bao nhiêu chiếc bút?|7|13|3|11
Toán vui|9 + 5 − 7 = ?|7|15|9|0
Toán vui|Chữ số hàng chục của số 385 là chữ số nào?|8|5|12|3
Toán vui|Nam có 5 hộp, mỗi hộp có 4 cái kẹo. Hỏi Nam có tất cả bao nhiêu cái kẹo?|20|15|12|25
Toán vui|Số liền sau của 68 là số nào?|69|72|77|73
Toán vui|8 ki-lô-gam bằng bao nhiêu gam?|8000|7934|8162|8571
Toán vui|80 + 76 = ?|156|158|154|153
Toán vui|4 ki-lô-gam bằng bao nhiêu gam?|4000|4315|4151|3800
Toán vui|Hình chữ nhật có chiều dài 9 cm, chiều rộng 7 cm. Chu vi là bao nhiêu xăng-ti-mét?|32|33|37|28
Toán vui|Tú có 2 hộp, mỗi hộp có 2 quả cam. Hỏi Tú có tất cả bao nhiêu quả cam?|4|12|1|6
Toán vui|Minh có 54 cái kẹo, đã cho bạn 40 cái kẹo. Hỏi Minh còn lại bao nhiêu cái kẹo?|14|17|10|15
Toán vui|Hình chữ nhật có chiều dài 13 cm, chiều rộng 2 cm. Chu vi là bao nhiêu xăng-ti-mét?|30|28|36|25
Toán vui|Một nửa của 42 là bao nhiêu?|21|25|28|13
Toán vui|3 ki-lô-gam bằng bao nhiêu gam?|3000|2872|3113|3048
Toán vui|Một nửa của 80 là bao nhiêu?|40|47|43|41
Toán vui|An có 30 con tem, được tặng thêm 18 con tem. Hỏi An có tất cả bao nhiêu con tem?|48|45|49|52
Toán vui|Lan có 29 viên bi, được tặng thêm 27 viên bi. Hỏi Lan có tất cả bao nhiêu viên bi?|56|62|60|52
Toán vui|Hình chữ nhật có chiều dài 15 cm, chiều rộng 12 cm. Chu vi là bao nhiêu xăng-ti-mét?|54|49|53|51
Toán vui|Gấp đôi số 59 là bao nhiêu?|118|114|122|117
Toán vui|Chi có 36 chiếc bút, đã cho bạn 19 chiếc bút. Hỏi Chi còn lại bao nhiêu chiếc bút?|17|18|15|13
Toán vui|Hình vuông có cạnh 12 cm. Chu vi hình vuông là bao nhiêu xăng-ti-mét?|48|41|46|45
Toán vui|29 − 11 = ?|18|16|11|15
Toán vui|Một cây bút giá 8000 đồng. Mua 3 cây bút hết bao nhiêu đồng?|24000|24643|21889|23013
Toán vui|Số nào cộng với 35 bằng 44?|9|16|5|4
Toán vui|Một tuần có 7 ngày. 5 tuần có bao nhiêu ngày?|35|43|27|33
Toán vui|6 mét bằng bao nhiêu xăng-ti-mét?|600|556|540|624
Toán vui|Hà có 47 chiếc bánh, đã cho bạn 9 chiếc bánh. Hỏi Hà còn lại bao nhiêu chiếc bánh?|38|45|37|33
Toán vui|Minh chia đều 18 viên bi cho 3 bạn. Mỗi bạn được bao nhiêu viên bi?|6|3|7|2
Toán vui|Dãy số 7, 13, 19, 25, ... số tiếp theo là số nào?|31|36|32|25
Toán vui|Chữ số hàng chục của số 254 là chữ số nào?|5|3|4|0
Toán vui|Một cây bút giá 9000 đồng. Mua 3 cây bút hết bao nhiêu đồng?|27000|27164|26263|27215
Toán vui|An chia đều 32 chiếc bánh cho 4 bạn. Mỗi bạn được bao nhiêu chiếc bánh?|8|15|13|14
Toán vui|Chi có 4 hộp, mỗi hộp có 6 quả cam. Hỏi Chi có tất cả bao nhiêu quả cam?|24|31|21|27
Toán vui|Hoa có 39 chiếc bánh, đã cho bạn 34 chiếc bánh. Hỏi Hoa còn lại bao nhiêu chiếc bánh?|5|2|7|6
Toán vui|Gấp đôi số 61 là bao nhiêu?|122|125|130|128
Toán vui|Hình chữ nhật có chiều dài 10 cm, chiều rộng 3 cm. Chu vi là bao nhiêu xăng-ti-mét?|26|31|29|18
Toán vui|8 + 11 − 2 = ?|17|20|13|11
Toán vui|Minh có 6 hộp, mỗi hộp có 5 hình dán. Hỏi Minh có tất cả bao nhiêu hình dán?|30|27|37|38
Toán vui|6 ÷ 2 = ?|3|7|9|4
Toán vui|46 + 78 = ?|124|127|128|131
Toán vui|Một nửa của 46 là bao nhiêu?|23|29|27|17
Toán vui|Số liền trước của 78 là số nào?|77|81|83|79
Toán vui|Chữ số hàng trăm của số 435 là chữ số nào?|4|10|11|6
Toán vui|Số liền trước của 49 là số nào?|48|46|42|50
Toán vui|Bây giờ là 8 giờ. Sau 3 giờ nữa là mấy giờ?|11|9|15|3
Toán vui|Gấp đôi số 63 là bao nhiêu?|126|122|129|127
Toán vui|72 − 70 = ?|2|10|0|8
Toán vui|Số liền sau của 52 là số nào?|53|56|61|48
Toán vui|Số liền sau của 96 là số nào?|97|89|95|102
Toán vui|3 + 12 − 6 = ?|9|13|7|11
Toán vui|25 − 17 = ?|8|10|14|4
Toán vui|Chi có 40 cái kẹo, được tặng thêm 9 cái kẹo. Hỏi Chi có tất cả bao nhiêu cái kẹo?|49|45|47|48
Toán vui|Số nào cộng với 29 bằng 53?|24|23|29|27
Toán vui|An có 2 hộp, mỗi hộp có 5 quyển truyện. Hỏi An có tất cả bao nhiêu quyển truyện?|10|18|16|4
Toán vui|Gấp đôi số 21 là bao nhiêu?|42|43|34|35
Toán vui|Số liền trước của 92 là số nào?|91|99|83|87
Toán vui|Số nào cộng với 30 bằng 48?|18|19|15|11
Toán vui|49 − 6 = ?|43|42|41|44
Toán vui|Dãy số 6, 9, 12, 15, ... số tiếp theo là số nào?|18|25|24|13
Toán vui|Một giờ có 60 phút. 2 giờ có bao nhiêu phút?|120|126|122|128
Toán vui|Số nào cộng với 6 bằng 15?|9|4|3|17
Toán vui|Gấp đôi số 83 là bao nhiêu?|166|160|170|161
Toán vui|Hình vuông có cạnh 2 cm. Chu vi hình vuông là bao nhiêu xăng-ti-mét?|8|9|2|11
Toán vui|64 + 10 = ?|74|73|78|68
Toán vui|77 + 30 = ?|107|112|103|99
Toán vui|Gấp đôi số 60 là bao nhiêu?|120|122|118|125
Toán vui|Chữ số hàng chục của số 957 là chữ số nào?|5|7|9|13
Toán vui|4 + 7 − 4 = ?|7|11|15|12
Toán vui|Số nào cộng với 38 bằng 67?|29|26|34|28
Toán vui|Số liền sau của 98 là số nào?|99|92|98|107
Toán vui|Số liền sau của 92 là số nào?|93|92|99|86
Toán vui|Dãy số 8, 11, 14, 17, ... số tiếp theo là số nào?|20|15|13|25
Toán vui|Chữ số hàng chục của số 904 là chữ số nào?|0|7|4|2
Toán vui|Chữ số hàng trăm của số 494 là chữ số nào?|4|3|10|8
Toán vui|Dãy số 2, 6, 10, 14, ... số tiếp theo là số nào?|18|14|23|10
Toán vui|Một cây bút giá 5000 đồng. Mua 3 cây bút hết bao nhiêu đồng?|15000|14199|15265|16178
Toán vui|Vy chia đều 10 cái kẹo cho 2 bạn. Mỗi bạn được bao nhiêu cái kẹo?|5|10|8|13
Toán vui|Hình chữ nhật có chiều dài 11 cm, chiều rộng 9 cm. Chu vi là bao nhiêu xăng-ti-mét?|40|44|35|41
Toán vui|Hoa có 14 chiếc bánh, được tặng thêm 3 chiếc bánh. Hỏi Hoa có tất cả bao nhiêu chiếc bánh?|17|24|13|18
Toán vui|Linh có 37 quả táo, đã cho bạn 15 quả táo. Hỏi Linh còn lại bao nhiêu quả táo?|22|21|16|19
Toán vui|Số liền trước của 85 là số nào?|84|79|80|88
Toán vui|49 ÷ 7 = ?|7|4|10|12
Toán vui|45 + 60 = ?|105|113|99|109
Toán vui|Hình chữ nhật có chiều dài 8 cm, chiều rộng 2 cm. Chu vi là bao nhiêu xăng-ti-mét?|20|16|12|24
Toán vui|4 × 8 = ?|32|40|36|29
Toán vui|39 − 12 = ?|27|34|24|29
Toán vui|Hình chữ nhật có chiều dài 13 cm, chiều rộng 4 cm. Chu vi là bao nhiêu xăng-ti-mét?|34|31|39|42`;
