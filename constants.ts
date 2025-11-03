import { Subject, SubjectName } from './types.ts';

export const SUBJECTS: Subject[] = [
  {
    name: SubjectName.Math,
    icon: '📐',
    color: 'bg-blue-500',
    gradient: 'from-blue-400 to-blue-600',
    lessons: [
      {
        title: 'Bài 1: Ôn tập về phân số',
        content: 'Ôn lại các kiến thức cơ bản về phân số, cách so sánh và thực hiện các phép tính cộng, trừ, nhân, chia với phân số.',
        imageUrl: 'https://picsum.photos/seed/math_cd_1/400/200',
        questions: [
          { question: 'Kết quả của phép tính 2/3 + 1/6 là?', options: ['5/6', '1/2', '3/9', '1'], correctAnswer: '5/6' },
          { question: 'Phân số nào lớn nhất trong các phân số sau: 3/4, 5/6, 2/3, 7/12?', options: ['3/4', '5/6', '2/3', '7/12'], correctAnswer: '5/6' },
          { question: 'Rút gọn phân số 12/18 ta được phân số tối giản là?', options: ['6/9', '4/6', '2/3', '3/4'], correctAnswer: '2/3' },
          { question: 'Kết quả của phép tính 4/5 x 3/8 là?', options: ['12/40', '7/13', '3/10', '1'], correctAnswer: '3/10' },
          { question: 'Tìm một phân số nằm giữa 1/3 và 1/2.', options: ['1/4', '2/5', '3/5', '1/1'], correctAnswer: '2/5' },
          { question: 'Một lớp học có 2/5 số học sinh là nữ. Hỏi số học sinh nam chiếm bao nhiêu phần?', options: ['1/5', '2/5', '3/5', '4/5'], correctAnswer: '3/5' },
        ],
      },
      {
        title: 'Bài 2: Ôn tập về số thập phân',
        content: 'Củng cố kiến thức về đọc, viết, so sánh và cấu tạo của số thập phân.',
        imageUrl: 'https://picsum.photos/seed/math_cd_2/400/200',
        questions: [
          { question: 'Trong số 12,345, chữ số 4 thuộc hàng nào?', options: ['Hàng phần mười', 'Hàng phần trăm', 'Hàng phần nghìn', 'Hàng đơn vị'], correctAnswer: 'Hàng phần trăm' },
          { question: 'Viết số "Năm đơn vị, hai phần mười"', options: ['5,02', '5,2', '2,5', '50,2'], correctAnswer: '5,2' },
          { question: 'Số thập phân nào bằng với phân số 3/4?', options: ['3.4', '0.34', '0.75', '7.5'], correctAnswer: '0.75' },
          { question: 'Sắp xếp các số sau theo thứ tự từ bé đến lớn: 0.7, 0.55, 1.2, 0.505', options: ['0.7, 0.55, 1.2, 0.505', '0.505, 0.55, 0.7, 1.2', '1.2, 0.7, 0.55, 0.505', '0.55, 0.505, 0.7, 1.2'], correctAnswer: '0.505, 0.55, 0.7, 1.2' },
          { question: 'Viết hỗn số 7 9/100 dưới dạng số thập phân.', options: ['7.9', '7.09', '7.009', '79.100'], correctAnswer: '7.09' },
        ],
      },
      {
        title: 'Bài 3: Cộng, trừ số thập phân',
        content: 'Thực hành các phép tính cộng và trừ các số thập phân, áp dụng vào giải các bài toán thực tế.',
        imageUrl: 'https://picsum.photos/seed/math_cd_3/400/200',
        questions: [
          { question: '15.9 + 8.75 = ?', options: ['24.65', '23.65', '24.55', '9.34'], correctAnswer: '24.65' },
          { question: 'Một sợi dây dài 5.2m, người ta cắt đi 1.5m. Hỏi sợi dây còn lại dài bao nhiêu mét?', options: ['3.7m', '4.7m', '3.5m', '4.5m'], correctAnswer: '3.7m' },
          { question: 'Tìm x, biết x + 3.5 = 10', options: ['7.5', '6.5', '13.5', '5.5'], correctAnswer: '6.5' },
          { question: '30 - 12.5 = ?', options: ['17.5', '18.5', '27.5', '28.5'], correctAnswer: '17.5' },
          { question: 'Tổng của ba số là 15. Tổng của số thứ nhất và số thứ hai là 8.5. Tổng của số thứ hai và số thứ ba là 10.2. Tìm số thứ hai.', options: ['3.7', '4.8', '5.3', '6.5'], correctAnswer: '3.7' },
        ],
      },
      {
        title: 'Bài 4: Nhân số thập phân',
        content: 'Học cách nhân một số thập phân với một số tự nhiên, nhân một số thập phân với một số thập phân.',
        imageUrl: 'https://picsum.photos/seed/math_cd_4/400/200',
        questions: [
          { question: '3.5 x 7 = ?', options: ['24.5', '21.5', '245', '2.45'], correctAnswer: '24.5' },
          { question: '2.5 x 1.2 = ?', options: ['3', '3.0', '0.3', '30'], correctAnswer: '3.0' },
          { question: 'Một mảnh vườn hình chữ nhật có chiều dài 12.5m và chiều rộng 8.2m. Diện tích mảnh vườn là?', options: ['102.5m²', '100m²', '20.7m²', '10.25m²'], correctAnswer: '102.5m²' },
          { question: 'Kết quả của 12.5 x 0.1 là?', options: ['125', '1.25', '0.125', '12.50'], correctAnswer: '1.25' },
          { question: 'Nếu một số được nhân với 0.01 thì số đó thay đổi như thế nào?', options: ['Tăng 100 lần', 'Giảm 100 lần', 'Tăng 10 lần', 'Giảm 10 lần'], correctAnswer: 'Giảm 100 lần' },
        ],
      },
      {
        title: 'Bài 5: Chia số thập phân',
        content: 'Thực hiện phép chia một số thập phân cho một số tự nhiên, chia một số thập phân cho một số thập phân.',
        imageUrl: 'https://picsum.photos/seed/math_cd_5/400/200',
        questions: [
          { question: '8.4 / 2 = ?', options: ['4.2', '42', '0.42', '4.02'], correctAnswer: '4.2' },
          { question: '6.5 / 2.5 = ?', options: ['2.6', '26', '0.26', '2.06'], correctAnswer: '2.6' },
          { question: 'May 5 bộ quần áo hết 12.5m vải. Hỏi may 1 bộ quần áo hết bao nhiêu mét vải?', options: ['2.5m', '3m', '2.25m', '62.5m'], correctAnswer: '2.5m' },
          { question: 'Tìm thương và số dư trong phép chia 21.5 cho 4 (lấy 2 chữ số ở phần thập phân của thương).', options: ['Thương 5.37, dư 0.02', 'Thương 5.3, dư 1.5', 'Thương 5.37, dư 2', 'Thương 5.3, dư 0.2'], correctAnswer: 'Thương 5.37, dư 0.02' },
          { question: 'Một thanh sắt dài 6.2m nặng 23.56kg. Hỏi 1m của thanh sắt đó nặng bao nhiêu kg?', options: ['3.8kg', '4.2kg', '3.56kg', '4kg'], correctAnswer: '3.8kg' },
        ],
      },
      {
        title: 'Bài 6: Tỉ số phần trăm',
        content: 'Tìm hiểu khái niệm về tỉ số phần trăm, cách đọc, viết và ứng dụng để giải các bài toán liên quan.',
        imageUrl: 'https://picsum.photos/seed/math_cd_6/400/200',
        questions: [
          { question: 'Viết 75% dưới dạng phân số tối giản.', options: ['3/4', '7/5', '75/100', '1/4'], correctAnswer: '3/4' },
          { question: 'Lớp 5A có 40 học sinh, trong đó có 10 học sinh nữ. Tỉ số phần trăm của học sinh nữ so với cả lớp là?', options: ['25%', '40%', '10%', '50%'], correctAnswer: '25%' },
          { question: 'Tìm 15% của 200.', options: ['15', '20', '30', '45'], correctAnswer: '30' },
          { question: 'Tìm một số biết 20% của nó là 50.', options: ['10', '250', '1000', '200'], correctAnswer: '250' },
          { question: 'Một chiếc áo giá 300,000 đồng, giảm giá 10%. Hỏi giá mới của chiếc áo là bao nhiêu?', options: ['270,000 đồng', '30,000 đồng', '330,000 đồng', '290,000 đồng'], correctAnswer: '270,000 đồng' },
        ],
      },
      {
        title: 'Bài 7: Hình tam giác, diện tích hình tam giác',
        content: 'Nhận biết các loại hình tam giác và học công thức tính diện tích hình tam giác.',
        imageUrl: 'https://picsum.photos/seed/math_cd_7/400/200',
        questions: [
          { question: 'Diện tích hình tam giác có đáy 10cm và chiều cao 5cm là bao nhiêu?', options: ['25cm²', '50cm²', '15cm²', '30cm²'], correctAnswer: '25cm²' },
          { question: 'Một tam giác vuông có hai cạnh góc vuông là 3cm và 4cm. Diện tích của nó là?', options: ['6cm²', '7cm²', '12cm²', '5cm²'], correctAnswer: '6cm²' },
          { question: 'Tổng số đo ba góc trong một tam giác bằng bao nhiêu độ?', options: ['90°', '180°', '360°', '100°'], correctAnswer: '180°' },
          { question: 'Một hình tam giác có diện tích 40cm² và độ dài đáy là 10cm. Chiều cao tương ứng của tam giác là?', options: ['4cm', '8cm', '20cm', '5cm'], correctAnswer: '8cm' },
          { question: 'Một tam giác có độ dài các cạnh là 5cm, 12cm, 13cm. Đây là loại tam giác gì?', options: ['Tam giác đều', 'Tam giác cân', 'Tam giác vuông', 'Tam giác tù'], correctAnswer: 'Tam giác vuông' },
        ],
      },
      {
        title: 'Bài 8: Hình thang, diện tích hình thang',
        content: 'Nhận biết các đặc điểm của hình thang và học công thức tính diện tích hình thang.',
        imageUrl: 'https://picsum.photos/seed/math_cd_8/400/200',
        questions: [
          { question: 'Diện tích hình thang có đáy lớn 8cm, đáy bé 6cm và chiều cao 5cm là?', options: ['35cm²', '70cm²', '40cm²', '240cm²'], correctAnswer: '35cm²' },
          { question: 'Công thức tính diện tích hình thang là gì?', options: ['(đáy lớn + đáy bé) x chiều cao / 2', 'đáy x chiều cao', 'cạnh x cạnh', 'dài x rộng'], correctAnswer: '(đáy lớn + đáy bé) x chiều cao / 2' },
          { question: 'Một thửa ruộng hình thang có diện tích 100m², chiều cao 10m. Tổng độ dài hai đáy là?', options: ['10m', '15m', '20m', '25m'], correctAnswer: '20m' },
          { question: 'Một hình thang có diện tích 60cm², hiệu hai đáy là 4cm và chiều cao là 6cm. Độ dài đáy lớn là?', options: ['12cm', '8cm', '10cm', '14cm'], correctAnswer: '12cm' },
          { question: 'Trong hình thang cân, hai cạnh bên có đặc điểm gì?', options: ['Song song', 'Bằng nhau', 'Vuông góc', 'Khác nhau'], correctAnswer: 'Bằng nhau' },
        ],
      },
      {
        title: 'Bài 9: Hình tròn, chu vi và diện tích hình tròn',
        content: 'Tìm hiểu về hình tròn, đường tròn và các công thức tính chu vi, diện tích của hình tròn.',
        imageUrl: 'https://picsum.photos/seed/math_cd_9/400/200',
        questions: [
          { question: 'Chu vi hình tròn có bán kính 2cm là? (lấy pi = 3.14)', options: ['12.56cm', '6.28cm', '25.12cm', '3.14cm'], correctAnswer: '12.56cm' },
          { question: 'Diện tích hình tròn có đường kính 10cm là? (lấy pi = 3.14)', options: ['78.5cm²', '314cm²', '31.4cm²', '15.7cm²'], correctAnswer: '78.5cm²' },
          { question: 'Nếu bán kính hình tròn tăng lên 2 lần thì diện tích tăng lên mấy lần?', options: ['2 lần', '3 lần', '4 lần', '6 lần'], correctAnswer: '4 lần' },
          { question: 'Một bánh xe có chu vi là 1.884m. Bán kính của bánh xe đó là? (lấy pi = 3.14)', options: ['0.3m', '0.6m', '0.9m', '1.2m'], correctAnswer: '0.3m' },
          { question: 'Diện tích của nửa hình tròn có đường kính 8cm là? (lấy pi = 3.14)', options: ['50.24cm²', '100.48cm²', '12.56cm²', '25.12cm²'], correctAnswer: '25.12cm²' },
        ],
      },
      {
        title: 'Bài 10: Hình hộp chữ nhật, hình lập phương',
        content: 'Nhận biết đặc điểm, tính diện tích xung quanh và diện tích toàn phần của hình hộp chữ nhật và hình lập phương.',
        imageUrl: 'https://picsum.photos/seed/math_cd_10/400/200',
        questions: [
          { question: 'Diện tích xung quanh của hình lập phương có cạnh 4cm là?', options: ['64cm²', '96cm²', '16cm²', '48cm²'], correctAnswer: '64cm²' },
          { question: 'Hình hộp chữ nhật có bao nhiêu cạnh?', options: ['12', '8', '6', '4'], correctAnswer: '12' },
          { question: 'Diện tích toàn phần của hình lập phương có cạnh 5cm là?', options: ['100cm²', '125cm²', '150cm²', '25cm²'], correctAnswer: '150cm²' },
          { question: 'Một hình hộp chữ nhật có chiều dài 5cm, rộng 3cm, cao 4cm. Diện tích xung quanh là?', options: ['60cm²', '64cm²', '94cm²', '32cm²'], correctAnswer: '64cm²' },
          { question: 'Người ta sơn toàn bộ mặt ngoài của một cái thùng hình lập phương không nắp có cạnh 1.5m. Diện tích cần sơn là?', options: ['9m²', '13.5m²', '11.25m²', '10m²'], correctAnswer: '11.25m²' },
        ],
      },
      {
        title: 'Bài 11: Thể tích hình hộp chữ nhật và hình lập phương',
        content: 'Học công thức và thực hành tính thể tích của hình hộp chữ nhật và hình lập phương.',
        imageUrl: 'https://picsum.photos/seed/math_cd_11/400/200',
        questions: [
          { question: 'Thể tích hình lập phương có cạnh 3cm là?', options: ['27cm³', '9cm³', '18cm³', '54cm³'], correctAnswer: '27cm³' },
          { question: 'Một bể cá hình hộp chữ nhật có chiều dài 1m, rộng 0.5m, cao 0.8m. Thể tích bể là?', options: ['0.4m³', '4m³', '0.04m³', '40m³'], correctAnswer: '0.4m³' },
          { question: 'Công thức tính thể tích hình hộp chữ nhật là gì?', options: ['dài x rộng', 'dài + rộng + cao', 'dài x rộng x cao', 'cạnh x cạnh x 6'], correctAnswer: 'dài x rộng x cao' },
          { question: 'Một cái hộp hình lập phương có thể tích là 64dm³. Cạnh của hộp đó là?', options: ['8dm', '16dm', '4dm', '32dm'], correctAnswer: '4dm' },
          { question: 'Người ta đổ 120 lít nước vào một cái thùng hình hộp chữ nhật có chiều dài 50cm, rộng 40cm. Hỏi mực nước trong thùng cao bao nhiêu cm? (1 lít = 1dm³)', options: ['6cm', '60cm', '24cm', '30cm'], correctAnswer: '60cm' },
        ],
      },
       {
        title: 'Bài 12: Vận tốc, quãng đường, thời gian',
        content: 'Tìm hiểu về ba đại lượng trong toán chuyển động đều và mối quan hệ giữa chúng.',
        imageUrl: 'https://picsum.photos/seed/math_cd_12/400/200',
        questions: [
          { question: 'Một người đi xe máy với vận tốc 40 km/giờ. Sau 2 giờ, người đó đi được bao nhiêu km?', options: ['80km', '20km', '42km', '60km'], correctAnswer: '80km' },
          { question: 'Một ô tô đi quãng đường 150km hết 3 giờ. Vận tốc của ô tô là?', options: ['50 km/giờ', '450 km/giờ', '153 km/giờ', '75 km/giờ'], correctAnswer: '50 km/giờ' },
          { question: 'Một người đi bộ quãng đường 6km với vận tốc 4 km/giờ. Thời gian người đó đi là?', options: ['1.5 giờ', '2 giờ', '24 phút', '10 giờ'], correctAnswer: '1.5 giờ' },
          { question: 'Vận tốc 15m/giây bằng bao nhiêu km/giờ?', options: ['90 km/giờ', '54 km/giờ', '30 km/giờ', '45 km/giờ'], correctAnswer: '54 km/giờ' },
          { question: 'Lúc 7 giờ sáng, một ô tô khởi hành từ A đến B với vận tốc 60 km/giờ. Cùng lúc đó, một xe máy khởi hành từ B về A với vận tốc 40 km/giờ. Biết quãng đường AB dài 200km. Hỏi hai xe gặp nhau lúc mấy giờ?', options: ['8 giờ', '9 giờ', '10 giờ', '9 giờ 30 phút'], correctAnswer: '9 giờ' },
        ],
      },
      {
        title: 'Bài 13: Ôn tập cuối năm',
        content: 'Tổng hợp và ôn luyện lại tất cả các kiến thức quan trọng đã học trong chương trình Toán lớp 5.',
        imageUrl: 'https://picsum.photos/seed/math_cd_13/400/200',
        questions: [
          { question: 'Kết quả của 2.5 + 3/4 là?', options: ['3.25', '2.78', '3.5', '4'], correctAnswer: '3.25' },
          { question: 'Hình tròn có chu vi 31.4cm, bán kính của nó là? (lấy pi=3.14)', options: ['5cm', '10cm', '15.7cm', '3.14cm'], correctAnswer: '5cm' },
          { question: 'Một cửa hàng có 500kg gạo. Buổi sáng bán được 30% số gạo đó. Hỏi cửa hàng còn lại bao nhiêu kg gạo?', options: ['150kg', '350kg', '200kg', '470kg'], correctAnswer: '350kg' },
          { question: 'Tìm x, biết: (x - 1.2) * 2 = 5.6', options: ['4', '2.8', '1.6', '3.4'], correctAnswer: '4' },
          { question: 'Diện tích toàn phần của hình lập phương có cạnh bằng trung bình cộng của 3, 4, 5 là?', options: ['96cm²', '64cm²', '16cm²', '125cm²'], correctAnswer: '96cm²' },
        ],
      }
    ],
    game: {
        title: 'Thử thách tính nhẩm',
        description: 'Trả lời nhanh các phép tính trong 60 giây!',
        questions: [
            { question: '12 x 12 = ?', options: ['124', '144', '134', '154'], correctAnswer: '144' },
            { question: '100 - 35 = ?', options: ['65', '55', '75', '45'], correctAnswer: '65' },
            { question: 'Số nào chia hết cho cả 2 và 5?', options: ['12', '25', '30', '32'], correctAnswer: '30' },
            { question: '9 x 7 = ?', options: ['56', '63', '72', '54'], correctAnswer: '63' },
            { question: '2.5 + 2.5 = ?', options: ['4.0', '4.5', '5.0', '5.5'], correctAnswer: '5.0' },
            { question: '1/2 của 50 là bao nhiêu?', options: ['100', '25', '20', '30'], correctAnswer: '25' },
            { question: '25 x 4 = ?', options: ['80', '90', '100', '120'], correctAnswer: '100' },
        ]
    }
  },
  {
    name: SubjectName.Vietnamese,
    icon: '📝',
    color: 'bg-red-500',
    gradient: 'from-red-400 to-red-600',
    lessons: [
       {
        title: 'Bài 1: Mở rộng vốn từ - Tổ quốc',
        content: 'Cùng tìm hiểu và mở rộng vốn từ ngữ về quê hương, đất nước, những từ ngữ thể hiện lòng yêu nước và tự hào dân tộc.',
        imageUrl: 'https://picsum.photos/seed/vietnamese_cts_1/400/200',
        questions: [
          { question: 'Dòng nào dưới đây chỉ gồm các từ nói về Tổ quốc?', options: ['Quê hương, đất nước, giang sơn', 'Làng xóm, phố phường, trường học', 'Yêu thương, đùm bọc, đoàn kết', 'Cần cù, dũng cảm, thông minh'], correctAnswer: 'Quê hương, đất nước, giang sơn' },
          { question: 'Từ "sơn hà" có nghĩa là gì?', options: ['Sông núi', 'Biển cả', 'Đồng bằng', 'Rừng cây'], correctAnswer: 'Sông núi' },
          { question: 'Câu thành ngữ nào thể hiện lòng yêu nước?', options: ['Uống nước nhớ nguồn', 'Chị ngã em nâng', 'Bầu ơi thương lấy bí cùng', 'Tấc đất tấc vàng'], correctAnswer: 'Tấc đất tấc vàng' },
          { question: 'Từ nào không cùng nhóm với các từ còn lại: non sông, đất nước, quê cha đất tổ, quê mùa?', options: ['non sông', 'đất nước', 'quê cha đất tổ', 'quê mùa'], correctAnswer: 'quê mùa' },
          { question: 'Trong câu "Dân ta có một lòng nồng nàn yêu nước", từ "nồng nàn" thuộc loại từ gì?', options: ['Danh từ', 'Động từ', 'Tính từ', 'Quan hệ từ'], correctAnswer: 'Tính từ' },
        ],
      },
      {
        title: 'Bài 2: Từ đồng nghĩa - Từ trái nghĩa',
        content: 'Ôn tập và phân biệt từ đồng nghĩa (nghĩa giống hoặc gần giống nhau) và từ trái nghĩa (nghĩa trái ngược nhau) để sử dụng từ ngữ chính xác, sinh động.',
        imageUrl: 'https://picsum.photos/seed/vietnamese_cts_2/400/200',
        questions: [
          { question: 'Từ nào đồng nghĩa với từ "hòa bình"?', options: ['Chiến tranh', 'Xung đột', 'Thanh bình', 'Hỗn loạn'], correctAnswer: 'Thanh bình' },
          { question: 'Cặp từ nào sau đây là cặp từ trái nghĩa?', options: ['To lớn - khổng lồ', 'Vui vẻ - phấn khởi', 'Chăm chỉ - siêng năng', 'Đoàn kết - chia rẽ'], correctAnswer: 'Đoàn kết - chia rẽ' },
          { question: 'Tìm từ trái nghĩa với từ "dũng cảm".', options: ['Gan dạ', 'Anh hùng', 'Hèn nhát', 'Quả cảm'], correctAnswer: 'Hèn nhát' },
          { question: 'Trong các từ sau, từ nào không đồng nghĩa với từ "nhìn"?', options: ['Trông', 'Ngó', 'Liếc', 'Nghe'], correctAnswer: 'Nghe' },
          { question: 'Chọn từ thích hợp điền vào chỗ trống: "Nước sơn ..... mà gỗ thì tốt."', options: ['xấu', 'đẹp', 'bền', 'tốt'], correctAnswer: 'xấu' },
        ],
      },
      {
        title: 'Bài 3: Từ nhiều nghĩa',
        content: 'Khám phá sự thú vị của Tiếng Việt qua các từ có nhiều nghĩa. Một từ có thể có một nghĩa gốc và một hoặc một số nghĩa chuyển.',
        imageUrl: 'https://picsum.photos/seed/vietnamese_cts_3/400/200',
        questions: [
            { question: 'Trong câu "Lưỡi dao rất sắc", từ "lưỡi" được dùng với nghĩa gì?', options: ['Nghĩa gốc', 'Nghĩa chuyển'], correctAnswer: 'Nghĩa gốc' },
            { question: 'Từ "chân" trong câu nào được dùng với nghĩa chuyển?', options: ['Em bé đau chân.', 'Cái bàn có bốn chân.', 'Bố em đi giày vào chân.', 'Bà xoa bóp chân.'], correctAnswer: 'Cái bàn có bốn chân.' },
            { question: 'Từ "xuân" trong câu "Chúc mừng năm mới, chúc mừng một mùa xuân mới." có mấy nghĩa?', options: ['Một nghĩa', 'Hai nghĩa', 'Ba nghĩa', 'Không có nghĩa'], correctAnswer: 'Hai nghĩa' },
            { question: 'Từ "ăn" trong câu "Tàu ăn hàng ở cảng." được dùng với nghĩa gì?', options: ['Nghĩa gốc', 'Nghĩa chuyển'], correctAnswer: 'Nghĩa chuyển' },
            { question: 'Từ "đầu" trong câu nào được dùng với nghĩa gốc?', options: ['Nước chảy về đầu nguồn.', 'Em là học sinh đứng đầu lớp.', 'Cái đầu của em rất thông minh.', 'Nhà em ở đầu làng.'], correctAnswer: 'Cái đầu của em rất thông minh.' },
        ],
      },
      {
        title: 'Bài 4: Đại từ xưng hô',
        content: 'Đại từ là từ dùng để xưng hô hay để thay thế danh từ, động từ, tính từ (hoặc cụm từ) trong câu cho khỏi lặp lại các từ ngữ ấy.',
        imageUrl: 'https://picsum.photos/seed/vietnamese_cts_4/400/200',
        questions: [
          { question: 'Trong câu "Chúng em đang học bài.", từ nào là đại từ?', options: ['Chúng em', 'học bài', 'đang', 'em'], correctAnswer: 'Chúng em' },
          { question: 'Điền đại từ thích hợp vào chỗ trống: "Hoa là học sinh giỏi. ... luôn giúp đỡ bạn bè."', options: ['Nó', 'Bạn ấy', 'Chúng', 'Ta'], correctAnswer: 'Bạn ấy' },
          { question: 'Đại từ "ai" dùng để hỏi về gì?', options: ['Sự vật', 'Hành động', 'Người', 'Thời gian'], correctAnswer: 'Người' },
          { question: 'Trong câu "Nam và Lan đang chơi cờ. Họ rất tập trung.", từ "họ" thay thế cho từ ngữ nào?', options: ['Nam', 'Lan', 'Nam và Lan', 'cờ'], correctAnswer: 'Nam và Lan' },
          { question: 'Câu nào sau đây sử dụng đại từ không phù hợp?', options: ['Bà ơi, cháu yêu bà lắm.', 'Mẹ ơi, nó đói bụng ạ.', 'Thưa thầy, chúng em đã làm bài xong.', 'Bạn có đi chơi không?'], correctAnswer: 'Mẹ ơi, nó đói bụng ạ.' },
        ],
      },
      {
        title: 'Bài 5: Quan hệ từ',
        content: 'Quan hệ từ dùng để nối các từ ngữ hoặc các câu, nhằm thể hiện mối quan hệ nghĩa giữa những từ ngữ hoặc những câu ấy với nhau.',
        imageUrl: 'https://picsum.photos/seed/vietnamese_cts_5/400/200',
        questions: [
          { question: 'Quan hệ từ trong câu "Trời mưa to nhưng em vẫn đi học." thể hiện quan hệ gì?', options: ['Nguyên nhân - kết quả', 'Tương phản', 'Tăng tiến', 'Giả thiết - kết quả'], correctAnswer: 'Tương phản' },
          { question: 'Cặp quan hệ từ "Nếu...thì..." biểu thị quan hệ gì?', options: ['Tương phản', 'Tăng tiến', 'Nguyên nhân - kết quả', 'Giả thiết - kết quả'], correctAnswer: 'Giả thiết - kết quả' },
          { question: 'Điền vào chỗ trống: "... Lan học giỏi ... bạn ấy còn hát hay."', options: ['Tuy ... nhưng', 'Không những ... mà', 'Hễ ... thì', 'Vì ... nên'], correctAnswer: 'Không những ... mà' },
          { question: 'Câu "Sở dĩ em được điểm cao là vì em chăm học." có mấy quan hệ từ?', options: ['Một', 'Hai', 'Ba', 'Bốn'], correctAnswer: 'Hai' },
          { question: 'Vế câu "gió thổi mạnh" cần thêm cặp quan hệ từ nào để tạo câu ghép chỉ điều kiện-kết quả?', options: ['Nếu ... thì cây đổ.', 'Vì ... nên cây đổ.', 'Tuy ... nhưng cây không đổ.', 'Không những ... mà cây còn đổ.'], correctAnswer: 'Nếu ... thì cây đổ.' },
        ],
      },
      {
        title: 'Bài 6: Tả cảnh (Tả cơn mưa)',
        content: 'Học cách quan sát và sử dụng từ ngữ, hình ảnh, biện pháp tu từ để viết một đoạn văn tả cơn mưa thật sinh động và hấp dẫn.',
        imageUrl: 'https://picsum.photos/seed/vietnamese_cts_6/400/200',
        questions: [
            { question: 'Khi tả cơn mưa, em nên tả theo trình tự nào?', options: ['Tả lúc mưa to nhất trước', 'Tả từ lúc sắp mưa, trong cơn mưa đến lúc tạnh mưa', 'Chỉ cần tả cảnh vật sau cơn mưa', 'Tả cảnh bầu trời trước rồi tả mưa ngay'], correctAnswer: 'Tả từ lúc sắp mưa, trong cơn mưa đến lúc tạnh mưa' },
            { question: 'Để bài văn tả cảnh sinh động hơn, em nên sử dụng biện pháp nghệ thuật nào?', options: ['Liệt kê', 'So sánh, nhân hóa', 'Nói giảm, nói tránh', 'Lặp từ'], correctAnswer: 'So sánh, nhân hóa' },
            { question: 'Âm thanh nào thường xuất hiện trước cơn mưa rào?', options: ['Tiếng chim hót', 'Tiếng sấm', 'Tiếng xe cộ', 'Tiếng nhạc'], correctAnswer: 'Tiếng sấm' },
            { question: 'Câu văn nào sau đây sử dụng biện pháp nhân hóa để tả cây cối trong mưa?', options: ['Cây cối xanh tươi.', 'Những hạt mưa rơi trên lá cây.', 'Cây cối hả hê tắm mưa.', 'Cây bàng cao lớn.'], correctAnswer: 'Cây cối hả hê tắm mưa.' },
            { question: 'Kết thúc bài văn tả cơn mưa, em nên viết về điều gì?', options: ['Cảm xúc của em về cơn mưa.', 'Kể một câu chuyện khác.', 'Mô tả lại bầu trời.', 'Liệt kê các loài cây.'], correctAnswer: 'Cảm xúc của em về cơn mưa.' },
        ],
      }
    ],
    game: {
        title: 'Ô chữ Tiếng Việt',
        description: 'Tìm từ đúng trong 60 giây!',
        questions: [
            { question: 'Từ nào viết đúng chính tả?', options: ['Nong Nanh', 'Long Lanh', 'Nong Lanh', 'Long Nanh'], correctAnswer: 'Long Lanh' },
            { question: 'Đâu là từ láy?', options: ['Tươi tốt', 'Xinh xắn', 'Bàn ghế', 'Sách vở'], correctAnswer: 'Xinh xắn' },
            { question: 'Nghĩa của từ "siêng năng" là gì?', options: ['Lười biếng', 'Chăm chỉ', 'Thông minh', 'Nhanh nhẹn'], correctAnswer: 'Chăm chỉ' },
            { question: 'Điền vào chỗ trống: "... hay làm, .... hay ăn"', options: ['Siêng - lười', 'Có - thì', 'Chịu - biếng', 'Chăm - ham'], correctAnswer: 'Có - thì' },
            { question: 'Câu "Trời xanh ngắt." thuộc mẫu câu nào?', options: ['Ai là gì?', 'Ai làm gì?', 'Ai thế nào?', 'Không thuộc mẫu nào'], correctAnswer: 'Ai thế nào?' },
        ]
    }
  },
  {
    name: SubjectName.English,
    icon: '🇬🇧',
    color: 'bg-green-500',
    gradient: 'from-green-400 to-green-600',
    lessons: [
      {
        title: 'Lesson: Simple Present Tense',
        content: 'The simple present is a verb tense with two main uses. We use the simple present tense when an action is happening right now, or when it happens regularly.',
        imageUrl: 'https://picsum.photos/seed/english1/400/200',
        questions: [
          { question: 'What is the capital of England?', options: ['Paris', 'London', 'Berlin', 'Hanoi'], correctAnswer: 'London' },
          { question: 'I ___ (play) football every Sunday.', options: ['play', 'plays', 'playing', 'am playing'], correctAnswer: 'play' },
          { question: 'She ___ (not like) coffee.', options: ['don\'t like', 'doesn\'t like', 'not likes', 'is not like'], correctAnswer: 'doesn\'t like' },
          { question: '___ your father work in a hospital?', options: ['Do', 'Does', 'Is', 'Are'], correctAnswer: 'Does' },
          { question: 'The sun ___ in the East.', options: ['rise', 'rises', 'is rising', 'rose'], correctAnswer: 'rises' },
        ],
      },
      {
        title: 'Lesson: Prepositions of Place',
        content: "Learn how to use prepositions like 'in', 'on', 'under', 'next to' to describe where things are.",
        imageUrl: 'https://picsum.photos/seed/english2/400/200',
        questions: [
          { question: 'The cat is ___ the table.', options: ['on', 'in', 'at', 'with'], correctAnswer: 'on' },
          { question: 'The book is ___ the bag.', options: ['on', 'under', 'in', 'at'], correctAnswer: 'in' },
          { question: 'The school is ___ the park and the library.', options: ['under', 'between', 'on', 'in'], correctAnswer: 'between' },
          { question: 'My house is ___ the cinema.', options: ['on', 'in front of', 'in', 'at'], correctAnswer: 'in front of' },
          { question: 'The picture is hanging ___ the wall.', options: ['at', 'in', 'on', 'under'], correctAnswer: 'on' },
        ],
      },
      {
        title: 'Lesson: Past Simple Tense',
        content: 'The simple past tense is used to talk about actions that happened and finished at a specific time in the past. Regular verbs end in -ed.',
        imageUrl: 'https://picsum.photos/seed/english3/400/200',
        questions: [
            { question: 'She ___ to the park yesterday.', options: ['go', 'goes', 'went', 'going'], correctAnswer: 'went' },
            { question: 'I ___ my homework last night.', options: ['do', 'did', 'does', 'doing'], correctAnswer: 'did' },
            { question: '___ you see the movie yesterday?', options: ['Do', 'Does', 'Did', 'Are'], correctAnswer: 'Did' },
            { question: 'They ___ (not visit) their grandparents last week.', options: ['didn\'t visit', 'don\'t visit', 'not visited', 'weren\'t visit'], correctAnswer: 'didn\'t visit' },
            { question: 'What is the past form of the verb "eat"?', options: ['eated', 'eat', 'ate', 'eaten'], correctAnswer: 'ate' },
        ],
      }
    ],
    game: {
        title: 'Vocabulary Race',
        description: 'Choose the correct meaning in 60 seconds!',
        questions: [
            { question: 'Which animal says "meow"?', options: ['Dog', 'Cat', 'Bird', 'Fish'], correctAnswer: 'Cat' },
            { question: 'What color is the sky on a sunny day?', options: ['Red', 'Green', 'Blue', 'Yellow'], correctAnswer: 'Blue' },
            { question: 'A person who flies a plane is a ___', options: ['doctor', 'teacher', 'pilot', 'singer'], correctAnswer: 'pilot' },
            { question: 'What is the opposite of "hot"?', options: ['Warm', 'Cold', 'Cool', 'Sunny'], correctAnswer: 'Cold' },
            { question: 'How many months are in a year?', options: ['10', '11', '12', '13'], correctAnswer: '12' },
        ]
    }
  },
  {
    name: SubjectName.Science,
    icon: '🌿',
    color: 'bg-orange-500',
    gradient: 'from-orange-400 to-orange-600',
    lessons: [
      {
        title: 'Bài học: Vòng tuần hoàn của nước',
        content: 'Nước trên Trái Đất luôn luân chuyển theo một vòng tuần hoàn. Nước bốc hơi, tạo thành mây, mưa xuống, chảy ra sông, biển rồi lại bốc hơi.',
        imageUrl: 'https://picsum.photos/seed/science1/400/200',
        questions: [
          { question: 'Quá trình nước biến thành hơi nước gọi là gì?', options: ['Ngưng tụ', 'Bốc hơi', 'Đông đặc', 'Mưa'], correctAnswer: 'Bốc hơi' },
          { question: 'Mây được tạo thành từ đâu?', options: ['Bụi', 'Hơi nước', 'Không khí', 'Lửa'], correctAnswer: 'Hơi nước' },
          { question: 'Hiện tượng hơi nước trong không khí biến thành nước lỏng gọi là gì?', options: ['Bốc hơi', 'Bay hơi', 'Ngưng tụ', 'Thăng hoa'], correctAnswer: 'Ngưng tụ' },
          { question: 'Yếu tố nào là nguồn năng lượng chính cho vòng tuần hoàn của nước?', options: ['Mặt Trăng', 'Gió', 'Mặt Trời', 'Động đất'], correctAnswer: 'Mặt Trời' },
          { question: 'Nước ngầm được hình thành chủ yếu do đâu?', options: ['Nước mưa thấm xuống đất', 'Sông hồ', 'Băng tan', 'Biển'], correctAnswer: 'Nước mưa thấm xuống đất' },
        ],
      },
      {
        title: 'Bài học: Hệ Mặt Trời',
        content: 'Khám phá các hành tinh trong Hệ Mặt Trời của chúng ta, vị trí của Trái Đất và các thiên thể khác quay quanh Mặt Trời.',
        imageUrl: 'https://picsum.photos/seed/science2/400/200',
        questions: [
          { question: "Hành tinh nào được mệnh danh là 'Hành tinh Đỏ'?", options: ['Sao Kim', 'Sao Hỏa', 'Sao Mộc', 'Sao Thổ'], correctAnswer: 'Sao Hỏa' },
          { question: 'Trái Đất là hành tinh thứ mấy tính từ Mặt Trời?', options: ['1', '2', '3', '4'], correctAnswer: '3' },
          { question: 'Hành tinh nào lớn nhất trong Hệ Mặt Trời?', options: ['Trái Đất', 'Sao Mộc', 'Sao Thiên Vương', 'Sao Thổ'], correctAnswer: 'Sao Mộc' },
          { question: 'Hành tinh nào có vành đai nổi tiếng nhất?', options: ['Sao Hỏa', 'Sao Thiên Vương', 'Sao Hải Vương', 'Sao Thổ'], correctAnswer: 'Sao Thổ' },
          { question: 'Tại sao chúng ta chỉ thấy một mặt của Mặt Trăng?', options: ['Mặt Trăng không quay', 'Trái Đất quay quá nhanh', 'Thời gian tự quay của Mặt Trăng bằng thời gian nó quay quanh Trái Đất', 'Mặt Trăng không có ánh sáng'], correctAnswer: 'Thời gian tự quay của Mặt Trăng bằng thời gian nó quay quanh Trái Đất' },
        ],
      },
      {
        title: 'Bài học: Chuỗi thức ăn trong tự nhiên',
        content: 'Chuỗi thức ăn là một dãy gồm nhiều loài sinh vật có quan hệ dinh dưỡng với nhau. Loài đứng trước là thức ăn của loài đứng sau.',
        imageUrl: 'https://picsum.photos/seed/science3/400/200',
        questions: [
            { question: 'Trong chuỗi thức ăn: Cỏ -> Sâu -> Chim. Sinh vật nào là sinh vật sản xuất?', options: ['Cỏ', 'Sâu', 'Chim', 'Không có'], correctAnswer: 'Cỏ' },
            { question: 'Đâu là ví dụ đúng về một chuỗi thức ăn?', options: ['Hổ -> Cỏ -> Hươu', 'Cỏ -> Hươu -> Hổ', 'Hươu -> Hổ -> Cỏ', 'Cỏ -> Hổ -> Hươu'], correctAnswer: 'Cỏ -> Hươu -> Hổ' },
            { question: 'Con hươu trong chuỗi thức ăn: Cỏ -> Hươu -> Hổ, được gọi là gì?', options: ['Sinh vật sản xuất', 'Sinh vật tiêu thụ bậc 1', 'Sinh vật tiêu thụ bậc 2', 'Sinh vật phân giải'], correctAnswer: 'Sinh vật tiêu thụ bậc 1' },
            { question: 'Loài nào đứng đầu trong hầu hết các chuỗi thức ăn trên cạn?', options: ['Thực vật', 'Động vật ăn cỏ', 'Động vật ăn thịt', 'Vi khuẩn'], correctAnswer: 'Động vật ăn thịt' },
            { question: 'Điều gì sẽ xảy ra nếu loài sâu trong chuỗi thức ăn: Cỏ -> Sâu -> Chim, biến mất?', options: ['Số lượng cỏ tăng, số lượng chim giảm', 'Số lượng cỏ giảm, số lượng chim tăng', 'Không có gì thay đổi', 'Chim sẽ ăn cỏ'], correctAnswer: 'Số lượng cỏ tăng, số lượng chim giảm' },
        ],
      }
    ],
    game: {
        title: 'Khám phá khoa học',
        description: 'Trả lời câu hỏi khoa học trong 60 giây!',
        questions: [
            { question: 'Hành tinh nào gần Mặt Trời nhất?', options: ['Trái Đất', 'Sao Hỏa', 'Sao Kim', 'Sao Thủy'], correctAnswer: 'Sao Thủy' },
            { question: 'Loài vật nào lớn nhất thế giới?', options: ['Voi', 'Cá voi xanh', 'Hươu cao cổ', 'Tê giác'], correctAnswer: 'Cá voi xanh' },
            { question: 'Quá trình cây xanh tạo ra thức ăn gọi là gì?', options: ['Hô hấp', 'Quang hợp', 'Trao đổi chất', 'Bốc hơi'], correctAnswer: 'Quang hợp' },
            { question: 'Lực hút của Trái Đất được gọi là gì?', options: ['Lực đẩy', 'Trọng lực', 'Lực ma sát', 'Lực đàn hồi'], correctAnswer: 'Trọng lực' },
            { question: 'Âm thanh di chuyển nhanh nhất trong môi trường nào?', options: ['Không khí', 'Nước', 'Chất rắn', 'Chân không'], correctAnswer: 'Chất rắn' },
        ]
    }
  },
    {
    name: SubjectName.History,
    icon: '📜',
    color: 'bg-amber-600',
    gradient: 'from-amber-500 to-amber-700',
    lessons: [
      {
        title: 'Bài học: Vua Hùng dựng nước',
        content: 'Truyền thuyết kể rằng, các Vua Hùng đã có công dựng nên nước Văn Lang, nhà nước đầu tiên của dân tộc ta. Đây là một thời kỳ quan trọng trong lịch sử Việt Nam.',
        imageUrl: 'https://picsum.photos/seed/history1/400/200',
        questions: [
          { question: 'Nhà nước đầu tiên của nước ta có tên là gì?', options: ['Âu Lạc', 'Văn Lang', 'Đại Việt', 'Đại Cồ Việt'], correctAnswer: 'Văn Lang' },
          { question: 'Ai là người đứng đầu nhà nước Văn Lang?', options: ['An Dương Vương', 'Vua Hùng', 'Lý Thái Tổ', 'Hai Bà Trưng'], correctAnswer: 'Vua Hùng' },
          { question: 'Kinh đô của nhà nước Văn Lang được đặt ở đâu?', options: ['Cổ Loa (Hà Nội)', 'Hoa Lư (Ninh Bình)', 'Phong Châu (Phú Thọ)', 'Thăng Long (Hà Nội)'], correctAnswer: 'Phong Châu (Phú Thọ)' },
          { question: 'Truyền thuyết "Bánh chưng, bánh dày" gắn với đời Vua Hùng thứ mấy?', options: ['Thứ nhất', 'Thứ sáu', 'Thứ mười', 'Thứ mười tám'], correctAnswer: 'Thứ sáu' },
          { question: 'Người dân Văn Lang chủ yếu sống bằng nghề gì?', options: ['Trồng lúa nước', 'Săn bắn', 'Buôn bán', 'Làm gốm'], correctAnswer: 'Trồng lúa nước' },
        ],
      },
      {
        title: 'Bài học: Chiến thắng Bạch Đằng năm 938',
        content: 'Tìm hiểu về chiến thắng lẫy lừng của Ngô Quyền trên sông Bạch Đằng, đánh tan quân Nam Hán, kết thúc hơn 1000 năm Bắc thuộc và mở ra thời kỳ độc lập tự chủ cho dân tộc.',
        imageUrl: 'https://picsum.photos/seed/history2/400/200',
        questions: [
          { question: 'Ai là người lãnh đạo cuộc kháng chiến chống quân Nam Hán trên sông Bạch Đằng năm 938?', options: ['Lý Thường Kiệt', 'Trần Hưng Đạo', 'Ngô Quyền', 'Quang Trung'], correctAnswer: 'Ngô Quyền' },
          { question: 'Ngô Quyền đã dùng kế gì để đánh giặc trên sông Bạch Đằng?', options: ['Đóng cọc gỗ', 'Đốt thuyền', 'Dùng thủy binh', 'Vườn không nhà trống'], correctAnswer: 'Đóng cọc gỗ' },
          { question: 'Chiến thắng Bạch Đằng năm 938 có ý nghĩa lịch sử như thế nào?', options: ['Mở ra thời kỳ Bắc thuộc', 'Chấm dứt hoàn toàn ách đô hộ của phong kiến phương Bắc', 'Mở đầu cho cuộc kháng chiến chống Mông-Nguyên', 'Thống nhất đất nước'], correctAnswer: 'Chấm dứt hoàn toàn ách đô hộ của phong kiến phương Bắc' },
          { question: 'Ngô Quyền đã lợi dụng hiện tượng tự nhiên nào để thực hiện kế sách của mình?', options: ['Mưa bão', 'Thủy triều', 'Động đất', 'Sương mù'], correctAnswer: 'Thủy triều' },
          { question: 'Sau chiến thắng Bạch Đằng, Ngô Quyền đã làm gì?', options: ['Lên ngôi vua, lập ra nhà Ngô', 'Tiếp tục làm tướng', 'Đi ở ẩn', 'Nhường ngôi cho người khác'], correctAnswer: 'Lên ngôi vua, lập ra nhà Ngô' },
        ],
      },
      {
        title: 'Bài học: Nhà Trần và ba lần kháng chiến chống quân Mông - Nguyên',
        content: 'Dưới sự lãnh đạo của các vua nhà Trần và tướng Trần Hưng Đạo, quân dân ta đã ba lần anh dũng đánh tan quân xâm lược Mông - Nguyên, một trong những đội quân hùng mạnh nhất thế giới thời bấy giờ.',
        imageUrl: 'https://picsum.photos/seed/history3/400/200',
        questions: [
            { question: 'Ai là vị tướng nổi tiếng đã chỉ huy quân đội nhà Trần chống quân Mông - Nguyên?', options: ['Lý Thường Kiệt', 'Ngô Quyền', 'Trần Hưng Đạo', 'Quang Trung'], correctAnswer: 'Trần Hưng Đạo' },
            { question: 'Nhà Trần đã mấy lần chiến thắng quân xâm lược Mông - Nguyên?', options: ['1 lần', '2 lần', '3 lần', '4 lần'], correctAnswer: '3 lần' },
            { question: 'Hội nghị nào thể hiện tinh thần "quyết chiến" của các bô lão nhà Trần?', options: ['Hội nghị Bình Than', 'Hội nghị Diên Hồng', 'Hội nghị Lũng Nhai', 'Hội nghị Đông Quan'], correctAnswer: 'Hội nghị Diên Hồng' },
            { question: 'Câu nói "Đầu thần chưa rơi xuống đất, bệ hạ đừng lo" là của ai?', options: ['Trần Thủ Độ', 'Trần Quang Khải', 'Trần Quốc Toản', 'Trần Hưng Đạo'], correctAnswer: 'Trần Thủ Độ' },
            { question: 'Chiến thắng nào của nhà Trần gắn liền với tên tuổi của Trần Quang Khải và Trần Nhật Duật?', options: ['Bạch Đằng', 'Vạn Kiếp', 'Chương Dương, Hàm Tử', 'Đông Bộ Đầu'], correctAnswer: 'Chương Dương, Hàm Tử' },
        ],
      }
    ],
    game: {
        title: 'Dòng thời gian',
        description: 'Bạn biết gì về lịch sử? Thử sức trong 60 giây!',
        questions: [
            { question: 'Trận Bạch Đằng năm 938 do ai lãnh đạo?', options: ['Lý Thường Kiệt', 'Trần Hưng Đạo', 'Ngô Quyền', 'Quang Trung'], correctAnswer: 'Ngô Quyền' },
            { question: 'Bác Hồ đọc Tuyên ngôn Độc lập ở đâu?', options: ['Hà Nội', 'Huế', 'Sài Gòn', 'Pác Bó'], correctAnswer: 'Hà Nội' },
            { question: 'Cuộc khởi nghĩa Hai Bà Trưng diễn ra vào năm nào?', options: ['Năm 40', 'Năm 938', 'Năm 1288', 'Năm 1789'], correctAnswer: 'Năm 40' },
            { question: 'Vua Quang Trung đại phá quân Thanh vào năm nào?', options: ['1789', '1802', '1427', '1945'], correctAnswer: '1789' },
            { question: 'Ai là người dời đô từ Hoa Lư về Thăng Long?', options: ['Lê Lợi', 'Lý Công Uẩn', 'Trần Nhân Tông', 'Ngô Quyền'], correctAnswer: 'Lý Công Uẩn' },
        ]
    }
  },
  {
    name: SubjectName.IT,
    icon: '💻',
    color: 'bg-purple-500',
    gradient: 'from-purple-400 to-purple-600',
    lessons: [
      {
        title: 'Bài học: An toàn trên Internet',
        content: 'Internet là một công cụ tuyệt vời nhưng cũng có những rủi ro. Hãy nhớ không chia sẻ thông tin cá nhân, chỉ nói chuyện với người quen và báo cho bố mẹ nếu gặp điều gì lạ.',
        imageUrl: 'https://picsum.photos/seed/it1/400/200',
        questions: [
          { question: 'Bạn có nên chia sẻ mật khẩu của mình cho bạn thân không?', options: ['Có', 'Không'], correctAnswer: 'Không' },
          { question: 'Khi gặp một trang web lạ, bạn nên làm gì?', options: ['Nhập thông tin cá nhân', 'Tải tệp tin về máy', 'Hỏi ý kiến bố mẹ hoặc thầy cô', 'Tắt đi và không nói gì'], correctAnswer: 'Hỏi ý kiến bố mẹ hoặc thầy cô' },
          { question: 'Thông tin nào sau đây là thông tin cá nhân không nên chia sẻ trên mạng?', options: ['Sở thích', 'Địa chỉ nhà', 'Màu sắc yêu thích', 'Món ăn yêu thích'], correctAnswer: 'Địa chỉ nhà' },
          { question: 'Nếu nhận được một email từ người lạ với tệp đính kèm, bạn nên làm gì?', options: ['Mở tệp ngay lập tức', 'Trả lời email', 'Xóa email mà không mở tệp', 'Chuyển tiếp cho bạn bè'], correctAnswer: 'Xóa email mà không mở tệp' },
          { question: '"Bắt nạt trực tuyến" (Cyberbullying) là gì?', options: ['Khen ngợi bạn bè trên mạng', 'Gửi tin nhắn hoặc bình luận xấu để làm tổn thương người khác', 'Chơi game cùng bạn bè', 'Chia sẻ ảnh đẹp'], correctAnswer: 'Gửi tin nhắn hoặc bình luận xấu để làm tổn thương người khác' },
        ],
      },
      {
        title: 'Bài học: Phần cứng máy tính',
        content: 'Giới thiệu các bộ phận cơ bản của một chiếc máy tính như CPU (bộ xử lý trung tâm), RAM (bộ nhớ truy cập ngẫu nhiên), màn hình, bàn phím và chuột.',
        imageUrl: 'https://picsum.photos/seed/it2/400/200',
        questions: [
          { question: "Bộ phận nào được coi là 'bộ não' của máy tính?", options: ['Màn hình', 'RAM', 'CPU', 'Chuột'], correctAnswer: 'CPU' },
          { question: 'Thiết bị nào dùng để hiển thị hình ảnh?', options: ['Bàn phím', 'Loa', 'Chuột', 'Màn hình'], correctAnswer: 'Màn hình' },
          { question: 'RAM là viết tắt của cụm từ nào?', options: ['Read Access Memory', 'Random Access Memory', 'Run Application Memory', 'Realtime Access Memory'], correctAnswer: 'Random Access Memory' },
          { question: 'Thiết bị nào là thiết bị nhập (input)?', options: ['Màn hình', 'Máy in', 'Loa', 'Chuột'], correctAnswer: 'Chuột' },
          { question: 'Dữ liệu sẽ bị mất khi tắt máy nếu được lưu trữ ở đâu?', options: ['Ổ cứng (HDD/SSD)', 'USB', 'RAM', 'Đĩa CD'], correctAnswer: 'RAM' },
        ],
      },
       {
        title: 'Bài học: Soạn thảo văn bản',
        content: 'Học cách tạo một tài liệu mới, gõ văn bản, thay đổi phông chữ, cỡ chữ và màu sắc để làm cho văn bản của bạn đẹp hơn.',
        imageUrl: 'https://picsum.photos/seed/it3/400/200',
        questions: [
            { question: 'Để làm chữ đậm, bạn dùng tổ hợp phím nào?', options: ['Ctrl + C', 'Ctrl + I', 'Ctrl + B', 'Ctrl + U'], correctAnswer: 'Ctrl + B' },
            { question: 'Biểu tượng nào dùng để thay đổi màu chữ?', options: ['Cái xô sơn', 'Chữ A có gạch chân màu', 'Cây bút highlight', 'Cái kéo'], correctAnswer: 'Chữ A có gạch chân màu' },
            { question: 'Để lưu một tài liệu, bạn có thể dùng tổ hợp phím nào?', options: ['Ctrl + S', 'Ctrl + P', 'Ctrl + O', 'Ctrl + N'], correctAnswer: 'Ctrl + S' },
            { question: 'Tổ hợp phím Ctrl + P dùng để làm gì?', options: ['Dán văn bản', 'Sao chép văn bản', 'In văn bản', 'Cắt văn bản'], correctAnswer: 'In văn bản' },
            { question: 'Để căn lề đều hai bên cho một đoạn văn bản, bạn chọn biểu tượng nào?', options: ['Căn trái', 'Căn giữa', 'Căn phải', 'Căn đều'], correctAnswer: 'Căn đều' },
        ],
      }
    ],
    game: {
        title: 'Nhà Tin học nhí',
        description: 'Kiến thức về máy tính và internet trong 60 giây!',
        questions: [
            { question: 'Đâu là một trình duyệt web?', options: ['Microsoft Word', 'Google Chrome', 'Photoshop', 'Zalo'], correctAnswer: 'Google Chrome' },
            { question: 'Thiết bị nào dùng để gõ chữ?', options: ['Chuột', 'Màn hình', 'Bàn phím', 'Loa'], correctAnswer: 'Bàn phím' },
            { question: 'Phần mềm nào dùng để tạo bài trình chiếu?', options: ['Excel', 'Word', 'PowerPoint', 'Paint'], correctAnswer: 'PowerPoint' },
            { question: 'Tên miền của Việt Nam là gì?', options: ['.com', '.net', '.org', '.vn'], correctAnswer: '.vn' },
            { question: 'Biểu tượng thùng rác (Recycle Bin) trên máy tính dùng để làm gì?', options: ['Lưu trữ tệp quan trọng', 'Chứa các tệp đã xóa', 'Tăng tốc máy tính', 'Quét virus'], correctAnswer: 'Chứa các tệp đã xóa' },
        ]
    }
  },
];

export const MUSIC_URL = 'https://aistudiocdn.com/bakery/Sound_Effects_-_Video_Game_Sound_Effects_-_8_Bit_Music.mp3';