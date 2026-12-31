// Add attachments under the id shown in each detail page URL.
// Put the files in an assets folder beside the HTML files.
// Example:
// carpick: [
//   { file: 'assets/carpick-demo.jpg', type: 'image', ko: 'CarPick 데모 화면', en: 'CarPick demo' },
//   { file: 'assets/carpick-award.pdf', ko: '상장 보기', en: 'View award certificate' }
// ],
const portfolioAttachments = {
  'ait-2026': [
    { file: 'assets/ait-2026-vehicle-damage-paper.pdf', ko: 'AIT 2026 학회 논문 PDF (교신저자 이메일 가림)', en: 'AIT 2026 conference paper PDF (corresponding author emails redacted)' },
    { file: 'assets/ait-2026-presentation-certificate.png', type: 'image', ko: 'AIT 2026 참가·발표 확인서 A26-063 (서명 가림)', en: 'AIT 2026 attendance and presentation certificate A26-063 (signature redacted)' }
  ],
  'apte-2026': [
    { file: 'assets/apte-2026-submitted-abstract.pdf', ko: 'APTE 2026 제출 초록 PDF (연락처 가림)', en: 'APTE 2026 submitted abstract PDF (contact email redacted)' }
  ],
  'ksae-2026': [
    { file: 'assets/ksae-2026-vehicle-damage-manuscript.pdf', ko: 'KSAE 2026 학술대회 논문 저자 원고 PDF (이메일 가림)', en: 'KSAE 2026 conference paper, author manuscript PDF (email redacted)' }
  ],
  'kics-vision-lidar': [
    { file: 'assets/kics-2026-vision-lidar-paper.pdf', ko: 'KICS 2026 논문 PDF · Vision-LiDAR 융합 자율주행 (이메일 가림)', en: 'KICS 2026 paper PDF: Vision-LiDAR autonomous driving (emails redacted)' }
  ],
  'kics-active-suspension': [
    { file: 'assets/kics-2026-active-suspension-paper.pdf', ko: 'KICS 2026 논문 PDF · 능동현가장치 AMR (이메일 가림)', en: 'KICS 2026 paper PDF: Active-suspension AMR (emails redacted)' }
  ],
  'certificate-6': [
    { file: 'assets/nvidia-fundamentals-certificate.png', type: 'image', ko: 'NVIDIA 딥러닝의 기초 인증서', en: 'NVIDIA Fundamentals of Deep Learning Certificate of Competency' }
  ],
  'certificate-7': [
    { file: 'assets/nvidia-transformers-certificate.png', type: 'image', ko: 'NVIDIA 트랜스포머 기반 자연어 처리 애플리케이션 구축 인증서', en: 'NVIDIA Building Transformer-Based Natural Language Processing Applications Certificate of Competency' }
  ],
  'certificate-ai-pot': [
    { file: 'assets/ai-pot-level-1.png', type: 'image', ko: 'AI-POT 1급 자격취득 내역서 (개인정보 가림)', en: 'AI-POT Level 1 qualification record (personal details redacted)' }
  ],
  'certificate-1': [
    { file: 'assets/aws-ai-practitioner.png', type: 'image', ko: 'AWS Certified AI Practitioner 자격증 (검증번호 가림)', en: 'AWS Certified AI Practitioner certificate (validation number redacted)' }
  ],
  'certificate-2': [
    { file: 'assets/multicopter-class-1.png', type: 'image', ko: '무인멀티콥터 1종 조종자 자격증 (개인정보 가림)', en: 'Class 1 Unmanned Multicopter pilot certificate (personal details redacted)' }
  ],
  'certificate-3': [
    { file: 'assets/adsp.png', type: 'image', ko: 'ADsP 데이터분석준전문가 자격증 (개인정보 가림)', en: 'ADsP certificate (personal details redacted)' }
  ],
  'certificate-4': [
    { file: 'assets/dsac-programmer.png', type: 'image', ko: 'DSAC 3급(프로그래머) 자격취득 내역서 (개인정보 가림)', en: 'DSAC Level 3 (Programmer) qualification record (personal details redacted)' }
  ],
  "activity-group-1-6": [
    { file: "assets/hannam-monitoring-appointment.jpg", type: "image", ko: "제1기 한남 특성화 모니터링단 임명장 · 2023.11.10", en: "Hannam University Monitoring Group appointment letter · Nov 10, 2023" }
  ],
  "hannam-review": [
    { file: "assets/hannam-monitoring-award.jpg", type: "image", ko: "한남 특성화 모니터링단 최우수상 상장 · 2024.02.06", en: "Hannam University Monitoring Group award certificate · Feb 6, 2024" }
  ],
  "skill-2": [
    { file: "assets/isaac-sim-asset-browser.png", type: "image", ko: "NVIDIA Isaac Sim 4.5 · 에셋 라이브러리 탐색", en: "NVIDIA Isaac Sim 4.5 · Browsing the asset library" },
    { file: "assets/isaac-sim-robot-scene.png", type: "image", ko: "NVIDIA Isaac Sim 4.5 · 가상 환경에 로봇 모델 배치", en: "NVIDIA Isaac Sim 4.5 · Robot models placed in a virtual scene" }
  ],
  "dsc-ai": [
    { file: "assets/dsc-ai-certificate.png", type: "image", ko: "팀 8bit 최우수상 상장", en: "Team 8bit award certificate" },
    { file: "assets/dsc-ai-award-photo.jpg", type: "image", ko: "DSC 공유대학 생성형 AI 분석 경진대회 수상 사진", en: "DSC Generative AI Analysis Competition award photo" }
  ],
  "capstone": [
    { file: "assets/capstone-2025-award.jpg", type: 'image', ko: "기업연계형 캡스톤디자인 경진대회 최우수상 상장", en: "Industry-Linked Capstone Design Competition award certificate" }
  ],
  "mobility-driving": [
    { file: "assets/mobility-driving-lite-results.png", type: 'image', ko: "미래모 자율주행 경진대회 lite 심사결과 · 팀 123 최우수상(2등)", en: "Autonomous Driving Competition Lite results · Team 123, second place" }
  ],
  "mobility-hub": [
    { file: "assets/mobility-hub-award.jpg", type: 'image', ko: "미래모빌리티 허브 아이디어 공모전 우수상 사진", en: "Future Mobility Hub Ideas Competition award photo" }
  ],
  "mobility-research": [
    { file: "assets/mobility-research-award.jpg", type: 'image', ko: "미래모빌리티 리서치 아이디어 공모전 최우수상 사진", en: "Future Mobility Research Ideas Competition award photo" }
  ],
  "onestop-award": [
    { file: "assets/hannam-onestop-award.jpg", type: 'image', ko: "One-Stop 한남커리어 내비게이션 로드맵 공모전 우수상 상장", en: "One-Stop Hannam Career Navigation Roadmap Competition award certificate" }
  ],
  "daejeon-startup": [
    { file: "assets/daejeon-startup-award.jpg", type: 'image', ko: "대전 지역사회 문제해결형 창업 아이디어 경진대회 우수상 상장", en: "Daejeon Community Problem-Solving Startup Ideas Competition award certificate" }
  ],
  "activity-group-1-7": [
    { file: "assets/singapore-startup-exchange.jpg", type: 'image', ko: "싱가포르 창업 교류 수료증 전달 사진", en: "Receiving a certificate during the Singapore Startup Exchange" }
  ]
};
