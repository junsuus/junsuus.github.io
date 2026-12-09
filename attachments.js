// Add attachments under the id shown in each detail page URL.
// Put the files in an assets folder beside the HTML files.
// Example:
// carpick: [
//   { file: 'assets/carpick-demo.jpg', type: 'image', ko: 'CarPick 데모 화면', en: 'CarPick demo' },
//   { file: 'assets/carpick-award.pdf', ko: '상장 보기', en: 'View award certificate' }
// ],
const portfolioAttachments = {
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
  ]
};
