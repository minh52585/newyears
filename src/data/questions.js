/**
 * DỮ LIỆU CÂU HỎI TRẮC NGHIỆM
 *
 * ĐÂY LÀ NỘI DUNG MẪU – BẠN CẦN THAY THẾ BẰNG THÔNG TIN THỰC TẾ.
 *
 * Hướng dẫn chỉnh sửa:
 * - Thay "question" bằng câu hỏi thực tế về bản thân bạn.
 * - Thay "answers" bằng 4 đáp án phù hợp.
 * - Đặt "correctIndex" là chỉ số (0–3) của đáp án đúng trong mảng "answers".
 * - Thay "feedbackCorrect" bằng lời phản hồi khi trả lời đúng (tùy chỉnh).
 * - Thay "feedbackWrong" bằng lời phản hồi khi trả lời sai (tùy chỉnh).
 *
 * Lưu ý: Giữ đúng 5 câu hỏi và đúng 4 đáp án cho mỗi câu.
 */

const questions = [
  {
    id: 1,
    question: "[MẪU] Món ăn tớ thích nhất là gì?",
    answers: [
      "Phở bò",
      "Bún bò Huế",
      "Cơm tấm",
      "Bánh mì",
    ],
    correctIndex: 0, // Thay bằng chỉ số đúng (0, 1, 2 hoặc 3)
    feedbackCorrect: "Ồ, có vẻ cậu cũng hiểu tớ đấy!",
    feedbackWrong: "Ơ kìa, hình như cậu vẫn còn phải tìm hiểu tớ nhiều hơn rồi!",
  },
  {
    id: 2,
    question: "[MẪU] Tớ thích đi chơi ở đâu nhất?",
    answers: [
      "Biển",
      "Núi",
      "Thành phố náo nhiệt",
      "Quán cà phê yên tĩnh",
    ],
    correctIndex: 3, // Thay bằng chỉ số đúng
    feedbackCorrect: "Ồ, có vẻ cậu cũng hiểu tớ đấy!",
    feedbackWrong: "Ơ kìa, hình như cậu vẫn còn phải tìm hiểu tớ nhiều hơn rồi!",
  },
  {
    id: 3,
    question: "[MẪU] Khi buồn, tớ thường làm gì?",
    answers: [
      "Nghe nhạc một mình",
      "Gọi điện kể chuyện",
      "Đi dạo ngoài đường",
      "Xem phim cả ngày",
    ],
    correctIndex: 0, // Thay bằng chỉ số đúng
    feedbackCorrect: "Ồ, có vẻ cậu cũng hiểu tớ đấy!",
    feedbackWrong: "Ơ kìa, hình như cậu vẫn còn phải tìm hiểu tớ nhiều hơn rồi!",
  },
  {
    id: 4,
    question: "[MẪU] Tớ thường thức khuya đến mấy giờ?",
    answers: [
      "Trước 11 giờ đêm",
      "Khoảng 12 giờ đêm",
      "Sau 1 giờ sáng",
      "Không nhất định",
    ],
    correctIndex: 2, // Thay bằng chỉ số đúng
    feedbackCorrect: "Ồ, có vẻ cậu cũng hiểu tớ đấy!",
    feedbackWrong: "Ơ kìa, hình như cậu vẫn còn phải tìm hiểu tớ nhiều hơn rồi!",
  },
  {
    id: 5,
    question: "[MẪU] Điều tớ trân trọng nhất trong một mối quan hệ là gì?",
    answers: [
      "Sự chung thủy",
      "Sự thấu hiểu",
      "Thời gian bên nhau",
      "Sự trung thực",
    ],
    correctIndex: 1, // Thay bằng chỉ số đúng
    feedbackCorrect: "Ồ, có vẻ cậu cũng hiểu tớ đấy!",
    feedbackWrong: "Ơ kìa, hình như cậu vẫn còn phải tìm hiểu tớ nhiều hơn rồi!",
  },
];

export default questions;
