
import { Question } from './types';

// Pool of Unit 1-3 (Lấy 4 câu mỗi lần)
export const POOL_U1_3: Question[] = [
  { id: 101, unit: "Unit 1: Leisure time", question: "I love ______ DIY in my free time with my father.", options: ["doing", "do", "done"], correctAnswer: 0, explanation: "Sau các động từ chỉ sự yêu thích (love, like, enjoy, hate), ta dùng V-ing.", },
  { id: 102, unit: "Unit 1: Leisure time", question: "She doesn't mind ______ for me for a few minutes.", options: ["wait", "waiting", "to wait"], correctAnswer: 1, explanation: "Cấu trúc 'mind + V-ing' (phiền/ngại làm gì).", },
  { id: 103, unit: "Unit 2: Life in the countryside", question: "People in the countryside live ______ than those in the city.", options: ["happily", "more happily", "happier"], correctAnswer: 1, explanation: "So sánh hơn của trạng từ dài: more + adverb + than.", },
  { id: 104, unit: "Unit 2: Life in the countryside", question: "Harvest time is the ______ time of the year in the village.", options: ["busy", "busier", "busiest"], correctAnswer: 2, explanation: "So sánh nhất của tính từ ngắn 'busy' -> the busiest.", },
  { id: 105, unit: "Unit 3: Teenagers", question: "Teenagers nowadays are under a lot of ______ from their parents.", options: ["pressure", "relax", "hobby"], correctAnswer: 0, explanation: "Cụm từ 'under pressure' (chịu áp lực).", },
  { id: 106, unit: "Unit 3: Teenagers", question: "She is very ______; she often joins many school clubs.", options: ["active", "shy", "lazy"], correctAnswer: 0, explanation: "Tham gia nhiều câu lạc bộ là người năng nổ (active).", },
  { id: 107, unit: "Unit 1: Leisure time", question: "Do you fancy ______ out for a coffee this weekend?", options: ["go", "going", "to go"], correctAnswer: 1, explanation: "Fancy + V-ing (thích làm gì).", },
  { id: 108, unit: "Unit 2: Life in the countryside", question: "The farmers are ______ the rice onto the truck.", options: ["loading", "herding", "picking"], correctAnswer: 0, explanation: "Chất lúa lên xe tải dùng động từ 'load'.", },
  { id: 109, unit: "Unit 3: Teenagers", question: "We should ______ the Internet carefully to avoid cyberbullying.", options: ["use", "using", "uses"], correctAnswer: 0, explanation: "Sau động từ khuyết thiếu 'should', động từ ở dạng nguyên mẫu.", },
  { id: 110, unit: "Unit 2: Life in the countryside", question: "My brother can drive the tractor ______ than my father.", options: ["carefully", "more carefully", "most carefully"], correctAnswer: 1, explanation: "So sánh hơn của trạng từ 'carefully'.", }
];

// Pool of Unit 4-6 (Lấy 16 câu mỗi lần)
export const POOL_U4_6: Question[] = [
  { id: 201, unit: "Unit 4: Ethnic groups of Viet Nam", question: "Vietnam has 54 ______ groups with different cultures.", options: ["ethnic", "modern", "foreign"], correctAnswer: 0, explanation: "Vietnam có 54 dân tộc anh em (ethnic groups).", },
  { id: 202, unit: "Unit 4: Ethnic groups of Viet Nam", question: "Which ethnic group has ______ largest population in Vietnam?", options: ["a", "an", "the"], correctAnswer: 2, explanation: "Dùng mạo từ 'the' trước so sánh nhất (the largest).", },
  { id: 203, unit: "Unit 5: Our customs and traditions", question: "You ______ use your left hand to give things to the elderly.", options: ["should", "shouldn't", "must"], correctAnswer: 1, explanation: "Không nên dùng tay trái đưa đồ cho người lớn (phong tục).", },
  { id: 204, unit: "Unit 5: Our customs and traditions", question: "It's a ______ to visit your grandparents during Tet holiday.", options: ["tradition", "hobby", "habit"], correctAnswer: 0, explanation: "Thăm ông bà dịp Tết là một truyền thống (tradition).", },
  { id: 205, unit: "Unit 6: Lifestyles", question: "If you live in the city, you ______ find it easier to get a job.", options: ["will", "would", "are"], correctAnswer: 0, explanation: "Câu điều kiện loại 1 (If + Hiện tại đơn, Tương lai đơn).", },
  { id: 206, unit: "Unit 6: Lifestyles", question: "The ______ of the Thai people is very unique and diverse.", options: ["lifestyle", "life", "live"], correctAnswer: 0, explanation: "Lối sống (lifestyle).", },
  { id: 207, unit: "Unit 4: Ethnic groups of Viet Nam", question: "The ______ house is the tallest building in the village.", options: ["communal", "stilt", "brick"], correctAnswer: 0, explanation: "Nhà rông/Nhà chung (communal house) thường cao nhất làng.", },
  { id: 208, unit: "Unit 4: Ethnic groups of Viet Nam", question: "Many ethnic minority students study at ______ boarding schools.", options: ["the", "a", "x"], correctAnswer: 2, explanation: "Không dùng mạo từ khi nói về mục đích chính của trường học (boarding schools).", },
  { id: 209, unit: "Unit 5: Our customs and traditions", question: "According to tradition, we ______ bow to greet the elders.", options: ["should", "shouldn't", "mustn't"], correctAnswer: 0, explanation: "Nên cúi chào người lớn theo truyền thống.", },
  { id: 210, unit: "Unit 5: Our customs and traditions", question: "We ______ follow the 'Worshiping the Kitchen Gods' on Dec 23rd.", options: ["have to", "should", "don't"], correctAnswer: 1, explanation: "Nên thực hiện lễ cúng Ông Công Ông Táo.", },
  { id: 211, unit: "Unit 6: Lifestyles", question: "Nomadic people ______ from place to place to find water and grass.", options: ["move", "moves", "moved"], correctAnswer: 0, explanation: "Người du mục thường xuyên di chuyển (sự thật hiển nhiên).", },
  { id: 212, unit: "Unit 6: Lifestyles", question: "If children eat too much junk food, they ______ become obese.", options: ["will", "can", "both are correct"], correctAnswer: 2, explanation: "Câu điều kiện loại 1 diễn tả khả năng ở tương lai.", },
  { id: 213, unit: "Unit 4: Ethnic groups of Viet Nam", question: "The Hmong people are famous ______ their hand-made textiles.", options: ["for", "at", "on"], correctAnswer: 0, explanation: "Cụm từ 'famous for' (nổi tiếng vì cái gì).", },
  { id: 214, unit: "Unit 5: Our customs and traditions", question: "There is a custom of ______ moon cakes at the Mid-Autumn Festival.", options: ["eating", "to eat", "eat"], correctAnswer: 0, explanation: "Sau giới từ 'of' dùng V-ing.", },
  { id: 215, unit: "Unit 6: Lifestyles", question: "Modern life is more ______ than life in the past.", options: ["convenient", "convenience", "conveniently"], correctAnswer: 0, explanation: "Cần một tính từ sau động từ to-be và more.", },
  { id: 216, unit: "Unit 4: Ethnic groups of Viet Nam", question: "Do the ______ of Vietnam have their own languages?", options: ["ethnic minorities", "ethnic minority", "foreigners"], correctAnswer: 0, explanation: "Các dân tộc thiểu số (ethnic minorities).", },
  { id: 217, unit: "Unit 5: Our customs and traditions", question: "You ______ take off your shoes before entering a Japanese house.", options: ["must", "can", "shouldn't"], correctAnswer: 0, explanation: "Quy định bắt buộc lịch sự (must).", },
  { id: 218, unit: "Unit 6: Lifestyles", question: "Native people ______ on agriculture and livestock.", options: ["depend", "rely", "both are correct"], correctAnswer: 2, explanation: "Phụ thuộc vào nông nghiệp và chăn nuôi.", },
  { id: 219, unit: "Unit 4: Ethnic groups of Viet Nam", question: "The ______ costumes of ethnic groups are colorful.", options: ["traditional", "tradition", "traditions"], correctAnswer: 0, explanation: "Cần một tính từ để bổ nghĩa cho 'costumes'.", },
  { id: 220, unit: "Unit 5: Our customs and traditions", question: "We ______ break things on the first day of Tet holiday.", options: ["should", "shouldn't", "have to"], correctAnswer: 1, explanation: "Không nên làm vỡ đồ đạc ngày đầu năm.", }
];

export const QUESTIONS = [...POOL_U1_3, ...POOL_U4_6];
